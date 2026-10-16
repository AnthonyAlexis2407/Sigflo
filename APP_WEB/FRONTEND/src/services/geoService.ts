import { apiRequest } from './api';

export interface ParadaAutorizada {
  id_parada: string;
  id_ruta: string;
  nombre_parada: string;
  lat: number;
  lng: number;
  radio_tolerancia_metros: number;
  tiempo_maximo_minutos: number;
  tipo_parada: string;
}

export interface RutaInterprovincial {
  id_ruta: string;
  nombre_ruta: string;
  codigo_ruta: string;
  origen: string;
  destino: string;
  distancia_km: number;
  tiempo_estimado_horas: number;
  ancho_corredor_metros: number;
  geojson_trazado: string;
  estado: string;
  paradas: ParadaAutorizada[];
}

export const geoService = {
  async getRutas(): Promise<RutaInterprovincial[]> {
    return apiRequest<RutaInterprovincial[]>('/geo/rutas');
  },

  async getParadas(): Promise<ParadaAutorizada[]> {
    return apiRequest<ParadaAutorizada[]>('/geo/paradas');
  },

  async actualizarRuta(id: string, data: Partial<RutaInterprovincial>): Promise<any> {
    return apiRequest(`/geo/rutas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async crearRuta(data: Partial<RutaInterprovincial>): Promise<RutaInterprovincial> {
    return apiRequest<RutaInterprovincial>('/geo/rutas', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async eliminarRuta(id_ruta: string): Promise<any> {
    return apiRequest(`/geo/rutas/${id_ruta}`, {
      method: 'DELETE',
    });
  },

  async crearParada(data: Partial<ParadaAutorizada>): Promise<ParadaAutorizada> {
    return apiRequest<ParadaAutorizada>('/geo/paradas', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async eliminarParada(id_parada: string): Promise<any> {
    return apiRequest(`/geo/paradas/${id_parada}`, {
      method: 'DELETE',
    });
  }
};

