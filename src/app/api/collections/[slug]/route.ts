import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const db = await getDb();

    const collection = await db
      .collection(COL.collections)
      .findOne({ slug, is_active: { $ne: false } });

    if (!collection) {
      return NextResponse.json({ error: "Collection not found" }, { status: 404 });
    }

    const links = await db
      .collection(COL.collectionProducts)
      .find({ collection_id: collection._id })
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
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
