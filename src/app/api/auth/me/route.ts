import { NextResponse } from "next/server";
import { getDb, COL, toDto } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  try {
    const db = await getDb();
    const admin = await db
      .collection(COL.adminUsers)
      .findOne({ _id: session.id as unknown as never });

    if (!admin) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const dto = toDto(admin);
    return NextResponse.json({ user: dto, admin: dto });
  } catch (err) {
    console.error("session lookup failed:", err);
    return NextResponse.json({ error: "Session lookup failed" }, { status: 500 });
  }
}
