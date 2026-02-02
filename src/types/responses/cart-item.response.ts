export interface CartItemResponse {
  cartItemId?: string;
  productId?: string;
  productImageUrl?: string;
  productName?: string;
  quantity: number;
  totalPrice: number;
  unitPrice: number;
}
