import React, { useState, useEffect } from 'react';
import TopHeader from '../components/TopHeader';
import { Calendar, Bus, Clock, RefreshCw, Wrench, Fuel, Download, FileText, ChevronDown, Check, X } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { analiticaService, type KpiResumen } from '../services/analiticaService';
import { flotaService } from '../services/flotaService';

// Fallback deltas for UI presentation
const kpiData = {
  all: {
    downtime: { value: '4,9', unit: '%', delta: '-4,9 pp', base: '9,8 %', positive: true },
    mtbf: { value: '412', unit: 'h', delta: '+44 %', base: '286 h', positive: true },
    mttr: { value: '6,8', unit: 'h', delta: '-39 %', base: '11,2 h', positive: true },
    costo: { value: '0,3412', unit: 'S/ / km', delta: '-20 %', base: 'S/ 0,4285', positive: true },
  },
};

const DATE_RANGES = [
  { label: '01/04/2026 – 28/09/2026 (Semestre Completo)', key: 'full', desde: '2026-04-01', hasta: '2026-09-28' },
  { label: '01/07/2026 – 28/09/2026 (Post-Implementación O₂)', key: 'post', desde: '2026-07-01', hasta: '2026-09-28' },
  { label: '01/04/2026 – 30/06/2026 (Línea Base O₁)', key: 'pre', desde: '2026-04-01', hasta: '2026-06-30' },
  { label: 'Último mes (Ago – Set 2026)', key: 'month', desde: '2026-08-28', hasta: '2026-09-28' },
];
type PeriodMode = 'Mensual' | 'Pre vs. post (O₁ / O₂)';
const PERIOD_MODES: PeriodMode[] = ['Mensual', 'Pre vs. post (O₁ / O₂)'];

// Monthly data for bar chart (Abr-Set)
const monthlyDowntime: Record<string, number[]> = {
  full: [80, 75, 65, 55, 45, 40],
  post: [0, 0, 0, 55, 45, 40],
  pre: [80, 75, 65, 0, 0, 0],
  month: [0, 0, 0, 0, 0, 40],
};

export default function IndicadoresKPIs() {
  const [kpis, setKpis] = useState<KpiResumen | null>(null);
  const [kpiExported, setKpiExported] = useState(false);
  const [loading, setLoading] = useState(false);
  const [unitsList, setUnitsList] = useState<string[]>(['Todas las unidades']);
  const navigate = useNavigate();
  const { workspaceId } = useParams();

  // Filter states
  const [selectedUnit, setSelectedUnit] = useState('Todas las unidades');
  const [selectedDate, setSelectedDate] = useState(DATE_RANGES[0]);
  const [periodMode, setPeriodMode] = useState<PeriodMode>('Pre vs. post (O₁ / O₂)');

  // Dropdown open states
  const [dateOpen, setDateOpen] = useState(false);
  const [unitOpen, setUnitOpen] = useState(false);

  // Current KPI data based on selection
  const currentKpi = kpiData['all'];
  const chartBars = monthlyDowntime[selectedDate.key] || monthlyDowntime['full'];

  useEffect(() => {
    flotaService.getUnidades().then(unidades => {
      if (unidades && unidades.length > 0) {
        setUnitsList(['Todas las unidades', ...unidades.map(u => u.placa)]);
      }
    }).catch(() => {});
  }, []);

  const fetchKpis = (desde?: string, hasta?: string) => {
    setLoading(true);
    analiticaService.getKpis(desde, hasta)
      .then(data => {
        if (data) setKpis(data);
      })
      .catch((err) => console.error("Error al obtener KPIs:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchKpis(selectedDate.desde, selectedDate.hasta);

    // Close dropdowns on click outside
    const handleClick = () => {
      setDateOpen(false);
      setUnitOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [selectedDate]);

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <div className="relative">
        <TopHeader breadcrumb="Análisis › Downtime, MTBF, MTTR, costo por km" title="Indicadores de desempeño" />
      </div>

      <div className="flex-1 overflow-auto p-4 lg:p-6 flex flex-col gap-4 lg:gap-6 min-w-0">
        
        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">

            {/* Date Range Dropdown */}
            <div className="relative" onMouseDown={e => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => { setDateOpen(o => !o); setUnitOpen(false); }}
                className="flex items-center border border-gray-300 rounded-lg bg-white px-3 sm:px-4 py-2 cursor-pointer shadow-sm hover:bg-gray-50 transition-colors gap-2"
              >
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-xs sm:text-[13px] font-semibold text-gray-800">{selectedDate.label}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${dateOpen ? 'rotate-180' : ''}`} />
              </button>
              {dateOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-1 animate-fadeIn">
                  {DATE_RANGES.map(d => (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => { setSelectedDate(d); setDateOpen(false); }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-[13px] hover:bg-gray-50 transition-colors cursor-pointer ${selectedDate.key === d.key ? 'text-blue-700 font-bold' : 'text-gray-700 font-medium'}`}
                    >
                      {d.label}
                      {selectedDate.key === d.key && <Check className="w-3.5 h-3.5 text-blue-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Unit Selector Dropdown */}
            <div className="relative" onMouseDown={e => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => { setUnitOpen(o => !o); setDateOpen(false); }}
                className="flex items-center border border-gray-300 rounded-lg bg-white px-3 sm:px-4 py-2 cursor-pointer shadow-sm hover:bg-gray-50 transition-colors gap-2"
              >
                <Bus className="w-4 h-4 text-gray-500" />
                <span className="text-xs sm:text-[13px] font-semibold text-gray-800">{selectedUnit}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${unitOpen ? 'rotate-180' : ''}`} />
              </button>
              {unitOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-1 animate-fadeIn">
                  {unitsList.map(u => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => { setSelectedUnit(u); setUnitOpen(false); }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-[13px] hover:bg-gray-50 transition-colors cursor-pointer ${selectedUnit === u ? 'text-blue-700 font-bold' : 'text-gray-700 font-medium'}`}
                    >
                      {u}
                      {selectedUnit === u && <Check className="w-3.5 h-3.5 text-blue-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Period Mode toggle */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden shadow-sm text-xs sm:text-[13px]">
              {PERIOD_MODES.map(mode => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPeriodMode(mode)}
                  className={`px-3 sm:px-4 py-2 font-semibold transition-colors cursor-pointer ${periodMode === mode ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'} ${mode !== PERIOD_MODES[0] ? 'border-l border-gray-300' : ''}`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Active filter pills */}
            {selectedUnit !== 'Todas las unidades' && (
              <span className="flex items-center gap-1 bg-blue-100 text-blue-700 text-[11px] font-bold px-2.5 py-1 rounded-full border border-blue-200">
                {selectedUnit}
                <button type="button" onClick={() => setSelectedUnit('Todas las unidades')} className="ml-0.5 hover:text-blue-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <div className="text-xs sm:text-[13px] text-gray-500 font-medium">
              Implementación del sistema: 01/07/2026
            </div>
          </div>
        </div>

        {/* Active filter summary */}
        {(selectedUnit !== 'Todas las unidades' || selectedDate.key !== 'full' || periodMode !== 'Pre vs. post (O₁ / O₂)') && (
          <div className="flex items-center gap-2 text-[12px] text-gray-500 -mt-2">
            <span className="font-medium">Filtros activos:</span>
            <span className="bg-gray-100 px-2 py-0.5 rounded font-mono">{selectedDate.label}</span>
            <span className="bg-gray-100 px-2 py-0.5 rounded font-mono">{selectedUnit}</span>
            <span className="bg-gray-100 px-2 py-0.5 rounded font-mono">{periodMode}</span>
          </div>
        )}

        {/* Status banner for PostgreSQL Stored Procedure */}
        <div className="flex items-center justify-between bg-blue-50/70 border border-blue-100 rounded-lg px-3.5 py-1.5 text-xs text-blue-900">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold">Cálculo en vivo mediante Procedimiento Almacenado:</span>
            <code className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-[11px] font-mono">sp_calcular_kpis_mantenimiento()</code>
          </div>
          <span className="text-[11px] text-blue-600 font-medium">
            {loading ? 'Recalculando métricas...' : `Periodo: ${selectedDate.label}`}
          </span>
        </div>

        {/* 4 KPI Cards - reactivos a filtros y base de datos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-4">
          
          {/* Card 1: Downtime */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 flex flex-col">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase">Inactividad (Downtime)</h3>
              <Clock className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-3xl sm:text-4xl font-black text-gray-900 leading-none">
                {kpis?.disponibilidad_flota_pct !== undefined ? (100 - kpis.disponibilidad_flota_pct).toFixed(1).replace('.', ',') : currentKpi.downtime.value}
              </span>
              <span className="text-lg sm:text-xl font-bold text-gray-400 mb-0.5">{currentKpi.downtime.unit}</span>
            </div>
            <div className="flex items-center text-[12px] font-semibold mb-3 sm:mb-4">
              <span className={`mr-1 ${currentKpi.downtime.positive ? 'text-[#16a34a]' : 'text-red-600'}`}>▼ {currentKpi.downtime.delta}</span>
              <span className="text-gray-400">vs. base O₁: {currentKpi.downtime.base}</span>
            </div>
            <div className="mt-auto border-t border-gray-100 pt-3">
              <p className="text-[11px] text-gray-400 leading-tight">Σ horas fuera servicio / Σ programadas</p>
            </div>
          </div>

          {/* Card 2: MTBF */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 flex flex-col">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase">MTBF</h3>
              <RefreshCw className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-3xl sm:text-4xl font-black text-gray-900 leading-none">
                {kpis?.mtbf_horas ? Math.round(kpis.mtbf_horas).toString() : currentKpi.mtbf.value}
              </span>
              <span className="text-lg sm:text-xl font-bold text-gray-400 mb-0.5">{currentKpi.mtbf.unit}</span>
            </div>
            <div className="flex items-center text-[12px] font-semibold mb-3 sm:mb-4">
              <span className={`mr-1 ${currentKpi.mtbf.positive ? 'text-[#16a34a]' : 'text-red-600'}`}>▲ {currentKpi.mtbf.delta}</span>
              <span className="text-gray-400">vs. base O₁: {currentKpi.mtbf.base}</span>
            </div>
            <div className="mt-auto border-t border-gray-100 pt-3">
              <p className="text-[11px] text-gray-400 leading-tight">Horas de operación / número de fallas</p>
            </div>
          </div>

          {/* Card 3: MTTR */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 flex flex-col">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase">MTTR</h3>
              <Wrench className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-3xl sm:text-4xl font-black text-gray-900 leading-none">
                {kpis?.mttr_horas ? kpis.mttr_horas.toFixed(1).replace('.', ',') : currentKpi.mttr.value}
              </span>
              <span className="text-lg sm:text-xl font-bold text-gray-400 mb-0.5">{currentKpi.mttr.unit}</span>
            </div>
            <div className="flex items-center text-[12px] font-semibold mb-3 sm:mb-4">
              <span className={`mr-1 ${currentKpi.mttr.positive ? 'text-[#16a34a]' : 'text-red-600'}`}>▼ {currentKpi.mttr.delta}</span>
              <span className="text-gray-400">vs. base O₁: {currentKpi.mttr.base}</span>
            </div>
            <div className="mt-auto border-t border-gray-100 pt-3">
              <p className="text-[11px] text-gray-400 leading-tight">Horas reparación / núm. intervenciones</p>
            </div>
          </div>

          {/* Card 4: Costo km */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 flex flex-col">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase">Costo por kilómetro</h3>
              <Fuel className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-2xl sm:text-4xl font-black text-gray-900 leading-none">
                {kpis?.costo_km_pen ? kpis.costo_km_pen.toFixed(4).replace('.', ',') : currentKpi.costo.value}
              </span>
              <span className="text-xs sm:text-[16px] font-bold text-gray-400 mb-0.5">{currentKpi.costo.unit}</span>
            </div>
            <div className="flex items-center text-[12px] font-semibold mb-3 sm:mb-4">
              <span className={`mr-1 ${currentKpi.costo.positive ? 'text-[#16a34a]' : 'text-red-600'}`}>▼ {currentKpi.costo.delta}</span>
              <span className="text-gray-400">vs. base O₁: {currentKpi.costo.base}</span>
            </div>
            <div className="mt-auto border-t border-gray-100 pt-3">
              <p className="text-[11px] text-gray-400 leading-tight">Costo total mant. / km recorridos</p>
            </div>
          </div>

        </div>

        {/* Charts Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
          
          {/* Chart 1: Porcentaje de inactividad por mes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-[15px] font-bold text-gray-900">Porcentaje de inactividad por mes</h3>
                {selectedUnit !== 'Todas las unidades' && (
                  <p className="text-[11px] text-gray-400 mt-0.5">Unidad: <span className="font-bold text-gray-600">{selectedUnit}</span></p>
                )}
              </div>
              <span className="text-[12px] font-bold text-gray-400">%</span>
            </div>
            <div className="flex-1 relative flex items-end justify-between px-4 pb-6 pt-10">
              
              {/* Bars - reactivas a filtro de fecha */}
              {chartBars.map((h, i) => (
                <div
                  key={i}
                  className={`w-6 rounded-t-sm transition-all duration-500 ${h > 0 ? (periodMode === 'Pre vs. post (O₁ / O₂)' && i >= 3 ? 'bg-[#22c55e]' : 'bg-[#1d4ed8]') : 'bg-gray-100'}`}
                  style={{ height: h > 0 ? `${h}%` : '4%' }}
                  title={h > 0 ? `${(h / 10).toFixed(1)}%` : 'Sin datos'}
                ></div>
              ))}

              {/* Dotted Line for Implementation */}
              {(periodMode === 'Pre vs. post (O₁ / O₂)') && (
                <>
                  <div className="absolute top-0 bottom-6 left-[48%] border-l-2 border-dashed border-gray-900"></div>
                  <div className="absolute top-2 left-[50%] text-[11px] font-bold text-gray-900">Inicio del sistema</div>
                </>
              )}

              {/* X Axis Labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4">
                {['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set'].map(m => (
                  <span key={m} className="text-[12px] text-gray-400 w-6 text-center">{m}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Chart 2: MTBF y MTTR por mes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-[15px] font-bold text-gray-900">MTBF y MTTR por mes</h3>
                {selectedUnit !== 'Todas las unidades' && (
                  <p className="text-[11px] text-gray-400 mt-0.5">Unidad: <span className="font-bold text-gray-600">{selectedUnit}</span></p>
                )}
              </div>
              <div className="flex items-center gap-4 text-[11px] font-bold text-gray-500">
                <div className="flex items-center"><span className="w-2.5 h-2.5 bg-[#1d4ed8] rounded-sm mr-1.5"></span>MTBF (h)</div>
                <div className="flex items-center"><span className="w-2.5 h-2.5 bg-[#eab308] rounded-sm mr-1.5"></span>MTTR (h ×10)</div>
              </div>
            </div>
            <div className="flex-1 relative flex items-end justify-between px-4 pb-6 pt-10">
              
              {/* Grouped Bars */}
              {[
                [50, 25], [55, 25], [60, 22], [70, 18], [80, 15], [85, 12]
              ].map(([mtbf, mttr], i) => (
                <div key={i} className="flex gap-1 items-end h-full w-10">
                  <div className="w-4 bg-[#1d4ed8] rounded-t-sm transition-all duration-500" style={{ height: `${mtbf}%` }}></div>
                  <div className="w-4 bg-[#eab308] rounded-t-sm transition-all duration-500" style={{ height: `${mttr}%` }}></div>
                </div>
              ))}

              {/* X Axis Labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4">
                {['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set'].map(m => (
                  <span key={m} className="text-[12px] text-gray-400 w-10 text-center">{m}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Chart 3: Costo de mantenimiento por km */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-[15px] font-bold text-gray-900">Costo de mantenimiento por km</h3>
                {selectedUnit !== 'Todas las unidades' && (
                  <p className="text-[11px] text-gray-400 mt-0.5">Unidad: <span className="font-bold text-gray-600">{selectedUnit}</span></p>
                )}
              </div>
              <span className="text-[12px] font-bold text-gray-400">S/ por km</span>
            </div>
            <div className="flex-1 relative pb-6">
              {/* Simulated Line Chart */}
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="blueGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#eff6ff" stopOpacity="1" />
                    <stop offset="100%" stopColor="#eff6ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,20 L20,23 L40,30 L60,55 L80,75 L100,82 L100,100 L0,100 Z" fill="url(#blueGradient)" />
                <path d="M0,20 L20,23 L40,30 L60,55 L80,75 L100,82" fill="none" stroke="#1d4ed8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>

              {/* X Axis Labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between">
                {['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set'].map(m => (
                  <span key={m} className="text-[12px] text-gray-400">{m}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Chart 4 / Stats: Sostenibilidad */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
            <h3 className="text-[15px] font-bold text-gray-900 mb-6">Sostenibilidad — consumo y emisiones</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-auto">
              <div className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-gray-50/50">
                <div className="flex items-center text-gray-500 mb-2">
                  <Fuel className="w-3.5 h-3.5 mr-1.5" />
                  <span className="text-[12px] font-semibold">Consumo promedio</span>
                </div>
                <div className="text-[18px] sm:text-[22px] font-black text-gray-900 leading-tight mb-1">
                  31,8 L/100 km
                </div>
                <div className="text-[11px] text-gray-400 font-medium">O₁: 34,2 L/100 km</div>
              </div>

              <div className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-gray-50/50">
                <div className="flex items-center text-gray-500 mb-2">
                  <Fuel className="w-3.5 h-3.5 mr-1.5" />
                  <span className="text-[12px] font-semibold">Diésel estimado</span>
                </div>
                <div className="text-[18px] sm:text-[22px] font-black text-gray-900 leading-tight mb-1">
                  18 420 gal
                </div>
                <div className="text-[11px] text-gray-400 font-medium">Periodo O₂</div>
              </div>

              <div className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-gray-50/50">
                <div className="flex items-center text-gray-500 mb-2">
                  <svg className="w-3.5 h-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  <span className="text-[12px] font-semibold">CO₂ evitado</span>
                </div>
                <div className="text-[18px] sm:text-[22px] font-black text-gray-900 leading-tight mb-1">
                  9 870 kg
                </div>
                <div className="text-[11px] text-gray-400 font-medium">Factor 10,21 kg CO₂/gal</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
              <button 
                type="button"
                onClick={() => {
                  const csvContent = `data:text/csv;charset=utf-8,Indicador,Valor_O2,Valor_O1,Variacion\nDowntime,${currentKpi.downtime.value}%,${currentKpi.downtime.base},${currentKpi.downtime.delta}\nMTBF,${currentKpi.mtbf.value}h,${currentKpi.mtbf.base},${currentKpi.mtbf.delta}\nMTTR,${currentKpi.mttr.value}h,${currentKpi.mttr.base},${currentKpi.mttr.delta}\nCosto_por_km,S/${currentKpi.costo.value},${currentKpi.costo.base},${currentKpi.costo.delta}`;
                  const link = document.createElement('a');
                  link.setAttribute('href', encodeURI(csvContent));
                  link.setAttribute('download', `kpis_${selectedUnit.replace(/ /g,'_')}_${selectedDate.key}_${new Date().toISOString().split('T')[0]}.csv`);
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  setKpiExported(true);
                  setTimeout(() => setKpiExported(false), 2500);
                }}
                className={`flex items-center justify-center text-xs sm:text-[13px] font-bold rounded-lg px-4 py-2 shadow-sm w-full sm:w-auto transition-colors cursor-pointer ${kpiExported ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'}`}
              >
                <Download className="w-4 h-4 mr-2" /> {kpiExported ? '✓ KPIs exportados' : 'Exportar KPIs (CSV)'}
              </button>
              <button 
                type="button"
                onClick={() => navigate(`/${workspaceId || 'sigflo'}/configuracion/auditoria`)}
                className="flex items-center justify-center text-xs sm:text-[13px] font-bold text-gray-700 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 shadow-sm w-full sm:w-auto cursor-pointer transition-colors"
              >
                <FileText className="w-4 h-4 mr-2" /> Reporte comparativo
              </button>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
}
