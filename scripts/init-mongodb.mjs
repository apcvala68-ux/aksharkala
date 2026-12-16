#!/usr/bin/env node
/**
 * Initialise the Aksharkala MongoDB database.
 *
 *   node --env-file=.env.local scripts/init-mongodb.mjs
 *
 * - creates indexes
 * - syncs the auto-increment counters with the highest existing _id
 * - seeds the first admin user (ADMIN_EMAIL / ADMIN_PASSWORD or a generated password)
 * - seeds demo catalogue data only when the matching collection is empty
 *
 * Safe to re-run: nothing is duplicated and no existing document is overwritten.
 */
import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is missing. Run with: node --env-file=.env.local scripts/init-mongodb.mjs");
  process.exit(1);
}
const dbName = process.env.MONGODB_DB || "aksharkala";

const C = {
  products: "products",
  categories: "categories",
  collections: "collections",
  links: "collection_products",
  inquiries: "inquiries",
  orders: "orders",
  sections: "sections",
  admins: "admin_users",
  activity: "activity_log",
  counters: "counters",
};

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });

const log = (...a) => console.log("  ", ...a);

async function createIndexes(db) {
  await db.collection(C.products).createIndexes([
    { key: { slug: 1 }, name: "slug_unique", unique: true },
    { key: { category: 1 }, name: "category" },
    { key: { created_at: -1 }, name: "created_at_desc" },
    { key: { title: "text", description: "text" }, name: "search", default_language: "english" },
  ]);
  await db.collection(C.categories).createIndexes([
    { key: { slug: 1 }, name: "slug_unique", unique: true },
    { key: { sort_order: 1 }, name: "sort_order" },
  ]);
  await db.collection(C.collections).createIndexes([
    { key: { slug: 1 }, name: "slug_unique", unique: true },
    { key: { sort_order: 1 }, name: "sort_order" },
  ]);
  await db.collection(C.links).createIndexes([
    { key: { collection_id: 1, product_id: 1 }, name: "pair_unique", unique: true },
    { key: { collection_id: 1, sort_order: 1 }, name: "collection_order" },
  ]);
  await db.collection(C.inquiries).createIndexes([
    { key: { created_at: -1 }, name: "created_at_desc" },
    { key: { status: 1 }, name: "status" },
    { key: { email: 1 }, name: "email" },
  ]);
  await db.collection(C.orders).createIndexes([
    { key: { created_at: -1 }, name: "created_at_desc" },
    { key: { status: 1 }, name: "status" },
    { key: { inquiry_id: 1 }, name: "inquiry_id" },
  ]);
  await db.collection(C.sections).createIndexes([{ key: { section_key: 1 }, name: "key_unique", unique: true }]);
  await db.collection(C.admins).createIndexes([{ key: { email: 1 }, name: "email_unique", unique: true }]);
  await db.collection(C.activity).createIndexes([
    { key: { created_at: -1 }, name: "created_at_desc" },
    { key: { admin_id: 1 }, name: "admin_id" },
  ]);
  log("indexes ready");
}

async function syncCounters(db) {
  const names = [
    C.products,
    C.categories,
    C.collections,
    C.inquiries,
    C.orders,
    C.sections,
    C.activity,
  ];
  for (const name of names) {
    const top = await db
      .collection(name)
      .find({ _id: { $type: "number" } })
      .sort({ _id: -1 })
      .limit(1)
      .next();
    const max = top ? Number(top._id) : 0;
    await db.collection(C.counters).updateOne({ _id: name }, { $max: { seq: max } }, { upsert: true });
    log(`counter ${name} = ${max}`);
  }
}

async function seedAdmin(db) {
  const email = (process.env.ADMIN_EMAIL || "admin@aksharkala.com").toLowerCase().trim();
  const existing = await db.collection(C.admins).findOne({ email });
  if (existing) {
    log(`admin already present: ${email}`);
    return null;
  }
  const provided = process.env.ADMIN_PASSWORD;
  const password = provided || randomBytes(9).toString("base64url");
  const now = new Date();
  await db.collection(C.admins).insertOne({
    _id: randomBytes(12).toString("hex"),
    email,
    password_hash: await bcrypt.hash(password, 10),
    full_name: process.env.ADMIN_NAME || "Store Admin",
    role: "super_admin",
    avatar_url: null,
    created_at: now,
    updated_at: now,
  });
  log(`admin created: ${email}`);
  if (!provided) log(`generated password: ${password}`);
  return { email, password };
}

const ASSETS = ["/landing/hero-1600.webp", "/landing/silk-zari.webp", "/landing/dyes.webp", "/landing/tools.webp"];

async function seedCatalogue(db) {
  if (process.env.SEED_DEMO === "0") {
    log("demo catalogue skipped");
    return;
  }
  const now = new Date();

  if ((await db.collection(C.categories).countDocuments()) === 0) {
    await db.collection(C.categories).insertMany([
      { _id: 1, name: "Sarees", slug: "sarees", description: "Kanjivaram-style silks, Kasavu and cotton classics.", sort_order: 1 },
      { _id: 2, name: "Indo-Western", slug: "indo-western", description: "Contemporary silhouettes in hand-woven fabric.", sort_order: 2 },
      { _id: 3, name: "Pattu Pavadai", slug: "pattu-pavadai", description: "Half-sarees and pavadai for festive occasions.", sort_order: 3 },
    ]);
    log("categories seeded");
  }

  if ((await db.collection(C.products).countDocuments()) === 0) {
    const products = [
      {
        _id: 1,
        title: "Kanjivaram Silk Saree — Deep Maroon",
        slug: "kanjivaram-silk-deep-maroon",
        description:
          "Pure mulberry silk with a contrast korvai border and a temple-motif pallu. Woven on a pit loom in Kanchipuram over twelve days, finished with hand-twisted zari.",
        price: "Wholesale Pricing on Request",
        fabric: "Pure Silk",
        category: "Sarees",
        images: [ASSETS[0], ASSETS[1], ASSETS[2]],
        moq: "10 pieces",
        lead_time: "3–4 weeks",
        customization: "Custom border, pallu and blouse fabric",
        shipping: "Worldwide, insured air freight",
        created_at: now,
      },
      {
        _id: 2,
        title: "Kasavu Cotton Saree — Natural Dye",
        slug: "kasavu-cotton-natural-dye",
        description:
          "Hand-loomed Kerala cotton with a gold zari edge, dyed in small batches with madder and indigo. Breathable, light and made for daily wear.",
        price: "Wholesale Pricing on Request",
        fabric: "Handloom Cotton",
        category: "Sarees",
        images: [ASSETS[2], ASSETS[0]],
        moq: "20 pieces",
        lead_time: "2–3 weeks",
        customization: "Natural dye palettes and border width",
        shipping: "Worldwide, insured air freight",
        created_at: now,
      },
      {
        _id: 3,
        title: "Indo-Western Jacket — Antique Zari",
        slug: "indo-western-jacket-antique-zari",
        description:
          "A structured jacket cut from hand-woven silk, lined in cotton and finished with antique zari piping. Designed for boutiques and resortwear floors.",
        price: "Wholesale Pricing on Request",
        fabric: "Pure Silk",
        category: "Indo-Western",
        images: [ASSETS[1], ASSETS[3]],
        moq: "15 pieces",
        lead_time: "4–5 weeks",
        customization: "Sleeve length, lining and embroidery",
        shipping: "Worldwide, insured air freight",
        created_at: now,
      },
      {
        _id: 4,
        title: "Pattu Pavadai Set — Temple Border",
        slug: "pattu-pavadai-temple-border",
        description:
          "Traditional pavadai and blouse in pure silk, bordered with a woven temple motif and a contrasting dupatta. Made to order for festive retail.",
        price: "Wholesale Pricing on Request",
        fabric: "Pure Silk",
        category: "Pattu Pavadai",
        images: [ASSETS[3], ASSETS[2]],
        moq: "10 sets",
        lead_time: "3–4 weeks",
        customization: "Size grading and colourways",
        shipping: "Worldwide, insured air freight",
        created_at: now,
      },
    ];
    await db.collection(C.products).insertMany(products);
    log(`products seeded (${products.length})`);
  }

  if ((await db.collection(C.collections).countDocuments()) === 0) {
    await db.collection(C.collections).insertMany([
      {
        _id: 1,
        name: "Sarees",
        slug: "sarees",
        description: "Kanjivaram-style silks, Kasavu and hand-woven cotton classics for the retail floor.",
        cover_image: ASSETS[0],
        sort_order: 1,
        is_active: true,
      },
      {
        _id: 2,
        name: "Indo-Western",
        slug: "indo-western",
        description: "Contemporary silhouettes cut from hand-woven fabric, finished with zari.",
        cover_image: ASSETS[1],
        sort_order: 2,
        is_active: true,
      },
      {
        _id: 3,
        name: "Pattu Pavadai & Half-Sarees",
        slug: "pattu-pavadai",
        description: "Festive sets for younger customers, woven to match the saree collections.",
        cover_image: ASSETS[3],
        sort_order: 3,
        is_active: true,
      },
    ]);
    log("collections seeded");
  }

  if ((await db.collection(C.links).countDocuments()) === 0) {
    await db.collection(C.links).insertMany([
      { collection_id: 1, product_id: 1, sort_order: 1 },
      { collection_id: 1, product_id: 2, sort_order: 2 },
      { collection_id: 2, product_id: 3, sort_order: 1 },
      { collection_id: 3, product_id: 4, sort_order: 1 },
    ]);
    log("collection links seeded");
  }

  if ((await db.collection(C.sections).countDocuments()) === 0) {
    await db.collection(C.sections).insertMany([
      {
        _id: 1,
        section_key: "hero",
        name: "Hero",
        content: {
          eyebrow: "Hand-woven heirlooms",
          title: "Silk sarees & festive wear",
          subtitle: "Pure zari, pit looms and natural dyes — woven in India for boutiques worldwide.",
        },
        is_active: true,
        sort_order: 1,
        updated_at: now,
      },
      {
        _id: 2,
        section_key: "promise",
        name: "Promise",
        content: { title: "Why Aksharkala", body: "Hand-woven, hand-inspected, fairly traded." },
        is_active: true,
        sort_order: 2,
        updated_at: now,
      },
      {
        _id: 3,
        section_key: "cta",
        name: "Closing call to action",
        content: { title: "Begin your journey", body: "Request the wholesale lookbook and price list." },
        is_active: true,
        sort_order: 3,
        updated_at: now,
      },
    ]);
    log("sections seeded");
  }
}

async function main() {
  await client.connect();
  const db = client.db(dbName);
  console.log(`\nInitialising ${dbName} at ${uri.replace(/\/\/[^@]*@/, "//***@")}\n`);

  await createIndexes(db);
  await seedCatalogue(db);
  await syncCounters(db);
  const admin = await seedAdmin(db);

  console.log("\nDone.");
  if (admin) {
    console.log(`\n  Sign in at /admin/login\n    email:    ${admin.email}\n    password: ${admin.password}\n`);
  }
}

main()
  .catch((err) => {
    console.error("\nFailed:", err);
    process.exitCode = 1;
  })
  .finally(() => client.close());
