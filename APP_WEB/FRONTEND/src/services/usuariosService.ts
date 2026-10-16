import { apiRequest } from './api';

export interface Usuario {
  id_usuario: string;
  email: string;
  nombre: string;
  apellido: string;
  rol: string;
  activo: boolean;
  bloqueado: boolean;
  intentos_fallidos?: number;
  ultimo_acceso?: string;
}

export const usuariosService = {
  async getUsuarios(): Promise<Usuario[]> {
    return apiRequest<Usuario[]>('/usuarios');
  },

  async desbloquearUsuario(idUsuario: string): Promise<Usuario> {
    return apiRequest<Usuario>(`/usuarios/${idUsuario}/desbloquear`, { method: 'POST' });
  },

  async inactivarUsuario(idUsuario: string): Promise<Usuario> {
    return apiRequest<Usuario>(`/usuarios/${idUsuario}/inactivar`, { method: 'POST' });
  },

  async activarUsuario(idUsuario: string): Promise<Usuario> {
    return apiRequest<Usuario>(`/usuarios/${idUsuario}/activar`, { method: 'POST' });
  },

  async createUsuario(data: { email: string; password?: string; nombre: string; apellido: string; rol: string }): Promise<Usuario> {
    return apiRequest<Usuario>('/usuarios', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateUsuario(idUsuario: string, data: Partial<Usuario>): Promise<Usuario> {
    return apiRequest<Usuario>(`/usuarios/${idUsuario}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
};
