export interface Meta {
  count: number;
  currentPage: number;
  perPage: number;
  totalCount: number;
  totalPages: number;
}

export const DEFAULT_PER_PAGE_OPTIONS = [10, 20, 30, 40, 50] as const;

export type PerPageOption = (typeof DEFAULT_PER_PAGE_OPTIONS)[number];

export enum SortOrder {
  Asc = 'asc',
  Desc = 'desc',
}

export interface PaginationParams {
  page?: number;
  perPage?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: Meta;
}
