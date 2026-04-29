/**
 * Shared API result wrapper.
 * All domain API functions must return this type so callers
 * can handle loading / success / error states uniformly.
 */
export type ApiResult<T> =
  | { status: "success"; data: T }
  | { status: "error"; message: string };

/** Generic pagination metadata returned by list endpoints */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
}

export interface PaginatedResult<T> {
  items: T[];
  meta: PaginationMeta;
}
