export interface BaseDataResponse {
  data: Record<string, unknown>;
  responseCode: string;
  responseMessage: string;
}
