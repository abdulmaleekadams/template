import type { BusinessCreateRequest } from './business-create.request';
import type { CreateCustomerAccountRequest } from './create-customer-account.request';
import type { UserCreateRequest } from './user-create.request';

export interface BusinessOnboardingRequest {
  account?: CreateCustomerAccountRequest;
  business?: BusinessCreateRequest;
  businessBatchRecordId?: number;
  shouldSendLoginDetails?: boolean;
  user?: UserCreateRequest;
}
