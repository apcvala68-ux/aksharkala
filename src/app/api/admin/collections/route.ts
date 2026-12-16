import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, toDtos, nextId, escapeRegex, parsePagination, parseSort, logActivity } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const { page, limit, skip } = parsePagination(searchParams, 10);
    const { field, dir } = parseSort(searchParams, "sort_order", 1);

    const filter: Record<string, unknown> = {};
    if (search) filter.name = { $regex: escapeRegex(search), $options: "i" };

    const db = await getDb();
    const col = db.collection(COL.collections);
    const [docs, total] = await Promise.all([
      col.find(filter).sort({ [field]: dir }).skip(skip).limit(limit).toArray(),
      col.countDocuments(filter),
    ]);

    return NextResponse.json({
      collections: toDtos(docs),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const body = await request.json();
    const { name, slug, description, cover_image, sort_order, is_active, product_ids } = body;

    if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

    const db = await getDb();
    const id = await nextId(COL.collections);
    const collection = {
      _id: id,
      name,
      slug: slug || String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: description ?? null,
      cover_image: cover_image ?? null,
      sort_order: sort_order || 0,
      is_active: is_active !== false,
      created_at: new Date(),
    };

    await db.collection(COL.collections).insertOne(collection);

    if (Array.isArray(product_ids) && product_ids.length > 0) {
      await db.collection(COL.collectionProducts).insertMany(
        product_ids.map((pid: number, idx: number) => ({
          collection_id: id,
          product_id: Number(pid),
          sort_order: idx,
        }))
      );
    }

    await logActivity(auth.session.id, "created", "product", id, { name, type: "collection" });

    return NextResponse.json({ collection: toDto(collection) }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
