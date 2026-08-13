import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '@/types/auth';
import { api } from './apiService';

export const login = async (
  data: LoginRequest,
): Promise<LoginResponse | undefined> => {
  const response = await api.post<LoginResponse>('/auth/login', data);

  return response.data;
};

export const register = async (
  data: RegisterRequest,
): Promise<RegisterResponse | undefined> => {
  const response = await api.post<RegisterResponse>('/auth/register', data);

  return response.data;
};

export const logout = (): void => {
  sessionStorage.removeItem('access_token');
};

export function isAuthenticated(): boolean {
  return !!sessionStorage.getItem(ACCESS_TOKEN_KEY);
}
