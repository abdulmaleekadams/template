import type { BusinessCreateRequest } from './business-create.request';
import type { CreateCustomerAccountRequest } from './create-customer-account.request';
import type { UserCreateRequest } from './user-create.request';

export interface InitiateBusinessEnrollmentRequest {
  account: CreateCustomerAccountRequest;
  business?: BusinessCreateRequest;
  user?: UserCreateRequest;
}
