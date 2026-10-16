import { apiRequest } from './api';

export interface TelemetriaResumen {
  total_unidades: number;
  en_ruta: number;
  en_taller: number;
  alertas_criticas: number;
  disponibilidad_pct: number;
}

export const telemetriaService = {
  async getResumen(): Promise<TelemetriaResumen> {
    return apiRequest<TelemetriaResumen>('/telemetria/resumen');
  },

  async getTelemetriaUnidad(placa: string) {
    return apiRequest(`/telemetria/unidad/${placa}`);
  },

  async ingestarSensores(payload: {
    mac_address?: string;
    placa?: string;
    lat: number;
    lng: number;
    velocidad_kmh: number;
    rpm: number;
    temperatura_motor_c: number;
    presion_aceite_psi?: number;
    vibracion_rms_g?: number;
    nivel_combustible_pct?: number;
    offline_sync?: boolean;
  }) {
    return apiRequest('/telemetria/ingesta', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getHistorial(placa: string, params?: { desde?: string; hasta?: string; limite?: number }) {
    const query = new URLSearchParams();
    if (params?.desde) query.append('desde', params.desde);
    if (params?.hasta) query.append('hasta', params.hasta);
    if (params?.limite) query.append('limite', params.limite.toString());
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return apiRequest<any[]>(`/telemetria/historial/${placa}${queryString}`);
  },

  createWebSocket(onMessage: (data: any) => void): WebSocket {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    // Try current host through proxy /ws, or directly localhost:8000
    const wsUrl = `${protocol}//${host}/ws`;
    
    let ws: WebSocket;
    try {
      ws = new WebSocket(wsUrl);
    } catch {
      ws = new WebSocket('ws://localhost:8000/api/v1/telemetria/ws');
    }

    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        onMessage(parsed);
      } catch (err) {
        console.error('Error parsing WS message:', err);
      }
    };

    return ws;
  }
};
