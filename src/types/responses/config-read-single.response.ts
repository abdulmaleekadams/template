import type { Config } from '../models/config.model';

export interface ConfigReadSingleResponse {
  data: Config;
  responseCode: string;
  responseMessage: string;
}
