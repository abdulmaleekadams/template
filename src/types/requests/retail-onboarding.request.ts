import type { CreateCustomerAccountRequest } from './create-customer-account.request';

export interface RetailOnboardingRequest {
  account?: CreateCustomerAccountRequest;
  retailBatchRecordId?: number;
  retailCountryCode?: string;
  retailDob?: string;
  retailEmail?: string;
  retailFirstName?: string;
  retailGender?: string;
  retailLastName?: string;
  retailMiddleName?: string;
  retailPhoneNumber?: string;
  retailTierId?: number;
  shouldSendLoginDetails?: boolean;
}
