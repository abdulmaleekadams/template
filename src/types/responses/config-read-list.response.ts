import type { Config } from '../models/config.model';

export interface ConfigReadListResponse {
  data: Config[];
  responseCode: string;
  responseMessage: string;
}
