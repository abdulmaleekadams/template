export interface OrderItemCreateRequest {
  orderItemCreatedAt?: string;
  orderItemOrderId: string;
  orderItemProductId: string;
  orderItemQuantity?: number;
  orderItemStatus?: 'CANCELLED' | 'CONFIRMED' | 'DELETED' | 'DELIVERED' | 'PENDING' | 'REFUNDED' | 'SHIPPED';
  orderItemTotalPrice?: number;
  orderItemUnitPrice?: number;
  orderItemUpdatedAt?: string;
}
