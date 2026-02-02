import type { BusinessUser } from '../models/business-user.model';

export interface BusinessUserReadSingleResponse {
  data: BusinessUser;
  responseCode: string;
  responseMessage: string;
}
