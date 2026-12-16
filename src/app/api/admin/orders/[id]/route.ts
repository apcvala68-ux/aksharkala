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
  const docs = await db
    .collection(COL.orders)
    .aggregate([
      { $match: { _id: numericId } },
      {
        $lookup: {
          from: COL.products,
          localField: "product_id",
          foreignField: "_id",
          as: "_product",
        },
      },
      { $unwind: { path: "$_product", preserveNullAndEmptyArrays: true } },
      {
        $addFields: {
          products: {
            $cond: [
              { $ifNull: ["$_product._id", false] },
              {
                title: "$_product.title",
                category: "$_product.category",
                fabric: "$_product.fabric",
                images: "$_product.images",
              },
              null,
            ],
          },
        },
      },
      { $project: { _product: 0 } },
    ])
    .toArray();

  if (!docs.length) return NextResponse.json({ error: "Order not found" }, { status: 404 });

  return NextResponse.json({ order: toDto(docs[0] as Record<string, unknown>) });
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
      .collection(COL.orders)
      .findOneAndUpdate(
        { _id: numericId as unknown as never },
        { $set: { ...updates, updated_at: new Date() } },
        { returnDocument: "after" }
      );

    if (!result) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    await logActivity(auth.session.id, "updated", "order", numericId, updates);

    return NextResponse.json({ order: toDto(result as Record<string, unknown>) });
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
    .collection(COL.orders)
    .deleteOne({ _id: numericId as unknown as never });

  if (result.deletedCount === 0) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  await logActivity(auth.session.id, "deleted", "order", numericId);

  return NextResponse.json({ success: true });
}
