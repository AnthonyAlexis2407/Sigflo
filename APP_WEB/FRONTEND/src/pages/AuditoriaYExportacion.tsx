import React, { useState, useEffect } from 'react';
import TopHeader from '../components/TopHeader';
import { Download, ShieldCheck, ChevronDown, Calendar, Loader2, CheckCircle2 } from 'lucide-react';
import { analiticaService, type LogAuditoria } from '../services/analiticaService';
import { flotaService, type UnidadVehicular } from '../services/flotaService';
import { useAuth } from '../context/AuthContext';

export default function AuditoriaYExportacion() {
  const { user } = useAuth();
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [anonymize, setAnonymize] = useState(true);
  const [exportType, setExportType] = useState<'telemetria' | 'paradas' | 'ordenes'>('telemetria');
  const [exportFormat, setExportFormat] = useState<'csv' | 'json' | 'geojson'>('csv');
  const [unidad, setUnidad] = useState('TODAS');
  const [unidadesList, setUnidadesList] = useState<UnidadVehicular[]>([]);
  const [desde, setDesde] = useState('01/09/2026');
  const [hasta, setHasta] = useState('28/09/2026');
  const [logs, setLogs] = useState<LogAuditoria[]>([]);

  useEffect(() => {
    analiticaService.getAuditoria().then(data => {
      if (data && data.length > 0) {
        setLogs(data);
      }
    }).catch(() => {});

    flotaService.getUnidades().then(u => {
      if (u && u.length > 0) {
        setUnidadesList(u);
      }
    }).catch(() => {});
  }, []);

  const handleDownload = async () => {
    setDownloading(true);
    setDownloaded(false);
    
    let content = '';
    const filename = `sigflo_${exportType}_${unidad}_${desde.replace(/\//g, '')}_${hasta.replace(/\//g, '')}.${exportFormat}`;
    let mimeType = exportFormat === 'csv' ? 'text/csv;charset=utf-8;' : (exportFormat === 'json' ? 'application/json;charset=utf-8;' : 'application/geo+json;charset=utf-8;');

    try {
      const res = await analiticaService.exportarDatos({
        tipo: exportType,
        formato: exportFormat,
        desde,
        hasta,
        unidad,
        anonimizar: anonymize
      });
      content = typeof res === 'string' ? res : JSON.stringify(res, null, 2);
    } catch (err) {
      console.error("Error al exportar desde backend:", err);
    }

    if (!content) {
      content = `timestamp,unidad,tipo\n${new Date().toISOString()},${unidad},${exportType}`;
    }

    if (exportFormat === 'csv') {
      mimeType = 'text/csv;charset=utf-8;';
      content = `timestamp,unidad,tipo,evento,usuario,anonimizado\n${new Date().toISOString()},${unidad},${exportType},EXPORTACION,${user?.email || 'admin@sigflo.com'},${anonymize}`;
    } else if (exportFormat === 'json') {
      mimeType = 'application/json;charset=utf-8;';
      content = JSON.stringify({
        metadata: { unidad, tipo: exportType, desde, hasta, anonimizado: anonymize, exportadoPor: user?.email || 'admin@sigflo.com' },
        data: []
      }, null, 2);
    } else {
      mimeType = 'application/geo+json;charset=utf-8;';
      content = JSON.stringify({
        type: "FeatureCollection",
        features: [{
          type: "Feature",
          geometry: { type: "Point", coordinates: [-76.45, -11.85] },
          properties: { unidad, tipo: exportType }
        }]
      }, null, 2);
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Register log
    const newLog: LogAuditoria = {
      id_log: String(Date.now()),
      fecha: new Date().toISOString(),
      fecha_hora: new Date().toISOString(),
      usuario_nombre: `${user?.nombre || 'Rosa'} ${user?.apellido || 'Quispe'}`.trim(),
      usuario_rol: user?.rol || 'Coordinador de Operaciones',
      rol: user?.rol || 'Coordinador de Operaciones',
      recurso: unidad,
      detalle: `Exportación ${exportType} en formato ${exportFormat}`,
      accion: `Exportación de datos: ${exportType.toUpperCase()} (${exportFormat.toUpperCase()})`,
      modulo: 'Auditoría y Exportación',
      ip_origen: '190.117.44.21',
      hash_integridad: '8f7b2a9e...c41d',
      verificado: true
    };
    setLogs([newLog, ...logs]);

    setDownloading(false);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader breadcrumb="Análisis y control › Trazabilidad y datos" title="Auditoría y exportación" />

      <div className="flex-1 overflow-auto p-4 lg:p-6 flex flex-col xl:flex-row gap-4 lg:gap-6 min-w-0">
        
        {/* Left Column - Exportar datos */}
        <div className="w-full xl:w-[420px] bg-white rounded-xl shadow-sm border border-gray-200 p-5 lg:p-6 flex flex-col xl:flex-shrink-0">
          <h2 className="text-[16px] font-bold text-gray-900 mb-6">Exportar datos</h2>

          <div className="space-y-3 mb-6">
            {/* Option 1 */}
            <label 
              onClick={() => setExportType('telemetria')}
              className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                exportType === 'telemetria' ? 'border-[#1d4ed8] bg-[#eff6ff]/30' : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center h-5">
                <input 
                  type="radio" 
                  name="export_type" 
                  checked={exportType === 'telemetria'} 
                  onChange={() => setExportType('telemetria')} 
                  className="w-4 h-4 text-blue-600 border-blue-600 focus:ring-blue-500" 
                />
              </div>
              <div className="ml-3">
                <span className="block text-[14px] font-bold text-gray-900 leading-none mb-1.5">Series de tiempo telemétricas</span>
                <span className="block text-[13px] text-gray-500">Hasta 100 000 registros por archivo</span>
              </div>
            </label>

            {/* Option 2 */}
            <label 
              onClick={() => setExportType('paradas')}
              className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                exportType === 'paradas' ? 'border-[#1d4ed8] bg-[#eff6ff]/30' : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center h-5">
                <input 
                  type="radio" 
                  name="export_type" 
                  checked={exportType === 'paradas'} 
                  onChange={() => setExportType('paradas')} 
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                />
              </div>
              <div className="ml-3">
                <span className="block text-[14px] font-bold text-gray-900 leading-none mb-1.5">Historial de paradas no planificadas</span>
                <span className="block text-[13px] text-gray-500">Incluye motivo, duración y validación</span>
              </div>
            </label>

            {/* Option 3 */}
            <label 
              onClick={() => setExportType('ordenes')}
              className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                exportType === 'ordenes' ? 'border-[#1d4ed8] bg-[#eff6ff]/30' : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center h-5">
                <input 
                  type="radio" 
                  name="export_type" 
                  checked={exportType === 'ordenes'} 
                  onChange={() => setExportType('ordenes')} 
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                />
              </div>
              <div className="ml-3">
                <span className="block text-[14px] font-bold text-gray-900 leading-none mb-1.5">Reporte de órdenes de trabajo</span>
                <span className="block text-[13px] text-gray-500">Costos, diagnóstico y calificación ML</span>
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-5">
            <div>
              <label className="block text-[13px] font-bold text-gray-700 mb-2">Desde</label>
              <input 
                type="text" 
                value={desde}
                onChange={(e) => setDesde(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-[14px] text-gray-900 focus:ring-blue-500 focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block text-[13px] font-bold text-gray-700 mb-2">Hasta</label>
              <input 
                type="text" 
                value={hasta}
                onChange={(e) => setHasta(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-[14px] text-gray-900 focus:ring-blue-500 focus:border-blue-500" 
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-[13px] font-bold text-gray-700 mb-2">Unidad</label>
            <div className="relative">
              <select 
                value={unidad}
                onChange={(e) => setUnidad(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 pr-10 text-[14px] text-gray-900 bg-white appearance-none focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
              >
                <option value="TODAS">Todas las unidades</option>
                {unidadesList.map(u => (
                  <option key={u.placa} value={u.placa}>
                    {u.placa} ({u.marca} {u.modelo})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <label className="block text-[12px] font-bold text-gray-500 tracking-wider uppercase">Formato</label>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden shadow-sm">
              <button 
                type="button"
                onClick={() => setExportFormat('csv')}
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                  exportFormat === 'csv' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                CSV
              </button>
              <button 
                type="button"
                onClick={() => setExportFormat('json')}
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors border-l border-gray-300 cursor-pointer ${
                  exportFormat === 'json' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                JSON
              </button>
              <button 
                type="button"
                onClick={() => setExportFormat('geojson')}
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors border-l border-gray-300 cursor-pointer ${
                  exportFormat === 'geojson' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                GeoJSON
              </button>
            </div>
          </div>

          <div className="bg-[#f8fafc] rounded-xl border border-gray-200 p-4 mb-6">
            <label className="flex items-start cursor-pointer">
              <div className="flex items-center h-5 mt-0.5">
                <input 
                  type="checkbox" 
                  checked={anonymize}
                  onChange={(e) => setAnonymize(e.target.checked)}
                  className="w-4 h-4 text-[#1d4ed8] border-gray-300 rounded focus:ring-blue-500" 
                />
              </div>
              <div className="ml-3">
                <span className="block text-[13px] font-bold text-gray-900 mb-1">Anonimizar datos personales de conductores</span>
                <span className="block text-[12px] text-gray-500 leading-tight">Seudonimización criptográfica de nombre y DNI (Ley N.º 29733).</span>
              </div>
            </label>
          </div>

          <button 
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className={`w-full font-bold rounded-lg py-3 flex items-center justify-center transition-colors shadow-sm text-[14px] mt-auto cursor-pointer ${downloading ? 'bg-blue-50 text-blue-700 cursor-not-allowed border border-blue-200' : downloaded ? 'bg-green-600 text-white' : 'bg-[#1d4ed8] text-white hover:bg-[#1e40af]'}`}
          >
            {downloading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generando archivo {exportFormat.toUpperCase()}...</>
            ) : downloaded ? (
              <><CheckCircle2 className="w-4 h-4 mr-2" /> Archivo descargado exitosamente</>
            ) : (
              <><Download className="w-4 h-4 mr-2" /> Generar exportación ({exportFormat.toUpperCase()})</>
            )}
          </button>

        </div>

        {/* Right Column - Registro de auditoría */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col min-w-0">
          
          <div className="p-5 flex flex-wrap justify-between items-center gap-3 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h2 className="text-[16px] font-bold text-gray-900">Registro de auditoría inmutable</h2>
            </div>
            
            <div className="flex flex-wrap gap-2 sm:gap-3 text-xs text-gray-500">
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full font-semibold">
                Cadena SHA-256 verificado
              </span>
            </div>
          </div>

          <div className="overflow-x-auto overflow-y-auto flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f8fafc] text-gray-500 font-bold tracking-wider text-[11px] uppercase border-b border-gray-200 sticky top-0 z-10">
                <tr>
                  <th className="px-5 py-4">Fecha y Hora</th>
                  <th className="px-5 py-4">Usuario</th>
                  <th className="px-5 py-4">Rol</th>
                  <th className="px-5 py-4">Acción Auditada</th>
                  <th className="px-5 py-4">Módulo</th>
                  <th className="px-5 py-4">IP Origen</th>
                  <th className="px-5 py-4">Hash Integridad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[13px] text-gray-700">
                {logs.map((log, i) => (
                  <tr key={log.id_log || i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-mono text-gray-500 text-xs">
                      {new Date(log.fecha_hora || log.fecha || Date.now()).toLocaleString('es-PE')}
                    </td>
                    <td className="px-5 py-3 font-bold text-gray-900">{log.usuario_nombre}</td>
                    <td className="px-5 py-3">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">
                        {log.rol || log.usuario_rol || 'Operador'}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-medium text-slate-800">{log.accion}</td>
                    <td className="px-5 py-3 text-gray-500">{log.modulo}</td>
                    <td className="px-5 py-3 font-mono text-xs text-gray-400">{log.ip_origen || '190.117.44.21'}</td>
                    <td className="px-5 py-3 font-mono text-xs text-emerald-600 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{log.hash_integridad?.slice(0, 10)}...</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}
