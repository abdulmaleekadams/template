import type { CartResponse } from './cart.response';

export interface CartReadSingleResponse {
  data: CartResponse;
  responseCode: string;
  responseMessage: string;
}
