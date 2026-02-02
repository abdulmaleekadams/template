import type { Pagination } from '../models/pagination.model';
import type { PaymentStatusResponse } from './payment-status.response';

export interface PaymentStatusReadListResponse {
  data: PaymentStatusResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
