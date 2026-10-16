import { apiRequest } from './api';

export interface UnidadVehicular {
  id_unidad: string;
  placa: string;
  vin: string;
  marca: string;
  modelo: string;
  anio_fabricacion: number;
  numero_motor: string;
  tipo_combustible: string;
  capacidad_asientos: number;
  configuracion: string;
  capacidad_tanque_gal: number;
  kilometraje_actual: number;
  estado_operativo: string;
  conductor_titular: string;
  conductor_relevo: string;
  lat: number;
  lng: number;
  velocidad_kmh: number;
  rpm: number;
  temperatura_c: number;
  vibracion_rms: number;
  nivel_severidad: string;
  dispositivo_iot?: DispositivoIoT | null;
}

export interface DispositivoIoT {
  id_dispositivo: string;
  codigo: string;
  mac_address: string;
  id_unidad: string | null;
  topic_mqtt: string;
  frecuencia_muestreo_hz: number;
  firmware_version: string;
  estado_conexion: boolean;
}

export const flotaService = {
  async getUnidades(): Promise<UnidadVehicular[]> {
    return apiRequest<UnidadVehicular[]>('/flota/unidades');
  },

  async getUnidad(idOrPlaca: string): Promise<UnidadVehicular> {
    return apiRequest<UnidadVehicular>(`/flota/unidades/${idOrPlaca}`);
  },

  async crearUnidad(data: Partial<UnidadVehicular>): Promise<UnidadVehicular> {
    return apiRequest<UnidadVehicular>('/flota/unidades', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateUnidad(idOrPlaca: string, data: Partial<UnidadVehicular>): Promise<UnidadVehicular> {
    return apiRequest<UnidadVehicular>(`/flota/unidades/${idOrPlaca}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async getDispositivos(): Promise<DispositivoIoT[]> {
    return apiRequest<DispositivoIoT[]>('/flota/iot');
  },

  async createDispositivo(data: Partial<DispositivoIoT>): Promise<DispositivoIoT> {
    return apiRequest<DispositivoIoT>('/flota/iot', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async getConductores() {
    return apiRequest<any[]>('/flota/conductores');
  },

  async vincularDispositivo(idDispositivo: string, idUnidad: string, usuarioAdmin?: string): Promise<{ exito: boolean; mensaje: string }> {
    return apiRequest<{ exito: boolean; mensaje: string }>(`/flota/iot/${idDispositivo}/vincular`, {
      method: 'POST',
      body: JSON.stringify({ id_unidad: idUnidad, usuario_admin: usuarioAdmin }),
    });
  },

  async desvincularDispositivo(idUnidad: string, usuarioAdmin?: string, motivo?: string): Promise<{ exito: boolean; mensaje: string }> {
    return apiRequest<{ exito: boolean; mensaje: string }>(`/flota/unidades/${idUnidad}/desvincular-iot`, {
      method: 'POST',
      body: JSON.stringify({ usuario_admin: usuarioAdmin, motivo: motivo }),
    });
  },

  async asignarConductores(idUnidad: string, idTitular: string, idRelevo?: string, usuarioCoordinador?: string): Promise<{ exito: boolean; mensaje: string }> {
    return apiRequest<{ exito: boolean; mensaje: string }>(`/flota/unidades/${idUnidad}/asignar-conductores`, {
      method: 'POST',
      body: JSON.stringify({
        id_conductor_titular: idTitular,
        id_conductor_relevo: idRelevo || null,
        usuario_coordinador: usuarioCoordinador,
      }),
    });
  }
};

