import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, toDtos, nextId, escapeRegex, parsePagination, parseSort, logActivity } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const { page, limit, skip } = parsePagination(searchParams, 10);
    const { field, dir } = parseSort(searchParams, "id", 1);

    const filter: Record<string, unknown> = {};
    if (search) filter.title = { $regex: escapeRegex(search), $options: "i" };
    if (category) filter.category = category;

    const db = await getDb();
    const col = db.collection(COL.products);
    const [docs, total] = await Promise.all([
      col.find(filter).sort({ [field]: dir }).skip(skip).limit(limit).toArray(),
      col.countDocuments(filter),
    ]);

    return NextResponse.json({
      products: toDtos(docs),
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
    const { title, slug, description, price, fabric, category, moq, lead_time, customization, shipping, images } = body;

    if (!title) return NextResponse.json({ error: "Title is required" }, { status: 400 });

    const db = await getDb();
    const id = await nextId(COL.products);
    const product = {
      _id: id,
      title,
      slug: slug || String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: description ?? null,
      price: price || "Wholesale Pricing on Request",
      fabric: fabric ?? null,
      category: category ?? null,
      moq: moq ?? null,
      lead_time: lead_time ?? null,
      customization: customization ?? null,
      shipping: shipping || "FOB Mumbai / CIF global ports",
      images: images || [],
      created_at: new Date(),
    };

    await db.collection(COL.products).insertOne(product);
    await logActivity(auth.session.id, "created", "product", id, { title });

    return NextResponse.json({ product: toDto(product) }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
