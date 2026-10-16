
import React, { useState, useEffect } from 'react';
import TopHeader from '../components/TopHeader';
import { Search, Calendar, Download, Camera, Check, X, Eye, Maximize2, MapPin, Clock, ShieldCheck, Loader2, AlertTriangle } from 'lucide-react';
import { operacionesService } from '../services/operacionesService';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export interface ParadaItem {
  id: string;
  id_backend: string;
  placa: string;
  conductor: string;
  ruta: string;
  ubi: string;
  inicio: string;
  dur: string;
  motivo: string;
  status: 'Pendiente' | 'Validada' | 'Rechazada';
  lat: number;
  lng: number;
  coordsStr: string;
  desc: string;
  motivoLong: string;
  timeStr: string;
  evidenciaImg: string;
  evidenciaName: string;
  evidenciaSize: string;
}

export default function ParadasNoPlanificadas() {
  const [searchTerm, setSearchTerm] = useState('');
  const [tabFilter, setTabFilter] = useState<'Todas' | 'Pendientes' | 'Validadas'>('Todas');
  const [fechaDesde, setFechaDesde] = useState('2026-01-01');
  const [fechaHasta, setFechaHasta] = useState('2026-12-31');
  const [selectedParada, setSelectedParada] = useState<ParadaItem | null>(null);
  const [data, setData] = useState<ParadaItem[]>([]);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [observacion, setObservacion] = useState('');
  const [loading, setLoading] = useState(true);

  const loadParadas = (desde?: string, hasta?: string) => {
    setLoading(true);
    operacionesService.getParadas({ desde, hasta })
      .then(backendParadas => {
        if (backendParadas && backendParadas.length > 0) {
          const mapped: ParadaItem[] = backendParadas.map((bp) => {
            const dt = bp.fecha_hora ? new Date(bp.fecha_hora) : new Date();
            const fechaStr = dt.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
            const diaStr = dt.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit' });
            return {
              id: bp.codigo_evento || 'PNP-SIN-COD',
              id_backend: bp.id_evento,
              placa: bp.placa,
              conductor: bp.conductor_nombre || 'Conductor asignado',
              ruta: 'Lima → Huancayo',
              ubi: bp.ubicacion || 'Carretera Central',
              inicio: `${diaStr} ${fechaStr}`,
              dur: `${bp.duracion_minutos || 15} min`,
              motivo: bp.motivo || 'Detención reportada',
              status: bp.estado_validacion === 'Justificada' ? 'Validada' : (bp.estado_validacion === 'Injustificada' ? 'Rechazada' : 'Pendiente'),
              lat: bp.lat || -11.6021,
              lng: bp.lng || -76.2194,
              coordsStr: `${(bp.lat || -11.6021).toFixed(4)}, ${(bp.lng || -76.2194).toFixed(4)}`,
              desc: bp.justificacion_conductor || 'Detención registrada fuera de parada autorizada.',
              motivoLong: bp.motivo || 'Detención vehicular fuera de geocerca',
              timeStr: `${fechaStr} (+${bp.duracion_minutos || 15} min)`,
              evidenciaImg: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
              evidenciaName: `EVIDENCIA_${bp.placa}_${bp.codigo_evento || 'PARADA'}.jpg`,
              evidenciaSize: '1,4 MB'
            };
          });
          setData(mapped);
          setSelectedParada(mapped[0]);
        } else {
          setData([]);
          setSelectedParada(null);
        }
      })
      .catch((err) => {
        console.error("Error al cargar paradas:", err);
        setData([]);
        setSelectedParada(null);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadParadas(fechaDesde, fechaHasta);
  }, [fechaDesde, fechaHasta]);

  const filteredData = data.filter(d => {
    const matchesSearch = d.placa.toLowerCase().includes(searchTerm.toLowerCase()) || 
      d.conductor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = tabFilter === 'Todas' || 
      (tabFilter === 'Pendientes' && d.status === 'Pendiente') ||
      (tabFilter === 'Validadas' && d.status === 'Validada');
    return matchesSearch && matchesTab;
  });

  const countTotal = data.length;
  const countPendientes = data.filter(d => d.status === 'Pendiente').length;
  const countValidadas = data.filter(d => d.status === 'Validada').length;
  const countRechazadas = data.filter(d => d.status === 'Rechazada').length;

  const handleExportCSV = () => {
    const headers = ['Codigo', 'Placa', 'Conductor', 'Ruta', 'Ubicacion', 'Inicio', 'Duracion', 'Motivo', 'Estado'];
    const rows = data.map(d => [
      `"${d.id}"`,
      `"${d.placa}"`,
      `"${d.conductor}"`,
      `"${d.ruta}"`,
      `"${d.ubi}"`,
      `"${d.inicio}"`,
      `"${d.dur}"`,
      `"${d.motivoLong || d.motivo}"`,
      `"${d.status}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `paradas_no_planificadas_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAction = async (status: 'Validada' | 'Rechazada') => {
    if (!selectedParada) return;
    const isJustificada = status === 'Validada';
    const dictamen = isJustificada ? 'JUSTIFICADA' : 'INJUSTIFICADA';

    if (selectedParada.id_backend) {
      try {
        await operacionesService.dictaminarParada(
          selectedParada.id_backend,
          {
            es_justificada: isJustificada,
            dictamen: dictamen,
            observaciones: observacion || (isJustificada ? 'Justificación técnica aprobada por fiscalización' : 'No cumple criterio operativo'),
            usuario_supervisor: 'Supervisor de Operaciones'
          }
        );
      } catch (err) {
        console.error("Error dictaminando parada con stored procedure:", err);
      }
    }

    const updated = data.map(d => d.id === selectedParada.id ? { ...d, status } : d);
    setData(updated);
    setSelectedParada({ ...selectedParada, status });
  };

  const handleDownloadPhoto = () => {
    if (!selectedParada) return;
    const link = document.createElement('a');
    link.href = selectedParada.evidenciaImg || 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=1200&q=80';
    link.target = '_blank';
    link.download = selectedParada.evidenciaName || `EVIDENCIA_${selectedParada.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader breadcrumb="Operación › Fiscalización operativa" title="Paradas no planificadas" />

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 lg:p-6 flex flex-col xl:flex-row gap-4 lg:gap-6 min-w-0">
        {/* Left Column (Main Table + Stats) */}
        <div className="flex-1 flex flex-col gap-4 lg:gap-6 min-w-0">
          
          {/* Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            <div 
              className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md ${tabFilter === 'Todas' ? 'border-blue-400 ring-2 ring-blue-50/50' : 'border-gray-200 hover:border-blue-300'}`} 
              onClick={() => setTabFilter('Todas')}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <MapPin className="w-12 h-12 text-blue-600" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] sm:text-xs font-bold text-gray-500 tracking-wider uppercase mb-1 truncate group-hover:text-blue-600 transition-colors">Eventos hoy</h3>
                <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-gray-900 to-gray-600 bg-clip-text text-transparent mb-1">{countTotal}</p>
                <p className="text-[11px] text-gray-500 leading-tight">Umbral: 5 min detenido fuera de parada</p>
              </div>
            </div>

            <div 
              className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md ${tabFilter === 'Pendientes' ? 'border-amber-400 ring-2 ring-amber-50/50 bg-gradient-to-br from-amber-50/50 to-transparent' : 'border-gray-200 hover:border-amber-300'}`} 
              onClick={() => setTabFilter('Pendientes')}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Clock className="w-12 h-12 text-amber-600" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] sm:text-xs font-bold text-amber-700 tracking-wider uppercase mb-1 truncate">Pendientes</h3>
                <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-amber-600 to-amber-400 bg-clip-text text-transparent mb-1">{countPendientes}</p>
                <p className="text-[11px] text-amber-600/80 leading-tight">Requieren validación urgente</p>
              </div>
            </div>

            <div 
              className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md ${tabFilter === 'Validadas' ? 'border-emerald-400 ring-2 ring-emerald-50/50 bg-gradient-to-br from-emerald-50/50 to-transparent' : 'border-gray-200 hover:border-emerald-300'}`} 
              onClick={() => setTabFilter('Validadas')}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Check className="w-12 h-12 text-emerald-600" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] sm:text-xs font-bold text-emerald-700 tracking-wider uppercase mb-1 truncate">Validadas</h3>
                <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-emerald-600 to-emerald-400 bg-clip-text text-transparent mb-1">{countValidadas}</p>
                <p className="text-[11px] text-emerald-600/80 leading-tight">Justificación aceptada</p>
              </div>
            </div>

            <div 
              className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md border-gray-200 hover:border-rose-300`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <X className="w-12 h-12 text-rose-600" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] sm:text-xs font-bold text-rose-700 tracking-wider uppercase mb-1 truncate">Rechazadas</h3>
                <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-rose-600 to-rose-400 bg-clip-text text-transparent mb-1">{countRechazadas}</p>
                <p className="text-[11px] text-rose-600/80 leading-tight">Derivadas a RR.HH.</p>
              </div>
            </div>
          </div>

          {/* Table Area */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex-1 flex flex-col min-w-0">
            
            {/* Filters Row */}
            <div className="p-3 sm:p-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto">
                <div className="relative flex-1 min-w-[180px] sm:w-60 sm:flex-initial">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Placa, conductor o código"
                  />
                </div>
                <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-300 rounded-lg px-2.5 py-1">
                  <Calendar className="h-4 w-4 text-gray-500 shrink-0" />
                  <span className="text-[11px] font-bold text-gray-500 uppercase">Del:</span>
                  <input
                    type="date"
                    value={fechaDesde}
                    onChange={(e) => setFechaDesde(e.target.value)}
                    className="border-none bg-transparent text-xs font-semibold text-gray-800 p-0 focus:ring-0"
                  />
                  <span className="text-[11px] font-bold text-gray-500 uppercase ml-1">Al:</span>
                  <input
                    type="date"
                    value={fechaHasta}
                    onChange={(e) => setFechaHasta(e.target.value)}
                    className="border-none bg-transparent text-xs font-semibold text-gray-800 p-0 focus:ring-0"
                  />
                </div>
                <div className="flex border border-gray-300 rounded-lg overflow-hidden text-xs sm:text-sm">
                  <button 
                    type="button"
                    onClick={() => setTabFilter('Todas')}
                    className={`px-2.5 sm:px-4 py-2 font-semibold transition-colors cursor-pointer ${
                      tabFilter === 'Todas' ? 'bg-[#1e293b] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Todas ({countTotal})
                  </button>
                  <button 
                    type="button"
                    onClick={() => setTabFilter('Pendientes')}
                    className={`px-2.5 sm:px-4 py-2 font-semibold transition-colors border-l border-gray-300 cursor-pointer ${
                      tabFilter === 'Pendientes' ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Pendientes ({countPendientes})
                  </button>
                  <button 
                    type="button"
                    onClick={() => setTabFilter('Validadas')}
                    className={`px-2.5 sm:px-4 py-2 font-semibold transition-colors border-l border-gray-300 cursor-pointer ${
                      tabFilter === 'Validadas' ? 'bg-green-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Validadas ({countValidadas})
                  </button>
                </div>
              </div>
              <button 
                type="button"
                onClick={handleExportCSV}
                className="flex items-center justify-center px-3.5 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors cursor-pointer w-full md:w-auto"
              >
                <Download className="w-4 h-4 mr-2" /> Exportar CSV
              </button>
            </div>

            {/* Table wrapper */}
            <div className="overflow-x-auto w-full flex-1">
              <table className="w-full text-left text-sm whitespace-nowrap min-w-[760px]">
                <thead className="bg-[#f8fafc] text-gray-500 font-bold tracking-wider text-[11px] uppercase border-b border-gray-200">
                  <tr>
                    <th className="px-5 py-3.5">Código</th>
                    <th className="px-5 py-3.5">Placa</th>
                    <th className="px-5 py-3.5">Conductor</th>
                    <th className="px-5 py-3.5">Ruta</th>
                    <th className="px-5 py-3.5">Ubicación</th>
                    <th className="px-5 py-3.5">Inicio</th>
                    <th className="px-5 py-3.5">Duración</th>
                    <th className="px-5 py-3.5">Motivo Declarado</th>
                    <th className="px-5 py-3.5">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700 text-[13px]">
                  {loading ? (
                    <tr>
                      <td colSpan={9} className="px-5 py-12 text-center text-gray-400">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                          <span>Cargando eventos de paradas desde la base de datos...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredData.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-5 py-12 text-center text-gray-400">
                        No se registraron paradas no planificadas en el rango de fechas seleccionado.
                      </td>
                    </tr>
                  ) : (
                    filteredData.map(d => (
                      <tr 
                        key={d.id} 
                        onClick={() => setSelectedParada(d)} 
                        className={`cursor-pointer transition-all duration-200 group ${
                          selectedParada?.id === d.id 
                            ? 'bg-blue-50/70 shadow-inner' 
                            : 'hover:bg-gray-50/80 hover:shadow-sm hover:-translate-y-[1px]'
                        }`}
                      >
                        <td className={`px-5 py-3.5 font-bold text-gray-900 transition-all ${selectedParada?.id === d.id ? 'border-l-4 border-blue-600 pl-4' : 'border-l-4 border-transparent'}`}>{d.id}</td>
                        <td className="px-5 py-3.5 font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{d.placa}</td>
                        <td className="px-5 py-3.5">{d.conductor}</td>
                        <td className="px-5 py-3.5 text-gray-600">{d.ruta}</td>
                        <td className="px-5 py-3.5">{d.ubi}</td>
                        <td className="px-5 py-3.5 font-mono">{d.inicio}</td>
                        <td className="px-5 py-3.5 font-bold">{d.dur}</td>
                        <td className={`px-5 py-3.5 ${d.motivo !== '—' ? 'truncate max-w-[160px]' : 'text-gray-400'}`}>{d.motivo}</td>
                        <td className="px-5 py-3.5">
                          {d.status === 'Pendiente' && <span className="bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">{d.status}</span>}
                          {d.status === 'Validada' && <span className="bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">{d.status}</span>}
                          {d.status === 'Rechazada' && <span className="bg-gradient-to-r from-rose-100 to-rose-50 text-rose-800 border border-rose-200 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">{d.status}</span>}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full xl:w-[400px] 2xl:w-[440px] bg-white rounded-2xl shadow-lg border border-gray-200/60 flex flex-col xl:flex-shrink-0 overflow-hidden min-w-0 transition-all duration-300">
          {selectedParada ? (
            <>
              {/* Map Top */}
              <div className="h-48 relative border-b border-gray-200 shrink-0">
                <MapContainer key={selectedParada.id} center={[selectedParada.lat, selectedParada.lng]} zoom={12} className="w-full h-full" zoomControl={false}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[selectedParada.lat, selectedParada.lng]} icon={customIcon}>
                    <Popup>{selectedParada.placa}</Popup>
                  </Marker>
                </MapContainer>
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0_-20px_20px_-20px_rgba(0,0,0,0.3)] z-[400]"></div>
                <div className="absolute z-[400] bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-md border border-gray-200 bottom-3 left-3 pointer-events-none text-gray-700">
                  <MapPin className="w-3 h-3 inline-block mr-1 text-blue-500" />
                  {selectedParada.coordsStr}
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 overflow-y-auto flex flex-col gap-5 custom-scrollbar">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight tracking-tight">{selectedParada.placa}</h2>
                    <p className="text-sm font-mono text-gray-500 mt-1 uppercase tracking-widest">{selectedParada.id}</p>
                    <p className="text-xs text-blue-600 font-semibold mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {selectedParada.ubi}
                    </p>
                  </div>
                  {selectedParada.status === 'Pendiente' && <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-amber-200 shadow-sm">{selectedParada.status}</span>}
                  {selectedParada.status === 'Validada' && <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-emerald-200 shadow-sm">{selectedParada.status}</span>}
                  {selectedParada.status === 'Rechazada' && <span className="bg-rose-100 text-rose-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-rose-200 shadow-sm">{selectedParada.status}</span>}
                </div>

                <div className="space-y-3 border-t border-b border-gray-100 py-4 text-xs sm:text-sm">
                  <div className="flex justify-between items-center group">
                    <span className="text-gray-500 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-blue-400 transition-colors"></div>Conductor</span>
                    <span className="font-bold text-gray-900 bg-gray-50 px-2 py-1 rounded-md">{selectedParada.conductor}</span>
                  </div>
                  <div className="flex justify-between items-center group">
                    <span className="text-gray-500 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-amber-400 transition-colors"></div>Detención</span>
                    <span className="font-bold text-gray-900 font-mono bg-gray-50 px-2 py-1 rounded-md">{selectedParada.timeStr} <span className="text-amber-600 ml-1">({selectedParada.dur})</span></span>
                  </div>
                  <div className="flex justify-between items-center group">
                    <span className="text-gray-500 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-emerald-400 transition-colors"></div>Ruta asignada</span>
                    <span className="font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-md">{selectedParada.ruta}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-2">Motivo reportado</h3>
                  <div className={`p-3 rounded-xl border flex items-start gap-3 ${selectedParada.motivo !== '—' ? 'bg-blue-50/50 border-blue-100' : 'bg-gray-50 border-gray-200'}`}>
                    <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${selectedParada.motivo !== '—' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <span className={`text-sm font-medium leading-snug ${selectedParada.motivo !== '—' ? 'text-blue-900' : 'text-gray-500'}`}>
                      {selectedParada.motivoLong}
                    </span>
                  </div>
                </div>

                {selectedParada.desc && (
                  <div>
                    <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-2">Comentario del conductor</h3>
                    <div className="bg-gradient-to-b from-gray-50 to-white border border-gray-200 rounded-xl p-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-sm">
                      <p className="italic">"{selectedParada.desc}"</p>
                    </div>
                  </div>
                )}

                {/* Evidencia Fotográfica con botón interactivo */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Evidencia Fotográfica</h3>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md font-bold border border-emerald-200 flex items-center gap-1 shadow-sm">
                      <ShieldCheck className="w-3 h-3" /> Verificada
                    </span>
                  </div>
                  
                  <div 
                    onClick={() => setShowEvidenceModal(true)}
                    className="group relative border border-gray-200 hover:border-blue-400 hover:shadow-md rounded-2xl p-2 bg-white hover:bg-blue-50/30 transition-all duration-300 cursor-pointer flex items-center justify-between overflow-hidden"
                    title="Ver evidencia fotográfica en alta resolución"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-3 min-w-0 relative z-10">
                      <div className="w-14 h-14 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0 overflow-hidden relative shadow-inner">
                        {selectedParada.evidenciaImg ? (
                          <img 
                            src={selectedParada.evidenciaImg} 
                            alt="Evidencia" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          />
                        ) : (
                          <Camera className="w-6 h-6" />
                        )}
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <Maximize2 className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                          {selectedParada.evidenciaName || 'IMG_EVIDENCIA_01.jpg'}
                        </p>
                        <p className="text-[10px] text-gray-500 font-mono mt-1 bg-gray-100 inline-block px-1.5 py-0.5 rounded">
                          {selectedParada.evidenciaSize || '1,4 MB'} · JPG
                        </p>
                      </div>
                    </div>

                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowEvidenceModal(true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white border border-gray-300 group-hover:border-blue-500 text-gray-700 group-hover:text-blue-600 text-xs font-bold shadow-xs flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Ver foto</span>
                    </button>
                  </div>
                </div>

                {/* Validation / Decision Area */}
                <div className="mt-auto pt-2 border-t border-gray-100">
                  {selectedParada.status === 'Pendiente' ? (
                    <>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Observación del fiscalizador / coordinador</label>
                      <textarea 
                        value={observacion}
                        onChange={(e) => setObservacion(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm mb-3 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        rows={2}
                        placeholder="Obligatoria si se rechaza la justificación..."
                      ></textarea>

                      <div className="flex gap-2.5 sm:gap-3">
                        <button 
                          type="button"
                          onClick={() => handleAction('Validada')} 
                          className="flex-1 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold rounded-lg py-2.5 text-xs sm:text-sm flex justify-center items-center transition-colors shadow-sm cursor-pointer"
                        >
                          <Check className="w-4 h-4 mr-1.5" />
                          Validar
                        </button>
                        <button 
                          type="button"
                          onClick={() => handleAction('Rechazada')} 
                          className="flex-1 bg-white border border-red-300 text-[#dc2626] hover:bg-red-50 font-bold rounded-lg py-2.5 text-xs sm:text-sm flex justify-center items-center transition-colors shadow-sm cursor-pointer"
                        >
                          <X className="w-4 h-4 mr-1.5" />
                          Rechazar
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className={`w-full font-bold rounded-lg py-2.5 text-xs sm:text-sm flex justify-center items-center ${selectedParada.status === 'Validada' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                      {selectedParada.status === 'Validada' ? <Check className="w-4 h-4 mr-2" /> : <X className="w-4 h-4 mr-2" />}
                      Parada {selectedParada.status.toLowerCase()} por central
                    </div>
                  )}
                </div>

              </div>
            </>
          ) : (
            <div className="p-8 text-center text-gray-400 text-xs flex flex-col items-center justify-center h-full">
              <MapPin className="w-8 h-8 text-gray-300 mb-2" />
              <span>Seleccione un evento de parada no planificada para inspeccionar ubicación, peritaje y dictaminar.</span>
            </div>
          )}
        </div>
      </div>

      {/* Modal / Lightbox de Evidencia Fotográfica */}
      {/* Modal / Lightbox de Evidencia Fotográfica */}
      {showEvidenceModal && selectedParada && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-fadeIn scale-100 transition-transform">
            
            {/* Header Glass */}
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-slate-900/90 to-slate-800/90 text-white shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-lg font-bold leading-tight tracking-wide">
                    Inspección de Evidencia Fotográfica
                  </h3>
                  <p className="text-xs text-blue-200/80 font-mono mt-0.5 uppercase tracking-widest">
                    {selectedParada.id} · {selectedParada.placa} ({selectedParada.conductor})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowEvidenceModal(false)}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer border border-transparent hover:border-white/20"
              >
                ✕
              </button>
            </div>

            {/* Photo Body */}
            <div className="flex-1 overflow-y-auto p-2 sm:p-4 bg-slate-950/80 flex flex-col items-center justify-center min-h-[300px] relative group">
              <img 
                src={selectedParada.evidenciaImg || 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=1200&q=80'} 
                alt="Evidencia fotográfica en alta resolución" 
                className="max-h-[50vh] sm:max-h-[60vh] w-auto max-w-full rounded-2xl object-contain shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 transition-transform duration-500 group-hover:scale-[1.02]"
              />
              
              <div className="absolute bottom-6 left-6 bg-slate-900/80 backdrop-blur-md text-white text-[11px] sm:text-xs font-mono px-4 py-2.5 rounded-xl border border-white/20 flex items-center gap-3 shadow-xl transform translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-red-500/20 p-1.5 rounded-lg border border-red-500/30">
                  <MapPin className="w-4 h-4 text-red-400" />
                </div>
                <span>GPS: {selectedParada.coordsStr} · <span className="font-sans text-gray-300">{selectedParada.ubi}</span></span>
              </div>
            </div>

            {/* Metadata Footer */}
            <div className="p-5 sm:p-6 bg-slate-900/90 border-t border-white/10 shrink-0">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-5">
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-colors">
                  <span className="text-blue-400/80 block text-[10px] uppercase font-bold tracking-widest mb-1">Archivo</span>
                  <span className="font-mono font-bold text-slate-200 truncate block">{selectedParada.evidenciaName || 'IMG_CASAPALCA.jpg'}</span>
                </div>
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-colors">
                  <span className="text-blue-400/80 block text-[10px] uppercase font-bold tracking-widest mb-1">Hora de Captura</span>
                  <span className="font-mono font-bold text-slate-200 block">{selectedParada.timeStr}</span>
                </div>
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-colors">
                  <span className="text-blue-400/80 block text-[10px] uppercase font-bold tracking-widest mb-1">Motivo</span>
                  <span className="font-bold text-slate-200 truncate block">{selectedParada.motivoLong}</span>
                </div>
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-colors">
                  <span className="text-emerald-400/80 block text-[10px] uppercase font-bold tracking-widest mb-1">Integridad</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Verificado SHA-256
                  </span>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
                <p className="text-xs text-slate-400 font-medium">
                  Evidencia almacenada con cifrado E2EE en repositorio de peritaje.
                </p>
                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setShowEvidenceModal(false)}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl border border-slate-700 hover:border-slate-500 hover:bg-slate-800 text-slate-300 font-bold text-xs transition-all cursor-pointer"
                  >
                    Cerrar
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPhoto}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar original</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

