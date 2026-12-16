import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, nextId, escapeRegex, parsePagination, parseSort, logActivity } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "";
    const search = searchParams.get("search") || "";
    const { page, limit, skip } = parsePagination(searchParams, 10);
    const { field, dir } = parseSort(searchParams, "created_at", -1);

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [{ company_name: rx }, { contact_name: rx }, { email: rx }];
    }

    const db = await getDb();
    const col = db.collection(COL.orders);

    const [total, docs] = await Promise.all([
      col.countDocuments(filter),
      col
        .aggregate([
          { $match: filter },
          { $sort: { [field]: dir } },
          { $skip: skip },
          { $limit: limit },
          {
            $lookup: {
              from: COL.products,
              localField: "product_id",
              foreignField: "_id",
              as: "_product",
            },
          },
          { $unwind: { path: "$_product", preserveNullAndEmptyArrays: true } },
          {
            $addFields: {
              products: { $ifNull: [{ title: "$_product.title" }, null] },
            },
          },
          { $project: { _product: 0 } },
        ])
        .toArray(),
    ]);

    return NextResponse.json({
      orders: docs.map((d) => toDto(d as Record<string, unknown>)),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const body = await request.json();
    const { company_name, contact_name, email, phone, product_id, quantity, notes, total_value, currency } = body;

    if (!company_name || !contact_name || !email) {
      return NextResponse.json(
        { error: "Company, contact, and email are required" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const id = await nextId(COL.orders);
    const order = {
      _id: id,
      inquiry_id: null,
      product_id: product_id ? Number(product_id) : null,
      company_name,
      contact_name,
      email,
      phone: phone ?? null,
      status: "quoted",
      total_value: total_value ? parseFloat(total_value) : null,
      currency: currency || "INR",
      quantity: quantity ? parseInt(quantity, 10) : null,
      notes: notes ?? null,
      created_at: new Date(),
      updated_at: new Date(),
    };

    await db.collection(COL.orders).insertOne(order);
    await logActivity(auth.session.id, "created", "order", id, { company_name, product_id });

    return NextResponse.json({ order: toDto(order) }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
