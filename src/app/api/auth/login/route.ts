import { NextRequest, NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { getDb, COL, toDto } from "@/lib/db";
import { setSessionCookie, type AdminSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 }
    );
  }

  try {
    const db = await getDb();
    const admin = await db
      .collection(COL.adminUsers)
      .findOne({ email: String(email).toLowerCase().trim() });

    if (!admin || !admin.password_hash) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const valid = await compare(String(password), admin.password_hash as string);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const session: AdminSession = {
      id: admin._id as unknown as number,
      email: admin.email as string,
      full_name: (admin.full_name as string) ?? null,
      role: (admin.role as AdminSession["role"]) || "admin",
    };

    await setSessionCookie(session);
    const dto = toDto(admin);

    return NextResponse.json({ user: dto, admin: dto });
  } catch (err) {
    console.error("login failed:", err);
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}
