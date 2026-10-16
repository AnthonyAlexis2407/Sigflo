import { apiRequest } from './api';

export interface ModeloPredictivo {
  id_modelo: string;
  version: string;
  algoritmo: string;
  recall: number;
  precision_score: number;
  f1_score: number;
  auc_roc: number;
  estado: string;
  fecha_entrenamiento: string;
  matriz_confusion?: string;
  hiperparametros?: string;
}

export interface AlertaPredictiva {
  id_alerta: string;
  codigo_alerta: string;
  placa: string;
  subsistema: string;
  severidad: string;
  probabilidad_falla: number;
  rul_horas: number;
  descripcion: string;
  diagnostico_explicativo: string;
  top_variables_shap: string;
  lat: number;
  lng: number;
  ubicacion_texto: string;
  estado: string;
  fecha_deteccion: string;
}

export interface TallerMecanico {
  id_taller: string;
  nombre: string;
  ubicacion_km: string;
  especialidad: string;
  capacidad_bahias: string;
  distancia_km: number;
  tiempo_llegada_min: number;
  lat: number;
  lng: number;
  activo: boolean;
}

export interface AuxilioMecanico {
  id_auxilio: string;
  codigo_sax: string;
  placa: string;
  incidente: string;
  ubicacion_texto: string;
  probabilidad_falla: number;
  rul_horas: number;
  id_taller_asignado: string | null;
  nombre_taller_asignado: string;
  estado: string;
  fecha_solicitud: string;
}

export interface LogAuditoria {
  id_log: string;
  fecha: string;
  usuario_nombre: string;
  usuario_rol: string;
  recurso: string;
  accion: string;
  modulo: string;
  detalle: string;
  fecha_hora?: string;
  rol?: string;
  ip_origen?: string;
  hash_integridad?: string;
  verificado?: boolean;
}

export interface KpiResumen {
  mtbf_horas: number;
  mttr_horas: number;
  costo_km_pen: number;
  disponibilidad_flota_pct: number;
  ahorro_predictivo_pen: number;
  consumo_especifico_gal_km: number;
  reduccion_paradas_pct: number;
}

export const analiticaService = {
  async getModelos(): Promise<ModeloPredictivo[]> {
    return apiRequest<ModeloPredictivo[]>('/analitica/modelos');
  },

  async reentrenarModelo() {
    return apiRequest('/analitica/modelos/reentrenar', { method: 'POST' });
  },

  async desplegarModelo(version: string) {
    return apiRequest(`/analitica/modelos/desplegar?version=${encodeURIComponent(version)}`, { method: 'POST' });
  },

  async getAlertas(): Promise<AlertaPredictiva[]> {
    return apiRequest<AlertaPredictiva[]>('/analitica/alertas');
  },

  async descartarAlerta(idAlerta: string) {
    return apiRequest(`/analitica/alertas/${idAlerta}/descartar`, { method: 'POST' });
  },

  async getTalleres(): Promise<TallerMecanico[]> {
    return apiRequest<TallerMecanico[]>('/analitica/talleres');
  },

  async getAuxilios(): Promise<AuxilioMecanico[]> {
    return apiRequest<AuxilioMecanico[]>('/analitica/auxilios');
  },

  async asignarAuxilio(idAuxilio: string, idTaller: string, nombreTaller: string) {
    return apiRequest(`/analitica/auxilios/${idAuxilio}/asignar`, {
      method: 'POST',
      body: JSON.stringify({ id_taller: idTaller, nombre_taller: nombreTaller }),
    });
  },

  async despacharAuxilio(payload: {
    placa: string;
    lat: number;
    lng: number;
    incidente: string;
    probabilidad_falla?: number;
    rul_horas?: number;
  }): Promise<{
    id_auxilio: string;
    codigo_sax: string;
    id_taller_asignado: string;
    nombre_taller: string;
    distancia_km: number;
    mensaje: string;
  }> {
    return apiRequest('/analitica/auxilios/despachar', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getKpis(fechaInicio?: string, fechaFin?: string): Promise<KpiResumen> {
    const query = new URLSearchParams();
    if (fechaInicio) query.append('fecha_inicio', fechaInicio);
    if (fechaFin) query.append('fecha_fin', fechaFin);
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return apiRequest<KpiResumen>(`/analitica/kpis${queryString}`);
  },

  async getAuditoria(params?: { desde?: string; hasta?: string; modulo?: string }): Promise<LogAuditoria[]> {
    const query = new URLSearchParams();
    if (params?.desde) query.append('desde', params.desde);
    if (params?.hasta) query.append('hasta', params.hasta);
    if (params?.modulo) query.append('modulo', params.modulo);
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return apiRequest<LogAuditoria[]>(`/analitica/auditoria${queryString}`);
  },

  async exportarDatos(params: { tipo: string; formato: string; desde: string; hasta: string; unidad: string; anonimizar: boolean }) {
    const res = await apiRequest('/analitica/exportar', {
      method: 'POST',
      body: JSON.stringify(params),
    });
    return res;
  }
};
