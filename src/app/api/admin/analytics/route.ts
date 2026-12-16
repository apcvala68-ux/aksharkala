import { NextRequest, NextResponse } from "next/server";
import { getDb, COL, toDto } from "@/lib/db";
import { requireAdmin } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const db = await getDb();

  try {
    switch (type) {
      case "inquiries": {
        const col = db.collection(COL.inquiries);
        const [total, pending, replied, closed, recent] = await Promise.all([
          col.countDocuments({}),
          col.countDocuments({ status: "pending" }),
          col.countDocuments({ status: "replied" }),
          col.countDocuments({ status: "closed" }),
          col
            .aggregate([
              { $sort: { created_at: -1 } },
              { $limit: 5 },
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
          total,
          pending,
          replied,
          closed,
          recent: recent.map((d) => toDto(d as Record<string, unknown>)),
        });
      }

      case "orders": {
        const col = db.collection(COL.orders);
        const notCancelled = { status: { $ne: "cancelled" } };
        const [total, quoted, confirmed, processing, shipped, delivered] = await Promise.all([
          col.countDocuments(notCancelled),
          col.countDocuments({ status: "quoted" }),
          col.countDocuments({ status: "confirmed" }),
          col.countDocuments({ status: "processing" }),
          col.countDocuments({ status: "shipped" }),
          col.countDocuments({ status: "delivered" }),
        ]);

        return NextResponse.json({ total, quoted, confirmed, processing, shipped, delivered });
      }

      case "products": {
        const total = await db.collection(COL.products).countDocuments({});
        return NextResponse.json({ total });
      }

      case "summary": {
        const [totalInquiries, totalOrders, totalProducts] = await Promise.all([
          db.collection(COL.inquiries).countDocuments({}),
          db.collection(COL.orders).countDocuments({ status: { $ne: "cancelled" } }),
          db.collection(COL.products).countDocuments({}),
        ]);

        return NextResponse.json({
          totalInquiries,
          totalOrders,
          totalProducts,
          conversionRate:
            totalInquiries > 0 ? Math.round((totalOrders / totalInquiries) * 100) : 0,
        });
      }

      default:
        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
