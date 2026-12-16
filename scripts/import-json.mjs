#!/usr/bin/env node
/**
 * Import the JSON dump produced by `npm run db:pull` into MongoDB.
 *
 *   npm run db:import
 *
 * Ids from Postgres are preserved, so URLs keep working. Safe to re-run:
 * documents are upserted by id.
 */
import { MongoClient } from "mongodb";
import { readFile } from "node:fs/promises";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is missing.");
  process.exit(1);
}

const dir = process.env.IMPORT_DIR || "scripts/supabase-export";
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
const db = client.db(process.env.MONGODB_DB || "aksharkala");

const tables = [
  ["categories", "categories", true],
  ["products", "products", true],
  ["collections", "collections", true],
  ["collection_products", "collection_products", false],
  ["sections", "sections", true],
  ["inquiries", "inquiries", true],
  ["orders", "orders", true],
];

const read = async (name) => {
  try {
    return JSON.parse(await readFile(`${dir}/${name}.json`, "utf8"));
  } catch {
    return null;
  }
};

const main = async () => {
  await client.connect();
  console.log(`\nImporting ${dir} → ${db.databaseName}\n`);

  for (const [file, collection, byId] of tables) {
    const rows = await read(file);
    if (!rows || rows.length === 0) continue;

    const ops = rows.map((row) => {
      const { id, ...rest } = row;
      if (byId) {
        return { replaceOne: { filter: { _id: id }, replacement: { _id: id, ...rest }, upsert: true } };
      }
      return {
        replaceOne: {
          filter: { collection_id: rest.collection_id, product_id: rest.product_id },
          replacement: rest,
          upsert: true,
        },
      };
    });

    const result = await db.collection(collection).bulkWrite(ops, { ordered: false });
    console.log(`  ✓ ${collection}: ${rows.length} rows (${result.upsertedCount} new)`);
  }

  for (const name of ["products", "categories", "collections", "inquiries", "orders", "sections", "activity_log"]) {
    const top = await db.collection(name).find({ _id: { $type: "number" } }).sort({ _id: -1 }).limit(1).next();
    const max = top ? Number(top._id) : 0;
    await db.collection("counters").updateOne({ _id: name }, { $max: { seq: max } }, { upsert: true });
  }

  console.log("\nDone.");
};

main()
  .catch((err) => {
    console.error("Failed:", err);
    process.exitCode = 1;
  })
  .finally(() => client.close());
