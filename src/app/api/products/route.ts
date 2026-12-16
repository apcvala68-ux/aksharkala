import { NextResponse } from "next/server";
import { getDb, COL } from "@/lib/db";
import { fallbackProductList } from "@/lib/fallback";

/** Lightweight public product list (id + title) used by inquiry dropdowns. */
export async function GET() {
  try {
    const db = await getDb();
    const docs = await db
      .collection(COL.products)
      .find({})
      .sort({ _id: 1 })
      .project({ _id: 1, title: 1 })
      .toArray();

    return NextResponse.json({
      products: docs.map((d) => ({ id: d._id, title: d.title })),
    });
  } catch (err) {
    console.error("products GET: database unavailable, using snapshot", err);
    return NextResponse.json({ products: fallbackProductList() });
  }
}
