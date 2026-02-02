import type { CartItemResponse } from './cart-item.response';

export interface CartResponse {
  cartId?: string;
  createdAt?: string;
  itemCount: number;
  items: CartItemResponse[];
  status?: 'ABANDONED' | 'ACTIVE' | 'CHECKED_OUT' | 'DELETED';
  storeId?: string;
  storeName?: string;
  totalAmount: number;
  updatedAt?: string;
}
