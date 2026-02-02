import type { LinkCasterProfileDetailsResponse } from './link-caster-profile-details.response';

export interface BasePaginatedResponseLinkCasterProfileDetailsResponse {
  currentPage: number;
  data: LinkCasterProfileDetailsResponse[];
  pageSize: number;
  responseCode: string;
  responseMessage: string;
  totalPages: number;
  totalRecords: number;
}
