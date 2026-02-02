import type { Director } from '../models/director.model';

export interface DirectorReadSingleResponse {
  data: Director;
  responseCode: string;
  responseMessage: string;
}
