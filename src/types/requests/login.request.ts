import type { DeviceCreateRequest } from './device-create.request';

export interface LoginRequest {
  countryCode?: string;
  device?: DeviceCreateRequest;
  deviceId?: string;
  email?: string;
  latitude?: string;
  longitude?: string;
  password?: string;
  phone?: string;
}
