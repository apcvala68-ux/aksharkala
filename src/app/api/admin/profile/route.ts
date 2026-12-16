import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function PUT(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  const body = await request.json();
  const { full_name } = body;

  if (!full_name || typeof full_name !== "string" || full_name.trim().length === 0) {
    return NextResponse.json({ error: "Full name is required" }, { status: 400 });
  }

  try {
    const db = await getDb();
    const result = await db
      .collection(COL.adminUsers)
      .findOneAndUpdate(
        { _id: auth.session.id as unknown as never },
        { $set: { full_name: full_name.trim() } },
        { returnDocument: "after" }
      );

    if (!result) return NextResponse.json({ error: "Admin not found" }, { status: 404 });

    return NextResponse.json({ admin: toDto(result as Record<string, unknown>) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
