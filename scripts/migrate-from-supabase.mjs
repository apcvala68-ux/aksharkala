#!/usr/bin/env node
/**
 * Copy the old Supabase (Postgres) data into MongoDB.
 *
 *   node --env-file=.env.local scripts/migrate-from-supabase.mjs
 *
 * Required env:
 *   SUPABASE_URL                 https://xxxx.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY    service_role key (bypasses RLS)
 *   MONGODB_URI, MONGODB_DB
 *
 * Integer ids are preserved as `_id`, so /product/12 and /collections/sarees
 * keep working. Re-running is safe: documents are upserted by id.
 *
 * Admin users are copied without their Supabase password hash — set a new
 * password for them afterwards (see the note printed at the end).
 */
import { MongoClient } from "mongodb";

const { MONGODB_URI, MONGODB_DB, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;

if (!MONGODB_URI) {
  console.error("MONGODB_URI is missing (run with --env-file=.env.local).");
  process.exit(1);
}
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required to read the old database.");
  process.exit(1);
}

const base = SUPABASE_URL.replace(/\/+$/, "");
const headers = {
  apikey: SUPABASE_SERVICE_ROLE_KEY,
  Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
  Accept: "application/json",
};
const PAGE = 500;

const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
const db = client.db(MONGODB_DB || "aksharkala");

async function fetchTable(table) {
  const rows = [];
  for (let from = 0; ; from += PAGE) {
    const res = await fetch(`${base}/rest/v1/${table}?select=*&order=id.asc`, {
      headers: { ...headers, Range: `${from}-${from + PAGE - 1}`, "Range-Unit": "items" },
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`${table}: HTTP ${res.status} ${text.slice(0, 200)}`);
    }
    const page = await res.json();
    rows.push(...page);
    if (page.length < PAGE) break;
  }
  return rows;
}

function clean(row) {
  const { id, ...rest } = row;
  return { _id: id, ...rest };
}

async function copyTable(table, mongoCollection, { preserveId = true } = {}) {
  let rows;
  try {
    rows = await fetchTable(table);
  } catch (err) {
    console.warn(`  ! ${table}: ${err.message}`);
    return 0;
  }
  if (rows.length === 0) {
    console.log(`  - ${table}: empty`);
    return 0;
  }

  const col = db.collection(mongoCollection);
  if (preserveId) {
    const ops = rows.map((row) => ({
      replaceOne: { filter: { _id: row.id }, replacement: clean(row), upsert: true },
    }));
    const result = await col.bulkWrite(ops, { ordered: false });
    console.log(`  ✓ ${table}: ${rows.length} rows (${result.upsertedCount} new)`);
  } else {
    const ops = rows.map((row) => {
      const { id, ...rest } = row;
      return {
        replaceOne: {
          filter: { collection_id: rest.collection_id, product_id: rest.product_id },
          replacement: rest,
          upsert: true,
        },
      };
    });
    const result = await col.bulkWrite(ops, { ordered: false });
    console.log(`  ✓ ${table}: ${rows.length} rows (${result.upsertedCount} new)`);
  }
  return rows.length;
}

async function syncCounters() {
  const names = ["products", "categories", "collections", "inquiries", "orders", "sections", "activity_log"];
  for (const name of names) {
    const top = await db.collection(name).find({ _id: { $type: "number" } }).sort({ _id: -1 }).limit(1).next();
    const max = top ? Number(top._id) : 0;
    await db.collection("counters").updateOne({ _id: name }, { $max: { seq: max } }, { upsert: true });
  }
}

async function main() {
  await client.connect();
  console.log(`\nSupabase → MongoDB (${db.databaseName})\n`);

  // FK-safe order.
  let total = 0;
  total += await copyTable("categories", "categories");
  total += await copyTable("products", "products");
  total += await copyTable("collections", "collections");
  total += await copyTable("collection_products", "collection_products", { preserveId: false });
  total += await copyTable("sections", "sections");
  total += await copyTable("inquiries", "inquiries");
  total += await copyTable("orders", "orders");
  total += await copyTable("activity_log", "activity_log");

  // Admin users: keep profile data, drop the Supabase-specific id column shape.
  for (const admin of await fetchTable("admin_users").catch(() => [])) {
    const { id, ...rest } = admin;
    const email = String(rest.email).toLowerCase();
    const { _id, ...profile } = rest;
    await db.collection("admin_users").updateOne(
      { email },
      {
        $set: { ...profile, email, updated_at: new Date() },
        $setOnInsert: {
          _id: _id || String(id).replace(/-/g, "").slice(0, 24),
          password_hash: null,
        },
      },
      { upsert: true }
    );
  }

  await syncCounters();
  console.log(`\nDone — ${total} rows copied.`);
  console.log(
    "\nNote: admin passwords could not be migrated (Supabase stores them in auth.users).\n" +
      'Reset one with:  npm run db:password -- "you@example.com" "new-password"\n'
  );
}

main()
  .catch((err) => {
    console.error("\nFailed:", err);
    process.exitCode = 1;
  })
  .finally(() => client.close());
