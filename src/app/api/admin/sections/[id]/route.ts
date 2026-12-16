import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, logActivity } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  const { id } = await params;
  const numId = parseInt(id, 10);
  if (isNaN(numId)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const db = await getDb();
  const section = await db.collection(COL.sections).findOne({ _id: numId as unknown as never });
  if (!section) return NextResponse.json({ error: "Section not found" }, { status: 404 });

  return NextResponse.json(toDto(section));
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  const { id } = await params;
  const numId = parseInt(id, 10);
  if (isNaN(numId)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  try {
    const body = await request.json();
    const updates: Record<string, unknown> = { updated_at: new Date() };

    if (body.content !== undefined) updates.content = body.content;
    if (body.is_active !== undefined) updates.is_active = body.is_active;
    if (body.name !== undefined) updates.name = body.name;
    if (body.sort_order !== undefined) updates.sort_order = body.sort_order;

    const db = await getDb();
    const result = await db
      .collection(COL.sections)
      .findOneAndUpdate(
        { _id: numId as unknown as never },
        { $set: updates },
        { returnDocument: "after" }
      );

    if (!result) return NextResponse.json({ error: "Section not found" }, { status: 404 });

    await logActivity(auth.session.id, "update", "settings", numId, {
      section_key: result.section_key,
    });

    return NextResponse.json(toDto(result as Record<string, unknown>));
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
