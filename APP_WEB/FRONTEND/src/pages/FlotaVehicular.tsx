import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TopHeader from '../components/TopHeader';
import { Search, Plus, MoreHorizontal, Edit, ExternalLink, ShieldAlert, CheckCircle2, Loader2 } from 'lucide-react';
import { flotaService } from '../services/flotaService';

interface FleetItem {
  placa: string;
  vin: string;
  marca: string;
  anio: string;
  km: string;
  estado: string;
  salud: string;
  iot: string;
  conductor: string;
}

export default function FlotaVehicular() {
  const navigate = useNavigate();
  const { workspaceId } = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [estadoFilter, setEstadoFilter] = useState('Todos');
  const [saludFilter, setSaludFilter] = useState('Todas');
  const [fleetList, setFleetList] = useState<FleetItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    flotaService.getUnidades().then(unidades => {
      if (unidades && unidades.length > 0) {
        const mapped = unidades.map(u => ({
          placa: u.placa,
          vin: u.vin,
          marca: `${u.marca} ${u.modelo}`,
          anio: String(u.anio_fabricacion || 2023),
          km: u.kilometraje_actual ? u.kilometraje_actual.toLocaleString('es-PE') : '0',
          estado: u.estado_operativo === 'EN_RUTA' ? 'En ruta' : (u.estado_operativo === 'MANTENIMIENTO' ? 'En mantenimiento' : 'Operativo'),
          salud: u.nivel_severidad === 'CRITICO' ? 'Crítico' : (u.nivel_severidad === 'ADVERTENCIA' ? 'Advertencia' : 'Normal'),
          iot: u.dispositivo_iot ? u.dispositivo_iot.codigo : 'Sin dispositivo',
          conductor: u.conductor_titular || 'Por asignar'
        }));
        setFleetList(mapped);
      }
    }).catch(err => {
      console.error("Error al cargar unidades de flota:", err);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  const filteredData = fleetList.filter((v: FleetItem) => {
    const matchesSearch = v.placa.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.vin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          v.conductor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = estadoFilter === 'Todos' || v.estado === estadoFilter;
    const matchesSalud = saludFilter === 'Todas' || v.salud === saludFilter;
    return matchesSearch && matchesEstado && matchesSalud;
  });

  const countEnRuta = fleetList.filter(f => f.estado === 'En ruta').length;
  const countOperativas = fleetList.filter(f => f.estado === 'Operativo').length;
  const countMantenimiento = fleetList.filter(f => f.estado === 'En mantenimiento').length;
  const countInactivas = fleetList.filter(f => f.estado === 'Inactivo').length;

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader 
        breadcrumb="Activos › Gestión de unidades" 
        title="Flota vehicular" 
      />

      <div className="flex-1 overflow-auto p-4 lg:p-6 flex flex-col gap-4 lg:gap-6 min-w-0">
        
        {/* Header Action Button Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Parque Automotor Interprovincial</h2>
            <p className="text-xs text-slate-500">Monitoreo técnico de chasis, tacógrafo y sensores telemáticos</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades/nueva`)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg shadow-sm flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Registrar unidad</span>
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
          <div 
            className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md ${estadoFilter === 'Todos' ? 'border-slate-400 ring-2 ring-slate-50' : 'border-gray-200 hover:border-slate-300'}`} 
            onClick={() => setEstadoFilter('Todos')}
          >
            <div className="relative z-10">
              <h3 className="text-[10px] sm:text-xs font-bold text-gray-500 tracking-wider uppercase mb-1 truncate group-hover:text-slate-700 transition-colors">Registradas</h3>
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-gray-900 to-gray-600 bg-clip-text text-transparent mb-1">{fleetList.length}</p>
            </div>
          </div>
          
          <div 
            className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md ${estadoFilter === 'En ruta' ? 'border-blue-400 ring-2 ring-blue-50/50 bg-gradient-to-br from-blue-50/50 to-transparent' : 'border-gray-200 hover:border-blue-300'}`} 
            onClick={() => setEstadoFilter('En ruta')}
          >
            <div className="relative z-10">
              <h3 className="text-[10px] sm:text-xs font-bold text-blue-700 tracking-wider uppercase mb-1 truncate">En ruta</h3>
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-blue-600 to-blue-400 bg-clip-text text-transparent mb-1">{countEnRuta}</p>
            </div>
          </div>
          
          <div 
            className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md ${estadoFilter === 'Operativo' ? 'border-emerald-400 ring-2 ring-emerald-50/50 bg-gradient-to-br from-emerald-50/50 to-transparent' : 'border-gray-200 hover:border-emerald-300'}`} 
            onClick={() => setEstadoFilter('Operativo')}
          >
            <div className="relative z-10">
              <h3 className="text-[10px] sm:text-xs font-bold text-emerald-700 tracking-wider uppercase mb-1 truncate">Operativas</h3>
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-emerald-600 to-emerald-400 bg-clip-text text-transparent mb-1">{countOperativas}</p>
            </div>
          </div>
          
          <div 
            className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md ${estadoFilter === 'En mantenimiento' ? 'border-amber-400 ring-2 ring-amber-50/50 bg-gradient-to-br from-amber-50/50 to-transparent' : 'border-gray-200 hover:border-amber-300'}`} 
            onClick={() => setEstadoFilter('En mantenimiento')}
          >
            <div className="relative z-10">
              <h3 className="text-[10px] sm:text-xs font-bold text-amber-700 tracking-wider uppercase mb-1 truncate">Mantenimiento</h3>
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-amber-600 to-amber-400 bg-clip-text text-transparent mb-1">{countMantenimiento}</p>
            </div>
          </div>
          
          <div 
            className={`relative overflow-hidden rounded-2xl shadow-sm border p-4 sm:p-5 cursor-pointer transition-all duration-300 min-w-0 group hover:-translate-y-1 hover:shadow-md col-span-2 sm:col-span-1 ${estadoFilter === 'Inactivo' ? 'border-slate-400 ring-2 ring-slate-50/50 bg-gradient-to-br from-slate-50/50 to-transparent' : 'border-gray-200 hover:border-slate-300'}`} 
            onClick={() => setEstadoFilter('Inactivo')}
          >
            <div className="relative z-10">
              <h3 className="text-[10px] sm:text-xs font-bold text-slate-500 tracking-wider uppercase mb-1 truncate">Inactivas</h3>
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-slate-500 to-slate-400 bg-clip-text text-transparent mb-1">{countInactivas}</p>
            </div>
          </div>
        </div>

        {/* Main List Area */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex-1 flex flex-col overflow-hidden">
          
          {/* Filters Bar */}
          <div className="p-3 sm:p-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto">
              <div className="relative flex-1 min-w-[200px] sm:w-[280px] sm:flex-initial">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-300 focus:border-blue-500 rounded-lg text-sm outline-none shadow-sm"
                  placeholder="Buscar por placa, VIN o conductor..."
                />
              </div>
              
              <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs">
                <span className="text-gray-500 font-semibold">Estado:</span>
                <select
                  value={estadoFilter}
                  onChange={(e) => setEstadoFilter(e.target.value)}
                  className="bg-transparent font-medium text-gray-800 outline-none cursor-pointer"
                >
                  <option value="Todos">Todos</option>
                  <option value="En ruta">En ruta</option>
                  <option value="Operativo">Operativo</option>
                  <option value="En mantenimiento">En mantenimiento</option>
                  <option value="Inactivo">Inactivo</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs">
                <span className="text-gray-500 font-semibold">Salud:</span>
                <select
                  value={saludFilter}
                  onChange={(e) => setSaludFilter(e.target.value)}
                  className="bg-transparent font-medium text-gray-800 outline-none cursor-pointer"
                >
                  <option value="Todas">Todas</option>
                  <option value="Normal">Normal</option>
                  <option value="Advertencia">Advertencia</option>
                  <option value="Crítico">Crítico</option>
                </select>
              </div>

              <span className="text-xs text-gray-500 ml-1">
                Mostrando {filteredData.length} de {fleetList.length}
              </span>
            </div>

            {/* Link to Predictive Models */}
            <button
              onClick={() => navigate(`/${workspaceId || 'sigflo'}/analitica/modelos`)}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>Ver modelos predictivos PdM</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f8fafc] text-gray-500 font-bold tracking-wider text-[11px] uppercase border-b border-gray-200">
                <tr>
                  <th className="px-5 py-4">Placa</th>
                  <th className="px-5 py-4">VIN</th>
                  <th className="px-5 py-4">Marca / Modelo</th>
                  <th className="px-5 py-4 text-right">Año</th>
                  <th className="px-5 py-4 text-right">Kilometraje</th>
                  <th className="px-5 py-4">Estado Operativo</th>
                  <th className="px-5 py-4">Salud Mecánica</th>
                  <th className="px-5 py-4">Dispositivo IoT</th>
                  <th className="px-5 py-4">Conductor Titular</th>
                  <th className="px-5 py-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={10} className="px-5 py-12 text-center text-gray-400">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                        <span className="text-xs font-semibold">Cargando flota desde la base de datos...</span>
                      </div>
                    </td>
                  </tr>
                ) : filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="px-5 py-10 text-center text-gray-400 text-xs">
                      No se encontraron unidades registradas en la base de datos con los filtros aplicados.
                    </td>
                  </tr>
                ) : (
                  filteredData.map((v: FleetItem) => (
                    <tr 
                      key={v.placa} 
                      className="group cursor-pointer transition-all duration-200 hover:bg-gray-50/80 hover:shadow-sm hover:-translate-y-[1px]"
                      onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades/${v.placa}/editar`)}
                    >
                      <td className="px-5 py-4 font-bold text-gray-900 flex items-center gap-2 border-l-4 border-transparent group-hover:border-blue-600 transition-colors">
                        <span className="group-hover:text-blue-600 transition-colors">{v.placa}</span>
                      </td>
                      <td className="px-5 py-4 font-mono text-gray-500 text-xs">{v.vin}</td>
                      <td className="px-5 py-4 whitespace-pre-wrap font-medium">{v.marca.replace(' ', '\n')}</td>
                      <td className="px-5 py-4 text-right text-gray-600">{v.anio}</td>
                      <td className="px-5 py-4 text-right font-mono font-semibold text-gray-800">{v.km} km</td>
                      <td className="px-5 py-4">
                        {v.estado === 'Operativo' && <span className="bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-1.5 rounded-full border border-emerald-200 shadow-sm">{v.estado}</span>}
                        {v.estado === 'En ruta' && <span className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 text-[11px] font-bold px-2.5 py-1.5 rounded-full border border-blue-200 shadow-sm">{v.estado}</span>}
                        {v.estado === 'En mantenimiento' && <span className="bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 text-[11px] font-bold px-2.5 py-1.5 rounded-full border border-amber-200 shadow-sm">{v.estado}</span>}
                        {v.estado === 'Inactivo' && <span className="bg-gradient-to-r from-slate-200 to-slate-100 text-slate-800 text-[11px] font-bold px-2.5 py-1.5 rounded-full border border-slate-300 shadow-sm">{v.estado}</span>}
                      </td>
                      <td className="px-5 py-4">
                        {v.salud === 'Normal' && <span className="bg-[#f0fdf4] text-[#15803d] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#bbf7d0] flex items-center w-fit shadow-sm"><span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] mr-1.5"></span> Normal</span>}
                        {v.salud === 'Advertencia' && <span className="bg-[#fefce8] text-[#a16207] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#fef08a] flex items-center w-fit shadow-sm"><span className="w-1.5 h-1.5 rounded-full bg-[#eab308] mr-1.5"></span> Advertencia</span>}
                        {v.salud === 'Crítico' && <span className="bg-[#fef2f2] text-[#b91c1c] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#fecaca] flex items-center w-fit shadow-sm"><span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] mr-1.5"></span> Crítico</span>}
                        {v.salud === 'Desconectado' && <span className="bg-[#f1f5f9] text-[#475569] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#e2e8f0] flex items-center w-fit shadow-sm"><span className="w-1.5 h-1.5 rounded-full bg-[#94a3b8] mr-1.5"></span> Desconectado</span>}
                        {v.salud === 'N/A' && <span className="text-gray-400">—</span>}
                      </td>
                      <td className={`px-5 py-4 font-mono text-xs ${v.iot === 'Sin dispositivo' ? 'text-rose-600 font-semibold' : v.iot === 'N/A' ? 'text-gray-400' : 'text-gray-600'}`}>{v.iot !== 'N/A' ? v.iot : '—'}</td>
                      <td className={`px-5 py-4 ${v.conductor === 'N/A' ? 'text-gray-400' : 'text-gray-800 font-medium'}`}>{v.conductor !== 'N/A' ? v.conductor : '—'}</td>
                      <td className="px-5 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades/${v.placa}/editar`)}
                          className="text-blue-600 hover:text-white hover:bg-blue-600 border border-blue-200 rounded-lg px-3 py-1.5 text-[11px] font-bold flex items-center gap-1.5 transition-all mx-auto cursor-pointer shadow-sm group-hover:border-blue-600"
                          title="Editar ficha técnica de la unidad"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Editar</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
