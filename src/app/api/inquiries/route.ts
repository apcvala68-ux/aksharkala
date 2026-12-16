import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, nextId } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { product_id, company_name, contact_name, email, phone, message } = body;

    if (!company_name || !contact_name || !email) {
      return NextResponse.json(
        { error: "Company name, contact name, and email are required." },
        { status: 400 }
      );
    }

    if (!String(email).includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const numericProductId =
      product_id === undefined || product_id === null || product_id === ""
        ? null
        : Number(product_id);

    await db.collection(COL.inquiries).insertOne({
      _id: await nextId(COL.inquiries),
      product_id: Number.isNaN(numericProductId) ? null : numericProductId,
      company_name,
      contact_name,
      email,
      phone: phone || null,
      message: message || null,
      status: "pending",
      created_at: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry submitted successfully. Our team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("inquiry POST failed:", err);
    return NextResponse.json(
      { error: "Failed to submit inquiry. Please try again." },
      { status: 500 }
    );
  }
}
