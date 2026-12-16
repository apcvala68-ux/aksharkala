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
    .collection(COL.inquiries)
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
              },
              null,
            ],
          },
        },
      },
      { $project: { _product: 0 } },
    ])
    .toArray();

  if (!docs.length) return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });

  return NextResponse.json({ inquiry: toDto(docs[0] as Record<string, unknown>) });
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

    const db = await getDb();
    const result = await db
      .collection(COL.inquiries)
      .findOneAndUpdate(
        { _id: numericId as unknown as never },
        { $set: { status: body.status } },
        { returnDocument: "after" }
      );

    if (!result) return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });

    await logActivity(auth.session.id, "status_changed", "inquiry", numericId, {
      new_status: body.status,
    });

    return NextResponse.json({ inquiry: toDto(result as Record<string, unknown>) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
