import type { ApiKeyReadRequest } from '../requests/api-key-read.request';

export interface ApiKeyReadListResponse {
  data: ApiKeyReadRequest[];
  responseCode: string;
  responseMessage: string;
}
