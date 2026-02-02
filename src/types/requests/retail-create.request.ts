import type { CreateCustomerAccountRequest } from './create-customer-account.request';
import type { DeviceCreateRequest } from './device-create.request';

export interface RetailCreateRequest {
  account: CreateCustomerAccountRequest;
  device?: DeviceCreateRequest;
  retailCountryCode?: string;
  retailDob?: string;
  retailEmail?: string;
  retailFirstName?: string;
  retailGender?: string;
  retailInviteCode?: string;
  retailLastName?: string;
  retailMiddleName?: string;
  retailPassword?: string;
  retailPhoneNumber?: string;
  retailTransactionPin?: string;
}
