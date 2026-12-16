import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, toDtos, nextId, escapeRegex, parsePagination, parseSort, logActivity } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const { page, limit, skip } = parsePagination(searchParams, 50);
    const { field, dir } = parseSort(searchParams, "sort_order", 1);

    const filter: Record<string, unknown> = {};
    if (search) filter.name = { $regex: escapeRegex(search), $options: "i" };

    const db = await getDb();
    const col = db.collection(COL.categories);
    const [docs, total] = await Promise.all([
      col.find(filter).sort({ [field]: dir }).skip(skip).limit(limit).toArray(),
      col.countDocuments(filter),
    ]);

    return NextResponse.json({
      categories: toDtos(docs),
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
    const { name, slug, description, sort_order } = body;

    if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

    const db = await getDb();
    const id = await nextId(COL.categories);
    const category = {
      _id: id,
      name,
      slug: slug || String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: description ?? null,
      sort_order: sort_order || 0,
      created_at: new Date(),
    };

    await db.collection(COL.categories).insertOne(category);
    await logActivity(auth.session.id, "created", "product", id, { name, type: "category" });

    return NextResponse.json({ category: toDto(category) }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
