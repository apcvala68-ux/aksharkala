import { NextResponse } from "next/server";
import { getDb, COL } from "@/lib/db";
import { fallbackSections } from "@/lib/fallback";

export async function GET() {
  try {
    const db = await getDb();
    const sections = await db
      .collection(COL.sections)
      .find({ is_active: { $ne: false } })
      .sort({ sort_order: 1 })
      .project({ section_key: 1, content: 1 })
      .toArray();

    const map: Record<string, unknown> = {};
    sections.forEach((s) => {
      map[s.section_key as string] = s.content;
    });
    return NextResponse.json(map);
  } catch (err) {
    console.error("sections GET: database unavailable, using snapshot", err);
    return NextResponse.json(fallbackSections(), { status: 200 });
  }
}
