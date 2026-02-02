export interface DocumentTypeCreateRequest {
  documentTypeCode: string;
  documentTypeCustomerType: string;
  documentTypeDescription: string;
  documentTypeFileType?: string;
  documentTypeIsCustom: string;
  documentTypeLivenessCheck?: string;
  documentTypeName?: string;
  documentTypeValueType: string;
  documentTypeViewType?: string;
}
