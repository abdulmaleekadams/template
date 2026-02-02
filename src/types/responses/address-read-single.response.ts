import type { Address } from '../models/address.model';

export interface AddressReadSingleResponse {
  data: Address;
  responseCode: string;
  responseMessage: string;
}
