export interface OrderUpdateRequest {
  orderAttributedLinkCasterProfileId?: string;
  orderCustomerEmail?: string;
  orderCustomerName?: string;
  orderId: string;
  orderLinkCasterCommission?: number;
  orderStatus?: 'CANCELLED' | 'CONFIRMED' | 'DELETED' | 'DELIVERED' | 'PENDING' | 'REFUNDED' | 'SHIPPED';
  orderStoreId?: string;
  orderTotalAmount?: number;
  orderUpdatedAt?: string;
}
