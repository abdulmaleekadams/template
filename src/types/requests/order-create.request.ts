export interface OrderCreateRequest {
  orderAttributedLinkCasterProfileId?: string;
  orderCreatedAt?: string;
  orderCustomerEmail?: string;
  orderCustomerName?: string;
  orderLinkCasterCommission?: number;
  orderStatus?: 'CANCELLED' | 'CONFIRMED' | 'DELETED' | 'DELIVERED' | 'PENDING' | 'REFUNDED' | 'SHIPPED';
  orderStoreId: string;
  orderTotalAmount: number;
  orderUpdatedAt?: string;
}
