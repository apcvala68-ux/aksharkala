import { NextResponse } from "next/server";
import { getDb, COL, toDto } from "@/lib/db";
import { fallbackCollections } from "@/lib/fallback";

export async function GET() {
  try {
    const db = await getDb();
    const [collections, counts] = await Promise.all([
      db
        .collection(COL.collections)
        .find({ is_active: { $ne: false } })
        .sort({ sort_order: 1 })
        .toArray(),
      db
        .collection(COL.collectionProducts)
        .aggregate<{ _id: number; count: number }>([
          { $group: { _id: "$collection_id", count: { $sum: 1 } } },
        ])
        .toArray(),
    ]);

    const countMap = new Map(counts.map((c) => [c._id, c.count]));

    return NextResponse.json({
      collections: collections.map((col) => ({
        ...toDto(col),
        product_count: countMap.get(col._id as unknown as number) || 0,
      })),
    });
  } catch (err) {
    console.error("collections GET: database unavailable, using snapshot", err);
    return NextResponse.json({ collections: fallbackCollections() });
  }
}
