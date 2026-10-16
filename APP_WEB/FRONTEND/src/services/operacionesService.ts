import { apiRequest } from './api';

export interface EventoParada {
  id_evento: string;
  codigo_evento: string;
  placa: string;
  conductor_nombre: string;
  fecha_hora: string;
  duracion_minutos: number;
  ubicacion: string;
  lat: number;
  lng: number;
  motivo: string;
  justificacion_conductor: string | null;
  estado_validacion: string;
}

export interface OrdenTrabajo {
  id_orden: string;
  numero_ot: string;
  placa: string;
  fecha_creacion: string;
  fecha_cierre: string | null;
  tipo_mantenimiento: string;
  sistema_afectado: string;
  descripcion_falla: string;
  prioridad: string;
  estado: string;
  tecnico_asignado: string;
  taller_asignado: string;
  diagnostico_real: string;
  calificacion_predictiva: string;
  costo_repuestos_pen: number;
  costo_mano_obra_pen: number;
  horas_inactividad: number;
}

export const operacionesService = {
  async getParadas(params?: { desde?: string; hasta?: string; estado?: string }): Promise<EventoParada[]> {
    const query = new URLSearchParams();
    if (params?.desde) query.append('desde', params.desde);
    if (params?.hasta) query.append('hasta', params.hasta);
    if (params?.estado) query.append('estado', params.estado);
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return apiRequest<EventoParada[]>(`/operaciones/paradas${queryString}`);
  },

  async validarParada(idEvento: string, estadoValidacion: 'Justificada' | 'Injustificada'): Promise<EventoParada> {
    return apiRequest<EventoParada>(`/operaciones/paradas/${idEvento}/validar`, {
      method: 'POST',
      body: JSON.stringify({ estado_validacion: estadoValidacion }),
    });
  },

  async dictaminarParada(
    idEvento: string,
    payload: {
      es_justificada: boolean;
      dictamen: 'JUSTIFICADA' | 'INJUSTIFICADA' | 'OBSERVADA';
      observaciones: string;
      usuario_supervisor?: string;
      nuevo_estado?: string;
      justificacion_dictamen?: string;
    }
  ): Promise<{ exito: boolean; mensaje: string }> {
    const estado = payload.nuevo_estado || (payload.es_justificada ? 'Justificada' : 'Injustificada');
    const just = payload.justificacion_dictamen || payload.observaciones;
    return apiRequest<{ exito: boolean; mensaje: string }>(`/operaciones/paradas/${idEvento}/dictaminar`, {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        nuevo_estado: estado,
        justificacion_dictamen: just,
      }),
    });
  },

  async getOrdenes(params?: { desde?: string; hasta?: string; estado?: string; tipo?: string }): Promise<OrdenTrabajo[]> {
    const query = new URLSearchParams();
    if (params?.desde) query.append('desde', params.desde);
    if (params?.hasta) query.append('hasta', params.hasta);
    if (params?.estado) query.append('estado', params.estado);
    if (params?.tipo) query.append('tipo', params.tipo);
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return apiRequest<OrdenTrabajo[]>(`/operaciones/ordenes${queryString}`);
  },

  async getOrden(idOrNum: string): Promise<OrdenTrabajo> {
    return apiRequest<OrdenTrabajo>(`/operaciones/ordenes/${idOrNum}`);
  },

  async updateOrden(idOrNum: string, data: Partial<OrdenTrabajo>): Promise<OrdenTrabajo> {
    return apiRequest<OrdenTrabajo>(`/operaciones/ordenes/${idOrNum}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async cerrarOrden(
    idOrNum: string,
    payload: {
      diagnostico_final?: string;
      diagnostico_real?: string;
      calificacion_predictiva?: string;
      horas_inactividad?: number;
      costo_repuestos?: number;
      costo_repuestos_pen?: number;
      costo_mano_obra?: number;
      costo_mano_obra_pen?: number;
      supervisor_nombre?: string;
      usuario?: string;
    }
  ): Promise<{ exito: boolean; mensaje: string; costo_total?: number }> {
    const diag = payload.diagnostico_real || payload.diagnostico_final || 'Intervención completada';
    const cmo = payload.costo_mano_obra_pen ?? payload.costo_mano_obra ?? 0;
    const crep = payload.costo_repuestos_pen ?? payload.costo_repuestos ?? 0;
    const calif = payload.calificacion_predictiva === 'FALSO_POSITIVO' ? 'Falso positivo' :
                  payload.calificacion_predictiva === 'VERDADERO_POSITIVO' ? 'Verdadero positivo' :
                  (payload.calificacion_predictiva || 'Verdadero positivo');
    return apiRequest<{ exito: boolean; mensaje: string; costo_total?: number }>(`/operaciones/ordenes/${idOrNum}/cerrar`, {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        diagnostico_real: diag,
        calificacion_predictiva: calif,
        costo_mano_obra_pen: cmo,
        costo_repuestos_pen: crep,
        horas_inactividad: payload.horas_inactividad ?? 0,
        usuario: payload.usuario || payload.supervisor_nombre || 'Jefe de Taller',
      }),
    });
  },

  async generarOrdenDesdeAlerta(
    idAlerta: string,
    payload: {
      tipo_mantenimiento?: string;
      prioridad?: string;
      supervisor_nombre?: string;
    }
  ): Promise<{ exito: boolean; numero_ot: string; mensaje: string }> {
    return apiRequest<{ exito: boolean; numero_ot: string; mensaje: string }>(`/operaciones/ordenes/generar-desde-alerta`, {
      method: 'POST',
      body: JSON.stringify({ id_alerta: idAlerta, ...payload }),
    });
  }
};
