import { NextResponse } from "next/server";
import { getDb, COL, toDtos } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const db = await getDb();
    const docs = await db
      .collection(COL.sections)
      .find({})
      .sort({ sort_order: 1 })
      .toArray();

    return NextResponse.json(toDtos(docs));
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
