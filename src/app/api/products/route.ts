import { NextResponse } from "next/server";
import { getDb, COL } from "@/lib/db";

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
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
