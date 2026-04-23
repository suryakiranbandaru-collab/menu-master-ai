/**
 * Generic data access layer over Supabase.
 * RLS enforces row ownership — no need to filter by user_id client-side.
 */
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type TableName = keyof Database["public"]["Tables"];

type Row<T extends TableName> = Database["public"]["Tables"][T]["Row"];
type Insert<T extends TableName> = Database["public"]["Tables"][T]["Insert"];
type Update<T extends TableName> = Database["public"]["Tables"][T]["Update"];

export type ListOptions = {
  filters?: Record<string, unknown>;
  orderBy?: string;
  ascending?: boolean;
  page?: number;
  pageSize?: number;
  search?: { column: string; query: string };
};

const log = (scope: string, ...args: unknown[]) =>
  // eslint-disable-next-line no-console
  console.debug(`[db:${scope}]`, ...args);

// We intentionally type-erase the table name on the supabase call sites to keep
// this layer generic. RLS + zod (in callers) provide safety. Row types are kept
// strict for consumers.
const tbl = (name: TableName) => supabase.from(name as never) as unknown as ReturnType<typeof supabase.from>;

export async function getAll<T extends TableName>(
  table: T,
  opts: ListOptions = {},
): Promise<Row<T>[]> {
  let query = tbl(table).select("*");
  if (opts.filters) {
    for (const [k, v] of Object.entries(opts.filters)) {
      if (v !== undefined && v !== null) query = query.eq(k, v as never);
    }
  }
  if (opts.search?.query) {
    query = query.ilike(opts.search.column, `%${opts.search.query}%`);
  }
  if (opts.orderBy) {
    query = query.order(opts.orderBy, { ascending: opts.ascending ?? true });
  }
  if (opts.page && opts.pageSize) {
    const from = (opts.page - 1) * opts.pageSize;
    query = query.range(from, from + opts.pageSize - 1);
  }
  const { data, error } = await query;
  if (error) {
    log(table, "getAll error", error);
    throw error;
  }
  return (data ?? []) as unknown as Row<T>[];
}

export async function getById<T extends TableName>(
  table: T,
  id: string,
): Promise<Row<T> | null> {
  const { data, error } = await tbl(table).select("*").eq("id", id).maybeSingle();
  if (error) {
    log(table, "getById error", error);
    throw error;
  }
  return (data ?? null) as unknown as Row<T> | null;
}

export async function createRecord<T extends TableName>(
  table: T,
  values: Insert<T>,
): Promise<Row<T>> {
  const { data, error } = await tbl(table).insert(values as never).select().single();
  if (error) {
    log(table, "create error", error);
    throw error;
  }
  return data as unknown as Row<T>;
}

export async function updateRecord<T extends TableName>(
  table: T,
  id: string,
  patch: Update<T>,
): Promise<Row<T>> {
  const { data, error } = await tbl(table)
    .update(patch as never)
    .eq("id", id)
    .select()
    .single();
  if (error) {
    log(table, "update error", error);
    throw error;
  }
  return data as unknown as Row<T>;
}

export async function deleteRecord<T extends TableName>(table: T, id: string): Promise<void> {
  const { error } = await tbl(table).delete().eq("id", id);
  if (error) {
    log(table, "delete error", error);
    throw error;
  }
}

export async function countRows<T extends TableName>(
  table: T,
  filters?: Record<string, unknown>,
): Promise<number> {
  let q = tbl(table).select("*", { count: "exact", head: true });
  if (filters) {
    for (const [k, v] of Object.entries(filters)) {
      if (v !== undefined && v !== null) q = q.eq(k, v as never);
    }
  }
  const { count, error } = await q;
  if (error) throw error;
  return count ?? 0;
}
