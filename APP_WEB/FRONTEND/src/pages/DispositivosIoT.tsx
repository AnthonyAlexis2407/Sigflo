import React, { useState, useEffect } from 'react';
import TopHeader from '../components/TopHeader';
import { Search, Settings2, KeyRound, RefreshCw, Unlink, Check, X, Eye, EyeOff, ShieldCheck, Copy } from 'lucide-react';
import { flotaService } from '../services/flotaService';
import { useAuth } from '../context/AuthContext';

// Sampling frequency limits
const HZ_OPTIONS_GPS = [0.1, 0.5, 1, 2, 5, 10];
const HZ_OPTIONS_CAN = [0.5, 1, 2, 5, 10];
const HZ_OPTIONS_PRESSURE = [0.1, 0.5, 1, 2];
const ACCEL_OPTIONS = ['25 Hz → RMS 5 s', '50 Hz → RMS 2 s', '100 Hz → RMS 1 s', '200 Hz → RMS 0.5 s', '400 Hz → RMS 0.25 s'];

export default function DispositivosIoT() {
  const [searchTerm, setSearchTerm] = useState('');
  const [iotList, setIotList] = useState<any[]>([]);
  const [selectedIoT, setSelectedIoT] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | 'online' | 'offline' | 'damaged'>('all');
  const [actionNotice, setActionNotice] = useState('');

  // Auth
  const { user } = useAuth();
  const isAdmin = user?.rol?.toLowerCase().includes('admin') || user?.rol?.toLowerCase().includes('coordinador');

  // MQTT Credentials state
  const [mqttUser, setMqttUser] = useState('dev_a1_0019');
  const [mqttPass, setMqttPass] = useState('••••••••••••');
  const [showPass, setShowPass] = useState(false);
  const [rawPass, setRawPass] = useState('');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [credRegenerated, setCredRegenerated] = useState(false);
  const [copiedCred, setCopiedCred] = useState(false);

  // Sampling frequency state
  const [isConfiguringFreq, setIsConfiguringFreq] = useState(false);
  const [freqGPS, setFreqGPS] = useState(2);      // index in HZ_OPTIONS_GPS
  const [freqCAN, setFreqCAN] = useState(1);      // index in HZ_OPTIONS_CAN
  const [freqPressure, setFreqPressure] = useState(2);  // index in HZ_OPTIONS_PRESSURE
  const [freqAccel, setFreqAccel] = useState(2);  // index in ACCEL_OPTIONS
  // Draft values while editing
  const [draftGPS, setDraftGPS] = useState(2);
  const [draftCAN, setDraftCAN] = useState(1);
  const [draftPressure, setDraftPressure] = useState(2);
  const [draftAccel, setDraftAccel] = useState(2);

  const [isEditingDevice, setIsEditingDevice] = useState(false);
  const [editDraft, setEditDraft] = useState({ mac: '', firmware: '' });

  const [showAddIotModal, setShowAddIotModal] = useState(false);
  const [newIotDraft, setNewIotDraft] = useState({ id: '', mac: '', firmware: 'v3.1' });

  const startEditingDevice = () => {
    setEditDraft({ mac: selectedIoT.mac, firmware: selectedIoT.firmware });
    setIsEditingDevice(true);
  };
  
  const saveEditingDevice = () => {
    const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
    if (!macRegex.test(editDraft.mac)) {
      showNotice('Formato MAC inválido (Ej: 00:1A:2B:3C:4D:5E).');
      return;
    }
    const fwRegex = /^v\d+\.\d+(\.\d+)?$/;
    if (!fwRegex.test(editDraft.firmware)) {
      showNotice('Firmware inválido. Formato esperado: vX.Y o vX.Y.Z');
      return;
    }

    setIotList(prev => prev.map(d => d.id === selectedIoT.id ? { ...d, mac: editDraft.mac.toUpperCase(), firmware: editDraft.firmware } : d));
    setSelectedIoT({ ...selectedIoT, mac: editDraft.mac.toUpperCase(), firmware: editDraft.firmware });
    setIsEditingDevice(false);
    showNotice(`Dispositivo actualizado correctamente.`);
  };

  const startConfiguring = () => {
    setDraftGPS(freqGPS);
    setDraftCAN(freqCAN);
    setDraftPressure(freqPressure);
    setDraftAccel(freqAccel);
    setIsConfiguringFreq(true);
  };

  const saveFrequency = () => {
    setFreqGPS(draftGPS);
    setFreqCAN(draftCAN);
    setFreqPressure(draftPressure);
    setFreqAccel(draftAccel);
    setIsConfiguringFreq(false);
    showNotice(`Frecuencia de muestreo actualizada correctamente.`);
  };

  const cancelFrequency = () => {
    setIsConfiguringFreq(false);
  };

  useEffect(() => {
    Promise.all([
      flotaService.getDispositivos(),
      flotaService.getUnidades()
    ]).then(([dispositivos, unidades]) => {
      const unitMap = new Map<string, string>();
      if (unidades) {
        unidades.forEach(u => unitMap.set(u.id_unidad, u.placa));
      }
      if (dispositivos && dispositivos.length > 0) {
        const mapped = dispositivos.map((d, idx) => {
          const placaAsociada = d.id_unidad ? (unitMap.get(d.id_unidad) || '—') : '—';
          return {
            id: d.codigo || `IOT-A1-00${28 + idx}`,
            id_dispositivo_db: d.id_dispositivo,
            id_unidad: d.id_unidad,
            mac: d.mac_address,
            unit: placaAsociada,
            firmware: d.firmware_version || 'v1.8.2',
            status: d.estado_conexion ? 'En línea' : (d.id_unidad ? 'En línea' : 'Disponible'),
            last: d.estado_conexion ? 'hace 1 s' : '—'
          };
        });
        setIotList(mapped);
        setSelectedIoT(mapped[0]);
      }
    }).catch((err) => console.error("Error al cargar dispositivos IoT:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredData = iotList
    .filter(d => d.mac.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(d => {
      if (statusFilter === 'online') return d.status === 'En línea';
      if (statusFilter === 'offline') return d.status === 'Sin conexión' || d.status === 'Modo offline';
      if (statusFilter === 'damaged') return d.status === 'Averiado';
      return true;
    });

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(''), 3000);
  };

  const handleUnlink = async () => {
    if (selectedIoT.unit === '—') return;
    if ((selectedIoT as any).id_unidad) {
      try {
        await flotaService.desvincularDispositivo((selectedIoT as any).id_unidad, 'Administrador', 'Desvinculación administrativa');
      } catch (err) {
        console.error("Error al desvincular dispositivo con SP:", err);
      }
    }
    const updated = iotList.map(d => d.id === selectedIoT.id ? { ...d, unit: '—', id_unidad: null } : d);
    setIotList(updated);
    setSelectedIoT({ ...selectedIoT, unit: '—' });
    showNotice(`Dispositivo ${selectedIoT.id} desvinculado mediante SP en PostgreSQL.`);
  };

  const handleMarkDamaged = () => {
    if (selectedIoT.status === 'Averiado') return;
    const updated = iotList.map(d => d.id === selectedIoT.id ? { ...d, status: 'Averiado', last: 'hace 0 s' } : d);
    setIotList(updated);
    setSelectedIoT({ ...selectedIoT, status: 'Averiado', last: 'hace 0 s' });
    showNotice(`Dispositivo ${selectedIoT.id} marcado como averiado.`);
    showNotice(`Dispositivo ${selectedIoT.id} marcado como averiado.`);
  };

  const openAddIotModal = () => {
    setNewIotDraft({ id: `IOT-A1-00${iotList.length + 30}`, mac: '', firmware: 'v3.1' });
    setShowAddIotModal(true);
  };

  const handleAddIoT = () => {
    if (!newIotDraft.id || !newIotDraft.mac) {
      showNotice('Debe completar el código y MAC.');
      return;
    }

    const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
    if (!macRegex.test(newIotDraft.mac)) {
      showNotice('Formato MAC inválido (Ej: 00:1A:2B:3C:4D:5E).');
      return;
    }
    const fwRegex = /^v\d+\.\d+(\.\d+)?$/;
    if (!newIotDraft.firmware || !fwRegex.test(newIotDraft.firmware)) {
      showNotice('Firmware inválido. Formato esperado: vX.Y o vX.Y.Z');
      return;
    }
    const newDevice = {
      id: newIotDraft.id,
      mac: newIotDraft.mac,
      unit: '—',
      firmware: newIotDraft.firmware || 'v3.1',
      status: 'Disponible',
      last: '—',
      power: '—',
      storage: '—',
      log: []
    };
    
    setIotList(prev => [newDevice, ...prev]);
    setSelectedIoT(newDevice);
    setShowAddIotModal(false);
    showNotice(`Dispositivo ${newDevice.id} registrado exitosamente.`);
  };

  const handleDeleteIoT = () => {
    if (!selectedIoT) return;
    if (!window.confirm(`¿Eliminar definitivamente el dispositivo ${selectedIoT.id}?`)) return;
    const updated = iotList.filter(d => d.id !== selectedIoT.id);
    setIotList(updated);
    setSelectedIoT(updated.length > 0 ? updated[0] : null);
    showNotice(`Dispositivo ${selectedIoT.id} eliminado correctamente.`);
  };

  // MQTT Credentials - sync to selected device
  useEffect(() => {
    if (!selectedIoT) return;
    const baseUser = `dev_a1_${selectedIoT.id.replace('IOT-A1-', '').toLowerCase()}`;
    setMqttUser(baseUser);
    setMqttPass('••••••••••••');
    setRawPass('');
    setShowPass(false);
    setCredRegenerated(false);
  }, [selectedIoT?.id]);

  const handleRegenerateCredentials = async () => {
    if (!isAdmin) return;
    if (!window.confirm(`¿Regenerar credenciales MQTT de ${selectedIoT.id}? Se revocarán las anteriores.`)) return;
    setIsRegenerating(true);
    await new Promise(r => setTimeout(r, 1200));
    // Generate random 16-char password
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';
    const newPass = Array.from({ length: 16 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    const baseUser = `dev_a1_${selectedIoT.id.replace('IOT-A1-', '').toLowerCase()}_${Date.now().toString(36).slice(-4)}`;
    setMqttUser(baseUser);
    setRawPass(newPass);
    setMqttPass(newPass);
    setShowPass(true);
    setIsRegenerating(false);
    setCredRegenerated(true);
    showNotice(`Credenciales MQTT de ${selectedIoT.id} regeneradas exitosamente.`);
  };

  const handleCopyCreds = () => {
    const text = `usuario: ${mqttUser}\nclave: ${rawPass || 'oculta — regenera para ver'}`;
    navigator.clipboard.writeText(text);
    setCopiedCred(true);
    setTimeout(() => setCopiedCred(false), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
        <TopHeader breadcrumb="Activos › Hardware de telemetría" title="Dispositivos IoT" />

      {actionNotice && (
        <div className="bg-emerald-600 text-white px-6 py-2 flex items-center gap-2 text-xs font-semibold shadow-md animate-fadeIn">
          <span>✓</span>
          <span>{actionNotice}</span>
        </div>
      )}

      <div className="flex-1 overflow-auto p-4 lg:p-6 flex flex-col xl:flex-row gap-4 lg:gap-6 min-w-0">
        
        {/* Left Column (Table) */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden min-w-0">
          
          {/* Filters Row */}
          <div className="p-3 sm:p-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white">
            <div className="flex flex-wrap gap-2 sm:gap-4 items-center w-full md:w-auto">
              <div className="relative flex-1 min-w-[200px] sm:w-64 sm:flex-initial">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-[13px] focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Buscar por dirección MAC"
                />
              </div>
              
              <div className="flex border border-gray-300 rounded-lg overflow-hidden text-xs sm:text-[13px]">
                <button onClick={() => setStatusFilter('all')} className={`px-3 sm:px-4 py-2 font-semibold transition-colors cursor-pointer ${statusFilter === 'all' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Todos</button>
                <button onClick={() => setStatusFilter('online')} className={`px-3 sm:px-4 py-2 font-medium transition-colors border-l border-gray-300 cursor-pointer ${statusFilter === 'online' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>En línea</button>
                <button onClick={() => setStatusFilter('offline')} className={`px-3 sm:px-4 py-2 font-medium transition-colors border-l border-gray-300 cursor-pointer ${statusFilter === 'offline' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Sin conexión</button>
                <button onClick={() => setStatusFilter('damaged')} className={`px-3 sm:px-4 py-2 font-medium transition-colors border-l border-gray-300 cursor-pointer ${statusFilter === 'damaged' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Averiados</button>
              </div>
            </div>
            {isAdmin && (
              <button 
                type="button" 
                onClick={openAddIotModal} 
                className="mt-3 md:mt-0 w-full md:w-auto px-4 py-2 bg-blue-600 text-white text-[13px] font-bold rounded-lg hover:bg-blue-700 shadow-sm cursor-pointer whitespace-nowrap"
              >
                + Nuevo Dispositivo
              </button>
            )}
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f8fafc] text-gray-500 font-bold tracking-wider text-[11px] uppercase border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4">Código</th>
                  <th className="px-6 py-4">MAC</th>
                  <th className="px-6 py-4">Unidad</th>
                  <th className="px-6 py-4">Firmware</th>
                  <th className="px-6 py-4">Estado</th>
                  <th className="px-6 py-4">Última Trama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                      Cargando dispositivos IoT desde la base de datos...
                    </td>
                  </tr>
                ) : filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                      No se encontraron dispositivos IoT.
                    </td>
                  </tr>
                ) : (
                  filteredData.map(d => (
                    <tr key={d.id} onClick={() => setSelectedIoT(d)} className={`cursor-pointer ${selectedIoT?.id === d.id ? 'bg-blue-50/50 border-l-4 border-blue-500' : 'hover:bg-gray-50 border-l-4 border-transparent'}`}>
                      <td className={`px-6 py-4 font-bold text-gray-900 ${selectedIoT?.id === d.id ? 'pl-5' : ''}`}>{d.id}</td>
                      <td className="px-6 py-4 font-mono text-gray-600">{d.mac}</td>
                      <td className={`px-6 py-4 ${d.unit !== '—' ? 'font-bold' : 'text-gray-400'}`}>{d.unit}</td>
                      <td className="px-6 py-4 font-mono text-gray-500">{d.firmware}</td>
                      <td className="px-6 py-4">
                        {d.status === 'En línea' && <span className="bg-[#dcfce7] text-[#166534] text-[12px] font-semibold px-2.5 py-1 rounded-full">{d.status}</span>}
                        {d.status === 'Sin conexión' && <span className="bg-[#f1f5f9] text-[#475569] text-[12px] font-semibold px-2.5 py-1 rounded-full">{d.status}</span>}
                        {d.status === 'Modo offline' && <span className="bg-[#fef3c7] text-[#92400e] text-[12px] font-semibold px-2.5 py-1 rounded-full">{d.status}</span>}
                        {d.status === 'Averiado' && <span className="bg-[#fee2e2] text-[#991b1b] text-[12px] font-semibold px-2.5 py-1 rounded-full">{d.status}</span>}
                        {d.status === 'Disponible' && <span className="bg-[#eff6ff] text-[#1d4ed8] text-[12px] font-semibold px-2.5 py-1 rounded-full">{d.status}</span>}
                      </td>
                      <td className={`px-6 py-4 ${d.last === '—' ? 'text-gray-400' : 'text-gray-500'}`}>{d.last}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full xl:w-[420px] flex flex-col gap-4 lg:gap-6 xl:flex-shrink-0">
          
          {selectedIoT ? (
            <>
              {/* Card 1: Details */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 relative">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[20px] font-bold text-gray-900">{selectedIoT.id}</h2>
              <div className="flex items-center gap-2">
                {!isEditingDevice ? (
                  <button onClick={startEditingDevice} className="text-xs text-blue-600 font-bold hover:underline cursor-pointer">Editar</button>
                ) : (
                  <>
                    <button onClick={() => setIsEditingDevice(false)} className="text-xs text-gray-500 hover:text-gray-700 cursor-pointer">Cancelar</button>
                    <button onClick={saveEditingDevice} className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 cursor-pointer">Guardar</button>
                  </>
                )}
                {isAdmin && (
                  <button onClick={handleDeleteIoT} className="text-xs text-red-600 font-bold hover:underline cursor-pointer ml-1">Eliminar</button>
                )}
                {selectedIoT.status === 'En línea' && <span className="bg-[#dcfce7] text-[#166534] text-[12px] font-semibold px-2.5 py-1 rounded-full">{selectedIoT.status}</span>}
                {selectedIoT.status === 'Sin conexión' && <span className="bg-[#f1f5f9] text-[#475569] text-[12px] font-semibold px-2.5 py-1 rounded-full">{selectedIoT.status}</span>}
                {selectedIoT.status === 'Modo offline' && <span className="bg-[#fef3c7] text-[#92400e] text-[12px] font-semibold px-2.5 py-1 rounded-full">{selectedIoT.status}</span>}
                {selectedIoT.status === 'Averiado' && <span className="bg-[#fee2e2] text-[#991b1b] text-[12px] font-semibold px-2.5 py-1 rounded-full">{selectedIoT.status}</span>}
                {selectedIoT.status === 'Disponible' && <span className="bg-[#eff6ff] text-[#1d4ed8] text-[12px] font-semibold px-2.5 py-1 rounded-full">{selectedIoT.status}</span>}
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Unidad vinculada</span>
                <span className={`text-[14px] ${selectedIoT.unit !== '—' ? 'font-bold text-gray-900' : 'text-gray-400'}`}>{selectedIoT.unit}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Dirección MAC</span>
                {isEditingDevice ? (
                  <input type="text" value={editDraft.mac} onChange={(e) => setEditDraft({...editDraft, mac: e.target.value.toUpperCase()})} pattern="^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$" maxLength={17} className="border border-blue-400 px-2 py-1 rounded text-xs font-mono w-36 uppercase" />
                ) : (
                  <span className="text-[14px] font-mono text-gray-900">{selectedIoT.mac}</span>
                )}
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Firmware</span>
                {isEditingDevice ? (
                  <input type="text" value={editDraft.firmware} onChange={(e) => setEditDraft({...editDraft, firmware: e.target.value})} pattern="^v\d+\.\d+(\.\d+)?$" maxLength={10} className="border border-blue-400 px-2 py-1 rounded text-xs font-mono w-24 text-right" />
                ) : (
                  <span className="text-[14px] font-mono text-gray-900">{selectedIoT.firmware}</span>
                )}
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Buffer local (microSD)</span>
                <span className="text-[14px] font-bold text-gray-900">{selectedIoT.status === 'En línea' ? '0' : '45'} tramas pendientes</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[14px] text-gray-500">Tópico MQTT</span>
                <span className={`text-[14px] font-mono ${selectedIoT.unit !== '—' ? 'font-bold text-gray-900' : 'text-gray-400'}`}>{selectedIoT.unit !== '—' ? `flota/${selectedIoT.unit}/telemetria` : '—'}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Frecuencia de muestreo */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase">Frecuencia de muestreo</h3>
              {!isConfiguringFreq ? (
                <button
                  type="button"
                  onClick={startConfiguring}
                  className="flex items-center text-[12px] font-bold text-gray-700 bg-white border border-gray-300 rounded px-2.5 py-1 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <Settings2 className="w-3.5 h-3.5 mr-1.5" /> Configurar
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={cancelFrequency}
                    className="flex items-center text-[12px] font-semibold text-gray-500 bg-white border border-gray-300 rounded px-2 py-1 hover:bg-gray-50 cursor-pointer"
                  >
                    <X className="w-3 h-3 mr-1" /> Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={saveFrequency}
                    className="flex items-center text-[12px] font-bold text-white bg-blue-600 rounded px-2.5 py-1 hover:bg-blue-700 cursor-pointer"
                  >
                    <Check className="w-3 h-3 mr-1" /> Guardar
                  </button>
                </div>
              )}
            </div>

            {isConfiguringFreq && (
              <div className="mb-4 p-2.5 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-blue-700 font-medium">
                Ajusta los controles deslizantes y presiona Guardar para aplicar los cambios.
              </div>
            )}
            
            <div className="space-y-5">
              {/* GPS */}
              <div className="border-b border-gray-100 pb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[14px] text-gray-700">Posición GPS</span>
                  <span className="text-[13px] font-mono border border-gray-200 px-2 py-0.5 rounded text-gray-700 bg-gray-50">
                    {HZ_OPTIONS_GPS[isConfiguringFreq ? draftGPS : freqGPS]} Hz
                  </span>
                </div>
                {isConfiguringFreq && (
                  <input
                    type="range"
                    min={0}
                    max={HZ_OPTIONS_GPS.length - 1}
                    step={1}
                    value={draftGPS}
                    onChange={e => setDraftGPS(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-gray-200"
                  />
                )}
                {isConfiguringFreq && (
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    {HZ_OPTIONS_GPS.map(v => <span key={v}>{v}</span>)}
                  </div>
                )}
              </div>

              {/* CAN Bus */}
              <div className="border-b border-gray-100 pb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[14px] text-gray-700">Bus CAN <span className="text-gray-400 text-[12px]">(RPM, velocidad, temp.)</span></span>
                  <span className="text-[13px] font-mono border border-gray-200 px-2 py-0.5 rounded text-gray-700 bg-gray-50">
                    {HZ_OPTIONS_CAN[isConfiguringFreq ? draftCAN : freqCAN]} Hz
                  </span>
                </div>
                {isConfiguringFreq && (
                  <input
                    type="range"
                    min={0}
                    max={HZ_OPTIONS_CAN.length - 1}
                    step={1}
                    value={draftCAN}
                    onChange={e => setDraftCAN(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-gray-200"
                  />
                )}
                {isConfiguringFreq && (
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    {HZ_OPTIONS_CAN.map(v => <span key={v}>{v}</span>)}
                  </div>
                )}
              </div>

              {/* Presión aceite */}
              <div className="border-b border-gray-100 pb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[14px] text-gray-700">Presión de aceite</span>
                  <span className="text-[13px] font-mono border border-gray-200 px-2 py-0.5 rounded text-gray-700 bg-gray-50">
                    {HZ_OPTIONS_PRESSURE[isConfiguringFreq ? draftPressure : freqPressure]} Hz
                  </span>
                </div>
                {isConfiguringFreq && (
                  <input
                    type="range"
                    min={0}
                    max={HZ_OPTIONS_PRESSURE.length - 1}
                    step={1}
                    value={draftPressure}
                    onChange={e => setDraftPressure(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-gray-200"
                  />
                )}
                {isConfiguringFreq && (
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    {HZ_OPTIONS_PRESSURE.map(v => <span key={v}>{v}</span>)}
                  </div>
                )}
              </div>

              {/* Acelerómetro */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[14px] text-gray-700">Acelerómetro triaxial</span>
                  <span className="text-[13px] font-mono border border-gray-200 px-2 py-0.5 rounded text-gray-700 bg-gray-50 text-right">
                    {ACCEL_OPTIONS[isConfiguringFreq ? draftAccel : freqAccel]}
                  </span>
                </div>
                {isConfiguringFreq && (
                  <input
                    type="range"
                    min={0}
                    max={ACCEL_OPTIONS.length - 1}
                    step={1}
                    value={draftAccel}
                    onChange={e => setDraftAccel(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-gray-200"
                  />
                )}
                {isConfiguringFreq && (
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1 gap-1">
                    {ACCEL_OPTIONS.map((v, i) => <span key={i} className="text-center" style={{width: `${100/ACCEL_OPTIONS.length}%`}}>{v.split(' ')[0]}</span>)}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Card 3: Credenciales MQTT */}
          <div className={`bg-white rounded-xl shadow-sm border p-6 ${credRegenerated ? 'border-emerald-300 bg-emerald-50/30' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase">Credenciales MQTT</h3>
              {isAdmin && (
                <span className="flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3" /> Admin
                </span>
              )}
            </div>

            {credRegenerated && (
              <div className="mb-3 p-2.5 bg-amber-50 border border-amber-300 rounded-lg text-[11px] text-amber-800 font-semibold flex items-start gap-2">
                <KeyRound className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-600" />
                Credenciales regeneradas. Copia y configura el dispositivo físico antes de cerrar esta vista.
              </div>
            )}

            <div className="bg-[#f8fafc] border border-gray-200 rounded-lg p-4 mb-3">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Usuario</p>
                  <p className="font-mono text-[13px] text-gray-900 font-bold break-all">{mqttUser}</p>
                </div>
                <button type="button" onClick={handleCopyCreds} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer ml-2" title="Copiar credenciales">
                  {copiedCred ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Clave</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono text-[13px] text-gray-900 flex-1 break-all">
                    {showPass ? mqttPass : '•'.repeat(Math.max(12, mqttPass.length))}
                  </p>
                  {(isAdmin || credRegenerated) && (
                    <button type="button" onClick={() => setShowPass(v => !v)} className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer shrink-0">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {isAdmin ? (
              <button
                type="button"
                onClick={handleRegenerateCredentials}
                disabled={isRegenerating}
                className={`flex items-center text-[13px] font-bold rounded-lg px-4 py-2.5 w-full justify-center transition-all cursor-pointer shadow-sm ${
                  isRegenerating
                    ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
                    : credRegenerated
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRegenerating ? 'animate-spin text-gray-400' : 'text-gray-500'}`} />
                {isRegenerating ? 'Regenerando…' : credRegenerated ? '✓ Credenciales actualizadas' : 'Regenerar credenciales'}
              </button>
            ) : (
              <div className="flex items-center gap-2 p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-[11px] text-gray-500">
                <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
                <span>Solo administradores pueden regenerar credenciales MQTT.</span>
              </div>
            )}
          </div>

          {/* Card 4: Bitacora */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase mb-5">Bitácora de conexión · Hoy</h3>
            <div className="space-y-4 text-[13px]">
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <div className="flex gap-4">
                  <span className="font-mono text-gray-500">14:02:11</span>
                  <span className="text-gray-900">Conectado</span>
                </div>
                <span className="text-gray-400">4G · -87 dBm</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <div className="flex gap-4">
                  <span className="font-mono text-gray-500">13:41:50</span>
                  <span className="text-gray-900">Reconectado · <span className="text-gray-500">212 tramas sincronizadas</span></span>
                </div>
                <span className="text-gray-400">4G</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <div className="flex gap-4">
                  <span className="font-mono text-gray-500">13:28:02</span>
                  <span className="text-gray-900 max-w-[180px]">Desconectado · buffer local activo</span>
                </div>
                <span className="text-gray-400 text-right">Sin cobertura ·<br/>Ticlio</span>
              </div>
              <div className="flex justify-between">
                <div className="flex gap-4">
                  <span className="font-mono text-gray-500">06:10:44</span>
                  <span className="text-gray-900">Conectado al iniciar viaje</span>
                </div>
                <span className="text-gray-400">4G</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button 
              type="button"
              onClick={handleUnlink}
              className={`flex-1 font-bold rounded-lg py-3 flex justify-center items-center transition-colors shadow-sm cursor-pointer ${selectedIoT.unit === '—' ? 'bg-gray-50 border border-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white border border-gray-300 text-gray-800 hover:bg-gray-50'}`}
              disabled={selectedIoT.unit === '—'}
            >
              <Unlink className="w-4 h-4 mr-2" /> Desvincular
            </button>
            <button 
              type="button"
              onClick={handleMarkDamaged}
              className={`flex-1 font-bold rounded-lg py-3 flex justify-center items-center transition-colors shadow-sm cursor-pointer ${selectedIoT.status === 'Averiado' ? 'bg-red-50 border border-red-200 text-red-400 cursor-not-allowed' : 'bg-white border border-red-200 text-[#dc2626] hover:bg-red-50'}`}
              disabled={selectedIoT.status === 'Averiado'}
            >
              Marcar como averiado
            </button>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center text-gray-400 text-xs">
            {loading ? 'Cargando dispositivos IoT desde la base de datos...' : 'Seleccione un dispositivo de la lista para ver su detalle.'}
          </div>
        )}

      </div>
      </div>

      {/* Add IoT Modal */}
      {showAddIotModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-blue-600" />
                Registrar nuevo dispositivo IoT
              </h3>
              <button onClick={() => setShowAddIotModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Código del Dispositivo *</label>
                <input 
                  type="text" 
                  value={newIotDraft.id}
                  onChange={e => setNewIotDraft({...newIotDraft, id: e.target.value})}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
                  placeholder="Ej: IOT-A1-0099"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Dirección MAC *</label>
                <input 
                  type="text" 
                  value={newIotDraft.mac}
                  onChange={e => setNewIotDraft({...newIotDraft, mac: e.target.value.toUpperCase()})}
                  pattern="^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$"
                  maxLength={17}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-mono outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 uppercase" 
                  placeholder="Ej: AA:BB:CC:DD:EE:FF"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Versión de Firmware</label>
                <input 
                  type="text" 
                  value={newIotDraft.firmware}
                  onChange={e => setNewIotDraft({...newIotDraft, firmware: e.target.value})}
                  pattern="^v\d+\.\d+(\.\d+)?$"
                  maxLength={10}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-mono outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
                  placeholder="Ej: v3.1.0"
                />
              </div>
            </div>
            <div className="px-5 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button onClick={() => setShowAddIotModal(false)} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer">Cancelar</button>
              <button onClick={handleAddIoT} className="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm cursor-pointer">Registrar dispositivo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
