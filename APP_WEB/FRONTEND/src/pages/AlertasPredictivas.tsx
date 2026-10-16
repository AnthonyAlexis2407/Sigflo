import React, { useState, useEffect, useMemo } from 'react';
import TopHeader from '../components/TopHeader';
import { Wrench, ClipboardList, CheckCircle, ArrowLeft, AlertTriangle, ShieldAlert, Trash2, Loader2, Info } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useNavigate, useParams } from 'react-router-dom';
import { analiticaService, type AlertaPredictiva } from '../services/analiticaService';
import { telemetriaService } from '../services/telemetriaService';

interface ShapItem {
  nombre: string;
  valor: string | number;
  unidad?: string;
  medicion?: string;
}

export default function AlertasPredictivas() {
  const navigate = useNavigate();
  const { workspaceId } = useParams();
  const [alertasList, setAlertasList] = useState<AlertaPredictiva[]>([]);
  const [selectedAlertId, setSelectedAlertId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [ticketCreated, setTicketCreated] = useState(false);
  const [ticketMsg, setTicketMsg] = useState('');
  const [despachando, setDespachando] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');
  const [modeloProd, setModeloProd] = useState<{ version: string; algoritmo: string; umbral?: number } | null>(null);
  useEffect(() => {
    analiticaService.getModelos().then(ms => {
      const m = (ms || []).find((x: any) => x.estado === 'Producción');
      if (m) {
        let umbral: number | undefined;
        try { umbral = JSON.parse(m.hiperparametros || '{}').umbral; } catch { umbral = undefined; }
        setModeloProd({ version: m.version, algoritmo: m.algoritmo, umbral });
      }
    }).catch(() => setModeloProd(null));
  }, []);
  const umbralTxt = modeloProd?.umbral !== undefined ? modeloProd.umbral.toFixed(2).replace('.', ',') : '—';
  const mitadTxt = modeloProd?.umbral !== undefined ? (modeloProd.umbral / 2).toFixed(3).replace('.', ',') : '—';

  const cargarAlertas = () => {
    setLoading(true);
    analiticaService.getAlertas().then(alertas => {
      if (alertas && alertas.length > 0) {
        setAlertasList(alertas);
        setSelectedAlertId(prev => prev || alertas[0].id_alerta);
      }
    }).catch(err => {
      console.error("Error al cargar alertas:", err);
    }).finally(() => {
      setLoading(false);
    });
  };

  useEffect(() => {
    cargarAlertas();
  }, []);

  const selectedAlert = useMemo(() => {
    return alertasList.find(a => a.id_alerta === selectedAlertId) || alertasList[0] || null;
  }, [alertasList, selectedAlertId]);

  // Parse SHAP variables
  const shapVariables: ShapItem[] = useMemo(() => {
    if (!selectedAlert) return [];
    try {
      if (Array.isArray(selectedAlert.top_variables_shap)) {
        return selectedAlert.top_variables_shap as unknown as ShapItem[];
      }
      if (typeof selectedAlert.top_variables_shap === 'string' && selectedAlert.top_variables_shap.trim().startsWith('[')) {
        return JSON.parse(selectedAlert.top_variables_shap);
      }
    } catch {
      // fallback
    }
    return [];
  }, [selectedAlert]);

  // Serie real de telemetría de la unidad en los 80 minutos previos a la detección
  const [chartData, setChartData] = useState<{ time: string; temp: number; vib: number }[]>([]);
  useEffect(() => {
    if (!selectedAlert) { setChartData([]); return; }
    const fin = new Date(selectedAlert.fecha_deteccion);
    const inicio = new Date(fin.getTime() - 80 * 60 * 1000);
    telemetriaService.getHistorial(selectedAlert.placa, { desde: inicio.toISOString(), hasta: fin.toISOString(), limite: 500 })
      .then(rows => setChartData((rows || []).map((r: any) => ({
        time: new Date(r.fecha_hora).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
        temp: Number(r.temperatura_motor_c), vib: Number(r.vibracion_rms_g),
      }))))
      .catch(() => setChartData([]));
  }, [selectedAlert]);

  const handleDespacharAuxilio = async () => {
    if (!selectedAlert) return;
    setDespachando(true);
    try {
      const res = await analiticaService.despacharAuxilio({
        placa: selectedAlert.placa,
        lat: selectedAlert.lat || -11.85,
        lng: selectedAlert.lng || -76.45,
        incidente: selectedAlert.subsistema || 'Degradación crítica en rodamientos',
        probabilidad_falla: selectedAlert.probabilidad_falla,
        rul_horas: selectedAlert.rul_horas
      });
      setTicketCreated(true);
      setTicketMsg(res.mensaje || `Auxilio despachado: ${res.nombre_taller} (${res.distancia_km.toFixed(1)} km)`);
    } catch (err: any) {
      alert(err?.message || "Error al despachar auxilio mecánico.");
    } finally {
      setDespachando(false);
    }
  };

  const handleDescartarAlerta = async () => {
    if (!selectedAlert) return;
    if (!confirm(`¿Está seguro de descartar la alerta ${selectedAlert.codigo_alerta}?`)) return;
    setDiscarding(true);
    try {
      await analiticaService.descartarAlerta(selectedAlert.id_alerta);
      setActionSuccess(`Alerta ${selectedAlert.codigo_alerta} descartada correctamente.`);
      setTimeout(() => setActionSuccess(''), 3500);
      cargarAlertas();
    } catch (err: any) {
      alert(err?.message || "Error al descartar la alerta.");
    } finally {
      setDiscarding(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader 
        breadcrumb="Operación › Alertas predictivas › Detalle y Explicabilidad" 
        title={`Alerta predictiva · ${selectedAlert ? selectedAlert.placa : 'PdM'}`} 
        action={
          <button
            onClick={() => navigate(`/${workspaceId || 'sigflo'}/dashboard`)}
            className="px-3.5 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Centro de Control</span>
          </button>
        }
      />

      {/* Alert Selector Toolbar (Consumed directly from bd_sigflo) */}
      <div className="bg-white border-b border-gray-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-gray-500 uppercase">Seleccionar Alerta BD:</span>
          {loading ? (
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
              <span>Consultando bd_sigflo...</span>
            </div>
          ) : (
            <select
              value={selectedAlert?.id_alerta || ''}
              onChange={(e) => setSelectedAlertId(e.target.value)}
              className="border border-gray-300 rounded-lg text-xs font-bold text-gray-800 py-1.5 px-3 bg-white focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
            >
              {alertasList.map(a => (
                <option key={a.id_alerta} value={a.id_alerta}>
                  {a.codigo_alerta} · {a.placa} ({a.severidad} - P(falla): {(a.probabilidad_falla * 100).toFixed(0)}%)
                </option>
              ))}
            </select>
          )}
        </div>

        {actionSuccess && (
          <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg">
            {actionSuccess}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4 lg:p-6 flex flex-col xl:flex-row gap-4 lg:gap-6 min-w-0">
        
        {/* Left Column */}
        <div className="flex-1 flex flex-col gap-4 lg:gap-6 min-w-0">
          
          {/* Main Alert Info */}
          {selectedAlert && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center border ${
                    selectedAlert.severidad === 'CRITICA' ? 'bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]' : 
                    selectedAlert.severidad === 'MEDIA' ? 'bg-[#fefce8] text-[#a16207] border-[#fde047]' : 
                    'bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full mr-1.5" style={{ backgroundColor: selectedAlert.severidad === 'CRITICA' ? '#ef4444' : '#eab308' }}></span> 
                    {selectedAlert.severidad === 'CRITICA' ? 'Crítico' : (selectedAlert.severidad === 'MEDIA' ? 'Advertencia' : 'Normal')}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500 font-mono font-medium">
                    {selectedAlert.codigo_alerta} · {new Date(selectedAlert.fecha_deteccion).toLocaleTimeString('es-PE')}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  {selectedAlert.subsistema} — {selectedAlert.placa}
                </h1>
                <p className="text-[13px] sm:text-[14px] text-gray-500">
                  {selectedAlert.ubicacion_texto} · Modelo: {modeloProd ? `${modeloProd.algoritmo} (${modeloProd.version})` : 'regla de umbrales'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex gap-3 sm:gap-4 shrink-0">
                <div className="bg-[#fef2f2] rounded-xl p-3 sm:p-4 flex-1 sm:w-36 text-center flex flex-col justify-center border border-[#fee2e2]">
                  <p className="text-[11px] font-bold text-[#991b1b] mb-0.5">P(FALLA)</p>
                  <p className="text-3xl sm:text-4xl font-black text-[#b91c1c] mb-0.5">
                    {Math.round(selectedAlert.probabilidad_falla * 100)} %
                  </p>
                  <p className="text-[10px] text-[#7f1d1d]">Umbral de decisión ≥ {umbralTxt}</p>
                </div>
                <div className="bg-[#fef2f2] rounded-xl p-3 sm:p-4 flex-1 sm:w-36 text-center flex flex-col justify-center border border-[#fee2e2]">
                  <p className="text-[11px] font-bold text-[#991b1b] mb-0.5">VIDA ÚTIL</p>
                  <p className="text-3xl sm:text-4xl font-black text-[#b91c1c] mb-0.5">
                    {selectedAlert.rul_horas.toFixed(1).replace('.', ',')} h
                  </p>
                  <p className="text-[10px] text-[#7f1d1d]">Estimada por el regresor RUL</p>
                </div>
              </div>
            </div>
          )}

          {/* SHAP Values (Dynamic from database) */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-6">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">Contribución de variables (SHAP local)</h3>
              <p className="text-xs text-gray-500">Rojo aumenta el riesgo · azul lo reduce</p>
            </div>
            
            <div className="space-y-4">
              {shapVariables.map((shap, idx) => {
                const valStr = String(shap.valor || '');
                const isPositive = valStr.startsWith('+') || Number(valStr) > 0;
                const numericVal = Math.abs(parseFloat(valStr.replace('+', '')) || 0);
                const barWidth = Math.min(75, Math.max(15, numericVal * 120));

                return (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-[240px_1fr] items-center gap-2 sm:gap-4 border-b border-gray-100 pb-4">
                    <div>
                      <p className="text-[13px] sm:text-[14px] font-bold text-gray-900">{shap.nombre}</p>
                      <p className="text-xs text-gray-500 font-mono mt-0.5">{shap.medicion ? `Medición: ${shap.medicion} · ` : ''}Impacto SHAP: {valStr || 'n/d'} {shap.unidad || ''}</p>
                    </div>
                    <div className="relative h-6 flex items-center">
                      <div className="absolute left-[20%] w-[1px] h-full bg-gray-300"></div>
                      <div 
                        className={`absolute h-4 rounded ${isPositive ? 'left-[20%] bg-[#dc2626] rounded-r' : 'right-[80%] bg-[#2563eb] rounded-l'}`}
                        style={{ width: `${barWidth}%` }}
                      ></div>
                      <span className={`absolute text-xs sm:text-sm font-bold text-gray-900 ${isPositive ? 'left-[calc(20%+' + (barWidth + 2) + '%)]' : 'left-[82%]'}`}>
                        {valStr}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Line Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 flex-1 min-h-[320px] flex flex-col">
            <h3 className="font-bold text-gray-900 mb-4 text-sm sm:text-base">Evolución de las variables causales · últimos 80 min</h3>
            <div className="w-full h-[240px] sm:h-[280px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} dy={10} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} domain={['auto', 'auto']} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} domain={[0, 'auto']} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <ReferenceLine yAxisId="left" y={95} stroke="#dc2626" strokeDasharray="3 3" label={{ position: 'insideTopRight', value: '95 °C umbral de regla', fill: '#dc2626', fontSize: 10 }} />
                  <Line yAxisId="left" type="monotone" dataKey="temp" stroke="#dc2626" strokeWidth={2} dot={false} name="Temperatura del motor (°C)" />
                  <Line yAxisId="right" type="monotone" dataKey="vib" stroke="#2563eb" strokeWidth={2} dot={false} name="Vibración RMS (g)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-4 justify-center mt-4">
              <div className="flex items-center"><div className="w-3.5 h-1 bg-[#dc2626] mr-1.5"></div><span className="text-[11px] sm:text-xs text-gray-600">Temperatura del motor (°C)</span></div>
              <div className="flex items-center"><div className="w-3.5 h-1 bg-[#2563eb] mr-1.5"></div><span className="text-[11px] sm:text-xs text-gray-600">Vibración RMS (g)</span></div>
            </div>
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="w-full xl:w-[400px] flex flex-col gap-4 lg:gap-6 xl:flex-shrink-0">
          
          {/* Diagnostic Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase mb-4">Diagnóstico explicativo</h3>
            <h4 className="text-base font-bold text-[#b91c1c] mb-3">{selectedAlert?.subsistema || 'Diagnóstico de subsistema'}</h4>
            <p className="text-[14px] text-gray-700 leading-relaxed mb-4">
              {selectedAlert?.diagnostico_explicativo || selectedAlert?.descripcion}
            </p>
            <div className="bg-[#f8fafc] border border-gray-200 rounded-lg p-4">
              <p className="text-[13px] text-gray-700 leading-relaxed">
                <span className="font-bold text-gray-900">Acción sugerida:</span> Proceder con auxilio técnico en ruta o emisión inmediata de orden de trabajo en base operativa.
              </p>
            </div>
          </div>

          {/* Thresholds Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase mb-4">Umbrales de severidad aplicados</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span className="text-[14px] text-gray-600">Normal</span>
                <span className="text-[13px] font-bold text-gray-900 font-mono">P &lt; {mitadTxt}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span className="text-[14px] text-gray-600">Advertencia</span>
                <span className="text-[13px] font-bold text-gray-900 font-mono">{mitadTxt} ≤ P &lt; {umbralTxt}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span className="text-[14px] text-gray-600">Crítico</span>
                <span className="text-[13px] font-bold text-gray-900 font-mono">P ≥ {umbralTxt}</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[14px] text-gray-600">Ventana evaluada</span>
                <span className="text-[13px] font-bold text-gray-900 font-mono">10 lecturas · 1 por minuto</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3 mt-2">
            {!ticketCreated ? (
              <button 
                onClick={handleDespacharAuxilio}
                disabled={despachando}
                className="w-full bg-[#b91c1c] text-white font-bold rounded-lg py-3 flex justify-center items-center hover:bg-[#991b1b] transition-colors shadow-sm cursor-pointer disabled:opacity-50"
              >
                {despachando ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    <span>Despachando auxilio (PostGIS)...</span>
                  </>
                ) : (
                  <>
                    <Wrench className="w-5 h-5 mr-2" />
                    <span>Generar solicitud de auxilio en ruta</span>
                  </>
                )}
              </button>
            ) : (
              <div className="space-y-2">
                <div className="w-full bg-green-50 text-green-700 font-bold rounded-lg p-3 flex flex-col gap-1 border border-green-200 text-xs">
                  <div className="flex items-center gap-1.5 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                    <span>{ticketMsg}</span>
                  </div>
                  <span className="text-[11px] text-gray-500 font-normal">Taller asignado mediante sp_despachar_auxilio_mecanico_cercano</span>
                </div>
                <button
                  onClick={() => navigate(`/${workspaceId || 'sigflo'}/mantenimiento/auxilio`)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Ver auxilio mecánico en curso →
                </button>
              </div>
            )}
            
            <button 
              onClick={() => navigate(`/${workspaceId || 'sigflo'}/mantenimiento/ordenes`)}
              className="w-full bg-white border border-gray-300 text-gray-800 font-bold rounded-lg py-3 flex justify-center items-center hover:bg-gray-50 transition-colors shadow-xs cursor-pointer text-xs"
            >
              <ClipboardList className="w-4 h-4 mr-2 text-gray-500" />
              <span>Gestionar orden de trabajo</span>
            </button>

            <button 
              onClick={handleDescartarAlerta}
              disabled={discarding}
              className="w-full bg-red-50 hover:bg-red-100 text-red-700 font-semibold border border-red-200 rounded-lg py-2.5 flex justify-center items-center transition-colors cursor-pointer text-xs disabled:opacity-50"
            >
              {discarding ? <Loader2 className="w-4 h-4 animate-spin mr-1.5" /> : <Trash2 className="w-4 h-4 mr-1.5" />}
              <span>Descartar alerta</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
