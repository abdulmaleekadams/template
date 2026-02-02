export interface BasePaginatedResponseObject {
  currentPage: number;
  data: Record<string, unknown>[];
  pageSize: number;
  responseCode: string;
  responseMessage: string;
  totalPages: number;
  totalRecords: number;
}
