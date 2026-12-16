import { getDb as getMongoDb } from "./mongo";
import type { Collection, Db } from "mongodb";

/** Shape of every domain document (integer `_id`, arbitrary columns). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- documents are schemaless
export type Row = { _id?: number | string; [key: string]: any };

type AppDb = Omit<Db, "collection"> & {
  collection: (name: string) => Collection<Row>;
};

/**
 * Typed database handle: collections keep Postgres' integer `_id`, which the
 * driver's default `Document` type (ObjectId) does not allow.
 */
export async function getDb(): Promise<AppDb> {
  return (await getMongoDb()) as unknown as AppDb;
}

/** Domain collections. `_cp` is the collection↔product junction table. */
export const COL = {
  products: "products",
  categories: "categories",
  collections: "collections",
  collectionProducts: "collection_products",
  inquiries: "inquiries",
  orders: "orders",
  sections: "sections",
  adminUsers: "admin_users",
  activityLog: "activity_log",
  counters: "counters",
} as const;

/**
 * Every domain document uses a small incrementing integer `_id` (same ids the
 * Postgres schema used), so API responses and public URLs keep working
 * unchanged. New ids come from a counters collection.
 */
export async function nextId(name: string): Promise<number> {
  const db = await getDb();
  const result = await db
    .collection(COL.counters)
    .findOneAndUpdate(
      { _id: name as unknown as never },
      { $inc: { seq: 1 } },
      { upsert: true, returnDocument: "after" }
    );
  return (result as unknown as { seq: number } | null)?.seq ?? 1;
}

/** Strips Mongo internals / secrets and exposes `id` like PostgREST did. */
export function toDto<T = Record<string, unknown>>(doc: Record<string, unknown> | null): T | null {
  if (!doc) return null;
  const { _id, password_hash: _passwordHash, ...rest } = doc;
  return { id: _id, ...rest } as T;
}

export function toDtos<T = Record<string, unknown>>(docs: Record<string, unknown>[]): T[] {
  return docs.map((d) => toDto<T>(d)).filter(Boolean) as T[];
}

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function parsePagination(searchParams: URLSearchParams, defaultLimit = 10) {
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const rawLimit = parseInt(searchParams.get("limit") || String(defaultLimit), 10) || defaultLimit;
  const limit = Math.min(200, Math.max(1, rawLimit));
  return { page, limit, skip: (page - 1) * limit };
}

export function parseSort(
  searchParams: URLSearchParams,
  defaultField = "created_at",
  defaultDir: 1 | -1 = -1
): { field: string; dir: 1 | -1 } {
  const requested = searchParams.get("sort") || defaultField;
  const field = requested === "id" ? "_id" : requested;
  const order = searchParams.get("order");
  const dir: 1 | -1 = order ? (order === "asc" ? 1 : -1) : defaultDir;
  return { field, dir };
}

export async function logActivity(
  adminId: number,
  action: string,
  entityType: string,
  entityId?: number | null,
  details?: unknown
): Promise<void> {
  try {
    const db = await getDb();
    await db.collection(COL.activityLog).insertOne({
      _id: await nextId(COL.activityLog),
      admin_id: adminId,
      action,
      entity_type: entityType,
      entity_id: entityId ?? null,
      details: details ?? null,
      ip_address: null,
      created_at: new Date(),
    });
  } catch (err) {
    // Activity logging must never break the primary operation.
    console.error("activity log failed:", err);
  }
}

/** ISO helpers so date filters behave like the old timestamptz columns. */
export function startOfDay(value: string): Date {
  const d = new Date(value);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function nextDay(value: string): Date {
  const d = new Date(value);
  d.setDate(d.getDate() + 1);
  return d;
}
