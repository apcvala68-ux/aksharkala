import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto, escapeRegex, parsePagination, parseSort, startOfDay, nextDay } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const dateFrom = searchParams.get("dateFrom") || "";
    const dateTo = searchParams.get("dateTo") || "";
    const { page, limit, skip } = parsePagination(searchParams, 10);
    const { field, dir } = parseSort(searchParams, "created_at", -1);

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (dateFrom || dateTo) {
      const range: Record<string, Date> = {};
      if (dateFrom) range.$gte = startOfDay(dateFrom);
      if (dateTo) range.$lt = nextDay(dateTo);
      filter.created_at = range;
    }
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [{ company_name: rx }, { contact_name: rx }, { email: rx }];
    }

    const db = await getDb();
    const col = db.collection(COL.inquiries);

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
      inquiries: docs.map((d) => toDto(d as Record<string, unknown>)),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
