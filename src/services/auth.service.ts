import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from './api.service';
import { queryKeys } from './query-keys';
import type { LoginRequest } from '@/types/requests';
import type { LoginResponse, UserResponse } from '@/types/responses';

const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',
} as const;

// Base service functions
export const authService = {
  login: (credentials: LoginRequest): Promise<LoginResponse> =>
    apiService.post<LoginResponse>(AUTH_ENDPOINTS.LOGIN, credentials),

  logout: (): Promise<void> => apiService.post(AUTH_ENDPOINTS.LOGOUT),

  getCurrentUser: (): Promise<UserResponse> => apiService.get<UserResponse>(AUTH_ENDPOINTS.ME),
};

// TanStack Query hooks

/** Get current authenticated user */
export function useCurrentUser(enabled = true) {
  return useQuery({
    queryKey: [...queryKeys.authenticationController, 'me'],
    queryFn: () => authService.getCurrentUser(),
    enabled,
    retry: false,
  });
}

/** Login mutation */
export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      queryClient.setQueryData([...queryKeys.authenticationController, 'me'], data);
    },
  });
}

/** Logout mutation */
export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      localStorage.removeItem('token');
      queryClient.setQueryData([...queryKeys.authenticationController, 'me'], null);
      queryClient.clear();
    },
  });
}
