import type { Files } from '../models/files.model';
import type { PhotoData } from '../models/photo-data.model';

export interface DocumentCreateRequest {
  documentCustomerId?: string;
  documentDirectorId?: string;
  documentDocumentTypeCode?: string;
  documentFiles?: Files[];
  documentNumber?: string;
  documentUrl1?: string;
  documentUrl2?: string;
  documentVerificationPhoto?: string;
  documentVerificationPhotoData?: PhotoData;
}
