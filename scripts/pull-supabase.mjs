#!/usr/bin/env node
/**
 * One-off: export the old Supabase catalogue as JSON.
 *
 *   npm run db:pull
 *
 * Reads NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (or
 * SUPABASE_SERVICE_ROLE_KEY when present) and writes public-readable tables to
 * scripts/supabase-export/*.json.
 */
import { mkdir, writeFile } from "node:fs/promises";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  console.error("Supabase URL / key missing.");
  process.exit(1);
}

const headers = { apikey: key, Authorization: `Bearer ${key}`, Accept: "application/json" };
const tables = process.env.SUPABASE_SERVICE_ROLE_KEY
  ? ["categories", "products", "collections", "collection_products", "sections", "inquiries", "orders"]
  : ["categories", "products", "collections", "collection_products", "sections"];

const outDir = "scripts/supabase-export";
await mkdir(outDir, { recursive: true });

for (const table of tables) {
  const query = table === "collection_products" ? "select=*" : "select=*&order=id.asc";
  const res = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/${table}?${query}`, { headers });
  if (!res.ok) {
    console.warn(`! ${table}: HTTP ${res.status}`);
    continue;
  }
  const rows = await res.json();
  await writeFile(`${outDir}/${table}.json`, JSON.stringify(rows, null, 2));
  console.log(`✓ ${table}: ${rows.length} rows`);
}
