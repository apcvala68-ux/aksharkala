import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, toDtos, logActivity } from "@/lib/db";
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
  const collection = await db
    .collection(COL.collections)
    .findOne({ _id: numericId as unknown as never });

  if (!collection) return NextResponse.json({ error: "Collection not found" }, { status: 404 });

  const links = await db
    .collection(COL.collectionProducts)
    .find({ collection_id: numericId })
    .sort({ sort_order: 1 })
    .toArray();

  const productIds = links.map((l) => l.product_id);
  let products: Record<string, unknown>[] = [];

  if (productIds.length > 0) {
    const docs = await db
      .collection(COL.products)
      .find({ _id: { $in: productIds } })
      .toArray();
    const byId = new Map(docs.map((d) => [d._id, d]));
    products = productIds
      .map((pid) => byId.get(pid))
      .filter((d): d is NonNullable<typeof d> => d != null)
      .map((d) => toDto(d)!);
  }

  return NextResponse.json({ collection: toDto(collection), products });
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
    const {
      product_ids,
      id: _ignoredId,
      _id: _ignoredMongoId,
      ...collectionData
    } = body;

    const db = await getDb();
    const result = await db
      .collection(COL.collections)
      .findOneAndUpdate(
        { _id: numericId as unknown as never },
        { $set: collectionData },
        { returnDocument: "after" }
      );

    if (!result) return NextResponse.json({ error: "Collection not found" }, { status: 404 });

    if (Array.isArray(product_ids)) {
      await db.collection(COL.collectionProducts).deleteMany({ collection_id: numericId });
      if (product_ids.length > 0) {
        await db.collection(COL.collectionProducts).insertMany(
          product_ids.map((pid: number, idx: number) => ({
            collection_id: numericId,
            product_id: Number(pid),
            sort_order: idx,
          }))
        );
      }
    }

    await logActivity(auth.session.id, "updated", "product", numericId, {
      ...collectionData,
      type: "collection",
    });

    return NextResponse.json({ collection: toDto(result as Record<string, unknown>) });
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
  await db.collection(COL.collectionProducts).deleteMany({ collection_id: numericId });
  const result = await db
    .collection(COL.collections)
    .deleteOne({ _id: numericId as unknown as never });

  if (result.deletedCount === 0) {
    return NextResponse.json({ error: "Collection not found" }, { status: 404 });
  }

  await logActivity(auth.session.id, "deleted", "product", numericId, { type: "collection" });

  return NextResponse.json({ success: true });
}
