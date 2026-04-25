import { api } from './client';
import type { User } from '../types';

interface AuthResponse {
  user: User;
  token: string;
}

export const authApi = {
  register: (email: string, name: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { email, name, password }),
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),
};
