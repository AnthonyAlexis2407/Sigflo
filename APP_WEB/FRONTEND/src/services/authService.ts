import { apiRequest } from './api';

export interface UserProfile {
  id_usuario: string;
  email: string;
  nombre: string;
  apellido: string;
  rol: string;
  activo: boolean;
  bloqueado: boolean;
}

export const authService = {
  async login(username: string, password: string) {
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    const data = await apiRequest<{ access_token: string; token_type: string; user?: UserProfile }>(
      '/auth/login/access-token',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      }
    );

    if (data.access_token) {
      localStorage.setItem('sigflo_token', data.access_token);
      if (data.user) {
        localStorage.setItem('sigflo_user', JSON.stringify(data.user));
      }
    }
    return data;
  },

  async loginConductor(identificador: string, password: string) {
    const data = await apiRequest<{
      access_token: string;
      refresh_token: string;
      token_type: string;
      conductor?: any;
      user?: UserProfile;
    }>('/auth/login-conductor', {
      method: 'POST',
      body: JSON.stringify({ identificador, password }),
    });

    if (data.access_token) {
      localStorage.setItem('sigflo_token', data.access_token);
      if (data.user) {
        localStorage.setItem('sigflo_user', JSON.stringify(data.user));
      }
    }
    return data;
  },

  async getMe() {
    return apiRequest<UserProfile>('/auth/me');
  },

  logout() {
    localStorage.removeItem('sigflo_token');
    localStorage.removeItem('sigflo_user');
  },

  async recuperarPassword(email: string) {
    return apiRequest<{ status: string; message: string }>('/auth/recuperar-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }
};
