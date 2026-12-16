import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, logActivity } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  const { id } = await params;
  const numericId = Number(id);
  if (Number.isNaN(numericId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const db = await getDb();
  const product = await db.collection(COL.products).findOne({ _id: numericId as unknown as never });
  if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

  return NextResponse.json({ product: toDto(product) });
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  const { id } = await params;
  const numericId = Number(id);
  if (Number.isNaN(numericId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { id: _ignoredId, _id: _ignoredMongoId, ...updates } = body;

    const db = await getDb();
    const result = await db
      .collection(COL.products)
      .findOneAndUpdate(
        { _id: numericId as unknown as never },
        { $set: updates },
        { returnDocument: "after" }
      );

    if (!result) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    await logActivity(auth.session.id, "updated", "product", numericId, updates);

    return NextResponse.json({ product: toDto(result as Record<string, unknown>) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  const { id } = await params;
  const numericId = Number(id);
  if (Number.isNaN(numericId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const db = await getDb();
  const result = await db
    .collection(COL.products)
    .deleteOne({ _id: numericId as unknown as never });

  if (result.deletedCount === 0) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  await db
    .collection(COL.collectionProducts)
    .deleteMany({ product_id: numericId });
  await logActivity(auth.session.id, "deleted", "product", numericId);

  return NextResponse.json({ success: true });
}
