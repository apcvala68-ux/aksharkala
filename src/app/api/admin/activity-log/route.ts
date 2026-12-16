import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDtos } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(200, parseInt(searchParams.get("limit") || "50", 10) || 50);

    const db = await getDb();
    const docs = await db
      .collection(COL.activityLog)
      .find({})
      .sort({ created_at: -1 })
      .limit(limit)
      .toArray();

    return NextResponse.json({ logs: toDtos(docs) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
