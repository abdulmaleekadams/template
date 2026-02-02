import type { SalesHistoryItemResponse } from './sales-history-item.response';

export interface SalesHistoryResponse {
  customerEmail?: string;
  customerName?: string;
  items: SalesHistoryItemResponse[];
  linkCasterCommission: number;
  orderDate?: string;
  orderId?: string;
  orderStatus?: string;
  storeId?: string;
  storeName?: string;
  totalAmount: number;
}
