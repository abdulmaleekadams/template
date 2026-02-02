import type { User } from '../models/user.model';

export interface UserReadSingleResponse {
  data: User;
  responseCode: string;
  responseMessage: string;
}
