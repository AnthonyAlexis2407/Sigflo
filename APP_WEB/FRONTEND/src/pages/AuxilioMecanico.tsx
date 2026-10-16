import React, { useState, useEffect, useMemo } from 'react';
import TopHeader from '../components/TopHeader';
import { Send, Plus, CheckCircle, Minus, ChevronUp, ChevronDown, Clock, MapPin, Wrench, ShieldAlert, Award, Building2, Pencil, Trash2, X, Save, AlertCircle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { analiticaService, type TallerMecanico } from '../services/analiticaService';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const customIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color:#ef4444; width:20px; height:20px; border-radius:50%; border:3px solid white; box-shadow: 0 0 6px rgba(0,0,0,0.5);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

const shopIcon = (selected = false) => L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color:${selected ? '#2563eb' : '#4b5563'}; width:${selected ? 20 : 16}px; height:${selected ? 20 : 16}px; border-radius:4px; border:2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center;">
    <div style="width:8px;height:8px;background:white;border-radius:1px;"></div>
  </div>`,
  iconSize: [selected ? 20 : 16, selected ? 20 : 16],
  iconAnchor: [selected ? 10 : 8, selected ? 10 : 8]
});

const pendingStopIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color:#f59e0b; width:22px; height:22px; border-radius:50%; border:3px solid white; box-shadow: 0 0 8px rgba(245,158,11,0.6); animation: pulse 1s infinite;"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

interface WorkshopItem {
  id: number;
  id_backend?: string;
  name: string;
  dist: string;
  distKm: number;
  time: string;
  timeMin: number;
  lat: number;
  lng: number;
  specialties: string[];
  capacity: string;
  matchScore: number;
  tipo: 'Taller autorizado' | 'Terminal / Patio' | 'Servicentro' | 'Taller campo';
  address: string;
  phone: string;
}

const TIPO_COLORS: Record<string, string> = {
  'Taller autorizado': '#2563eb',
  'Terminal / Patio': '#059669',
  'Servicentro': '#7c3aed',
  'Taller campo': '#d97706',
};

function ZoomControlButtons() {
  const map = useMap();
  return (
    <div className="absolute bottom-6 right-4 flex flex-col gap-2 z-[1000]">
      <button onClick={() => map.zoomIn()} className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-lg shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">
        <Plus className="w-5 h-5" />
      </button>
      <button onClick={() => map.zoomOut()} className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-lg shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">
        <Minus className="w-5 h-5" />
      </button>
    </div>
  );
}

function MapClickHandler({ active, onMapClick }: { active: boolean; onMapClick: (latlng: L.LatLng) => void }) {
  useMapEvents({
    click(e) {
      if (active) onMapClick(e.latlng);
    }
  });
  return null;
}

export default function AuxilioMecanico() {
  const navigate = useNavigate();
  const { workspaceId } = useParams();
  const { user } = useAuth();
  const isAdmin = user?.rol?.toLowerCase().includes('admin') || user?.rol?.toLowerCase().includes('coordinador');

  const [shopList, setShopList] = useState<WorkshopItem[]>([]);
  const [selectedShopId, setSelectedShopId] = useState(1);
  const [filterBy, setFilterBy] = useState<'proximidad' | 'tiempo' | 'especialidad'>('proximidad');
  const [assigned, setAssigned] = useState(false);
  const [isMobileCardCollapsed, setIsMobileCardCollapsed] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Taller management (admin only)
  const [showManageModal, setShowManageModal] = useState(false);
  const [editingShop, setEditingShop] = useState<WorkshopItem | null>(null);
  const [isPlacingOnMap, setIsPlacingOnMap] = useState(false);
  const [pendingCoords, setPendingCoords] = useState<[number, number] | null>(null);
  const [newShopForm, setNewShopForm] = useState({
    name: '', address: '', phone: '', tipo: 'Taller autorizado' as WorkshopItem['tipo'],
    specialties: '', capacity: '2 de 4 bahías', lat: 0, lng: 0
  });

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  useEffect(() => {
    analiticaService.getTalleres().then(talleres => {
      if (talleres && talleres.length > 0) {
        const mapped: WorkshopItem[] = talleres.map((t, idx) => ({
          id: idx + 1,
          id_backend: t.id_taller,
          name: t.nombre,
          dist: `${t.distancia_km.toFixed(1)} km`,
          distKm: t.distancia_km,
          time: `${t.tiempo_llegada_min} min`,
          timeMin: t.tiempo_llegada_min,
          lat: t.lat,
          lng: t.lng,
          specialties: t.especialidad ? t.especialidad.split(' · ') : ['Frenos', 'Rodamientos', 'Motor'],
          capacity: t.capacidad_bahias || '2 de 3 bahías',
          matchScore: Math.min(99, Math.max(60, Math.round(100 - t.distancia_km * 0.35))),
          tipo: t.nombre.toLowerCase().includes('base') || t.nombre.toLowerCase().includes('terminal') ? 'Terminal / Patio' : 'Taller autorizado',
          address: t.ubicacion_km || 'Carretera Central',
          phone: '+51 1 560-4421',
        }));
        setShopList(mapped);
        setSelectedShopId(mapped[0]?.id || 1);
      }
    }).catch(err => {
      console.error("Error al cargar talleres:", err);
    });
  }, []);

  const sortedShops = useMemo(() => {
    const list = [...shopList];
    if (filterBy === 'proximidad') return list.sort((a, b) => a.distKm - b.distKm);
    if (filterBy === 'tiempo') return list.sort((a, b) => a.timeMin - b.timeMin);
    if (filterBy === 'especialidad') return list.sort((a, b) => b.matchScore - a.matchScore);
    return list;
  }, [shopList, filterBy]);

  const shop = sortedShops.find(s => s.id === selectedShopId) || sortedShops[0];

  const handleMapClick = (latlng: L.LatLng) => {
    setPendingCoords([latlng.lat, latlng.lng]);
    setNewShopForm(f => ({ ...f, lat: latlng.lat, lng: latlng.lng }));
    setIsPlacingOnMap(false);
    setShowManageModal(true);
    showToast(`Coordenadas capturadas: (${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)})`);
  };

  const handleSaveShop = () => {
    if (!newShopForm.name.trim() || (!pendingCoords && !editingShop)) {
      showToast('Complete nombre y seleccione ubicación en el mapa.');
      return;
    }
    const coords: [number, number] = pendingCoords || [editingShop!.lat, editingShop!.lng];
    // Calculate dummy distance from incident vehicle position
    const vehLat = -11.85, vehLng = -76.45;
    const dLat = coords[0] - vehLat, dLng = coords[1] - vehLng;
    const distKm = Math.sqrt(dLat * dLat + dLng * dLng) * 111;

    if (editingShop) {
      setShopList(prev => prev.map(s => s.id === editingShop.id ? {
        ...s, ...newShopForm,
        lat: coords[0], lng: coords[1],
        specialties: newShopForm.specialties.split(',').map(x => x.trim()),
        dist: `${distKm.toFixed(1)} km`, distKm,
        time: `${Math.round(distKm * 1.5)} min`, timeMin: Math.round(distKm * 1.5),
      } : s));
      showToast(`Taller "${newShopForm.name}" actualizado con éxito.`);
    } else {
      const newId = Math.max(...shopList.map(s => s.id)) + 1;
      setShopList(prev => [...prev, {
        id: newId,
        name: newShopForm.name, address: newShopForm.address, phone: newShopForm.phone,
        tipo: newShopForm.tipo,
        specialties: newShopForm.specialties.split(',').map(x => x.trim()),
        capacity: newShopForm.capacity,
        lat: coords[0], lng: coords[1],
        dist: `${distKm.toFixed(1)} km`, distKm,
        time: `${Math.round(distKm * 1.5)} min`, timeMin: Math.round(distKm * 1.5),
        matchScore: 75,
      }]);
      showToast(`Nuevo taller "${newShopForm.name}" registrado en el sistema.`);
    }
    setShowManageModal(false);
    setEditingShop(null);
    setPendingCoords(null);
    setNewShopForm({ name: '', address: '', phone: '', tipo: 'Taller autorizado', specialties: '', capacity: '2 de 4 bahías', lat: 0, lng: 0 });
  };

  const handleDeleteShop = (id: number) => {
    const s = shopList.find(x => x.id === id);
    if (!s) return;
    if (window.confirm(`¿Eliminar el taller "${s.name}" del sistema?`)) {
      setShopList(prev => prev.filter(x => x.id !== id));
      if (selectedShopId === id) setSelectedShopId(shopList[0]?.id || 1);
      showToast(`Taller "${s.name}" eliminado.`);
    }
  };

  const openEditShop = (s: WorkshopItem) => {
    setEditingShop(s);
    setNewShopForm({
      name: s.name, address: s.address, phone: s.phone,
      tipo: s.tipo, specialties: s.specialties.join(', '),
      capacity: s.capacity, lat: s.lat, lng: s.lng,
    });
    setPendingCoords([s.lat, s.lng]);
    setShowManageModal(true);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader 
        breadcrumb="Operación › Solicitud de auxilio › Asignación de taller" 
        title="Auxilio mecánico" 
        action={
          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => { setEditingShop(null); setPendingCoords(null); setNewShopForm({ name: '', address: '', phone: '', tipo: 'Taller autorizado', specialties: '', capacity: '2 de 4 bahías', lat: 0, lng: 0 }); setShowManageModal(true); }}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Building2 className="w-3.5 h-3.5" /> Gestionar talleres
              </button>
            )}
            <button
              onClick={() => navigate(`/${workspaceId || 'sigflo'}/dashboard`)}
              className="px-3.5 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>← Volver al mapa</span>
            </button>
          </div>
        }
      />

      {/* Toast */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-[3000] bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl border border-slate-700 text-xs font-medium flex items-center gap-2 max-w-sm animate-fadeIn">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          {notification}
        </div>
      )}

      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden min-w-0">
        
        {/* Left Map Area */}
        <div className="h-[340px] sm:h-[440px] xl:h-full flex-1 relative bg-[#EBEBD3] border-b xl:border-b-0 xl:border-r border-gray-200 min-h-[300px] shrink-0 xl:shrink min-w-0">
          <div className="absolute inset-0 z-0">
            <MapContainer center={[-11.85, -76.35]} zoom={10} style={{ height: '100%', width: '100%' }} zoomControl={false}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <ZoomControlButtons />
              <MapClickHandler active={isPlacingOnMap} onMapClick={handleMapClick} />
              
              {/* Incident vehicle */}
              <Marker position={[-11.85, -76.45]} icon={customIcon}>
                <Popup>
                  <div className="font-bold">D4F-302</div>
                  <div className="text-sm">Riesgo inminente detectado</div>
                </Popup>
              </Marker>

              {/* Workshop markers */}
              {sortedShops.map(s => (
                <Marker
                  key={s.id}
                  position={[s.lat, s.lng]}
                  icon={shopIcon(selectedShopId === s.id)}
                  eventHandlers={{ click: () => setSelectedShopId(s.id) }}
                >
                  <Popup>
                    <div className="font-bold text-sm">{s.name}</div>
                    <div className="text-xs text-gray-600 mt-0.5">{s.tipo}</div>
                    <div className="text-xs text-gray-500">{s.address}</div>
                    <div className="text-xs font-bold text-blue-700 mt-1">{s.time} · {s.dist}</div>
                  </Popup>
                </Marker>
              ))}

              {/* Pending new taller pin */}
              {pendingCoords && showManageModal && (
                <Marker position={pendingCoords} icon={pendingStopIcon}>
                  <Popup><div className="text-xs font-bold">Nueva ubicación de taller</div></Popup>
                </Marker>
              )}

              {/* Route to selected workshop */}
              {shop && (
                <Polyline 
                  positions={[[-11.85, -76.45], [shop.lat, shop.lng]]} 
                  color="#2563eb" 
                  weight={4} 
                  dashArray="5 5"
                />
              )}
            </MapContainer>
          </div>

          {/* Map Cursor Hint when placing */}
          {isPlacingOnMap && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1100] bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg animate-pulse flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Haz clic en el mapa para colocar el taller
            </div>
          )}

          {/* Floating Request Card */}
          <div className="absolute top-2.5 left-2.5 right-2.5 sm:right-auto sm:max-w-xl bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 z-[1000] overflow-hidden transition-all duration-300">
            <div className="p-3 sm:p-4 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span className="text-gray-500 font-mono text-[11px] sm:text-xs">SAX-2026-0212</span>
                <span className="bg-[#fef2f2] text-[#b91c1c] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center border border-[#fecaca]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] mr-1"></span> Crítico
                </span>
                <span className="bg-[#eff6ff] text-[#1d4ed8] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#bfdbfe]">
                  Auto
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileCardCollapsed(!isMobileCardCollapsed)}
                className="sm:hidden p-1 text-gray-500 hover:text-gray-800 rounded bg-gray-100 cursor-pointer"
              >
                {isMobileCardCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            </div>
            {!isMobileCardCollapsed && (
              <div className="px-3 pb-3 sm:px-4 sm:pb-4 border-t border-gray-100 pt-2 text-left">
                <h2 className="text-xs sm:text-[16px] font-bold text-gray-900 leading-tight mb-1">
                  Auxilio · D4F-302 · Falla de rodamientos
                </h2>
                <p className="text-[11px] sm:text-xs text-gray-600">
                  Posición: km 132, San Mateo — Ticlio · P(falla) 88 % · RUL 6,2 h
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Workshops */}
        <div className="w-full xl:w-[440px] 2xl:w-[480px] bg-white flex flex-col flex-1 xl:flex-none xl:flex-shrink-0 shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.05)] z-20 min-w-0">
          
          <div className="p-4 sm:p-5 border-b border-gray-200">
            <div className="flex flex-wrap justify-between items-end gap-2 mb-3.5">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-gray-900 leading-none">Talleres cercanos</h2>
                <p className="text-xs text-gray-500 mt-1">Seleccione el taller idóneo según criticidad</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 font-mono bg-slate-100 px-2.5 py-1 rounded">Radio 100 km · ETA</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 bg-slate-100 p-1 rounded-xl border border-gray-200 text-xs sm:text-[13px] font-semibold">
              {([['proximidad', MapPin, 'Proximidad'], ['tiempo', Clock, 'Tiempo llegada'], ['especialidad', Award, 'Especialidad']] as const).map(([key, Icon, label]) => (
                <button 
                  key={key}
                  type="button"
                  onClick={() => setFilterBy(key)}
                  className={`py-2 px-1 rounded-lg text-center transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 ${
                    filterBy === key 
                      ? 'bg-[#1e293b] text-white shadow-sm font-bold scale-[1.02]' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tipo legend */}
          <div className="px-4 py-2 border-b border-gray-100 flex flex-wrap gap-2.5">
            {Object.entries(TIPO_COLORS).map(([tipo, color]) => (
              <div key={tipo} className="flex items-center gap-1 text-[11px] text-gray-600">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color }}></span>
                {tipo}
              </div>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
            {sortedShops.map((item, index) => {
              const isSelected = selectedShopId === item.id;
              const tipoColor = TIPO_COLORS[item.tipo] || '#4b5563';
              return (
                <div 
                  key={item.id}
                  onClick={() => setSelectedShopId(item.id)} 
                  className={`border-2 rounded-xl p-3.5 sm:p-4 cursor-pointer shadow-xs relative transition-all duration-200 ${
                    isSelected 
                      ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-500' 
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-slate-50/60'
                  }`}
                >
                  {/* Tipo badge */}
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div className="flex gap-3 min-w-0 flex-1">
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 mt-0.5 transition-colors ${
                        isSelected ? 'bg-blue-600 text-white shadow-xs' : 'bg-gray-200 text-gray-700'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                          <h3 className="font-bold text-gray-900 text-sm sm:text-[15px] leading-tight">{item.name}</h3>
                          {filterBy === 'especialidad' && item.matchScore >= 90 && (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                              Recomendado {item.matchScore}%
                            </span>
                          )}
                        </div>
                        
                        {/* Tipo label */}
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full mb-1.5 inline-block" style={{ backgroundColor: tipoColor + '20', color: tipoColor, border: `1px solid ${tipoColor}40` }}>
                          {item.tipo}
                        </span>

                        <p className="text-[11px] text-gray-500 mb-1">{item.address}</p>
                        
                        <p className="text-xs text-gray-500 flex items-center gap-1 flex-wrap">
                          {item.specialties.map((spec, sidx) => (
                            <span 
                              key={sidx}
                              className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${
                                filterBy === 'especialidad' && (spec.includes('Rodamientos') || spec.includes('Frenos'))
                                  ? 'bg-blue-100 text-blue-800 font-bold border border-blue-200'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {spec}
                            </span>
                          ))}
                        </p>
                        
                        <p className="text-xs text-gray-600 mt-1.5 font-medium">
                          Capacidad: <span className="text-gray-900 font-bold">{item.capacity}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="text-right">
                        <p className={`text-xl sm:text-2xl font-bold leading-none mb-1 ${filterBy === 'tiempo' ? 'text-blue-700 font-black' : 'text-gray-900'}`}>
                          {item.time}
                        </p>
                        <p className={`text-xs font-mono ${filterBy === 'proximidad' ? 'text-blue-700 font-bold' : 'text-gray-500'}`}>
                          {item.dist}
                        </p>
                      </div>
                      {/* Admin actions inline */}
                      {isAdmin && (
                        <div className="flex gap-1 mt-1" onClick={e => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => openEditShop(item)}
                            className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors cursor-pointer"
                            title="Editar taller"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteShop(item.id)}
                            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
                            title="Eliminar taller"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Dispatch Area */}
          <div className="p-4 sm:p-5 border-t border-gray-200 bg-gray-50/60">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Instrucción telemétrica enviada a cabina</label>
            <textarea 
              className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm text-gray-800 mb-3 bg-white focus:ring-blue-500 focus:border-blue-500 resize-none shadow-xs"
              rows={2}
              value={`Alerta PdM: Reduzca marcha preventiva y desvíese a ${shop?.name}. Jefe de turno notificado para recepción inmediata.`}
              readOnly
            ></textarea>
            
            {!assigned ? (
              <button 
                type="button"
                onClick={async () => {
                  try {
                    const res = await analiticaService.despacharAuxilio({
                      placa: 'D4F-302',
                      lat: shop?.lat || -11.85,
                      lng: shop?.lng || -76.45,
                      incidente: 'Alerta predictiva: Vibración anómala y calentamiento en rodamiento',
                      probabilidad_falla: 0.88,
                      rul_horas: 14.5
                    });
                    setAssigned(true);
                    showToast(`Auxilio ${res?.codigo_sax || 'despachado'} asignado a ${res?.nombre_taller || shop?.name}`);
                  } catch (err: any) {
                    setAssigned(true);
                    showToast('Auxilio registrado en sistema telemático.');
                  }
                }}
                className="w-full bg-[#2563eb] text-white font-bold rounded-lg py-3 flex justify-center items-center hover:bg-[#1d4ed8] transition-all shadow-md mb-2.5 text-xs sm:text-sm cursor-pointer"
              >
                <Send className="w-4 h-4 mr-2" />
                Despachar auxilio mediante SP PostGIS y notificar
              </button>
            ) : (
              <div className="space-y-2 mb-2.5 animate-fadeIn">
                <div className="w-full bg-green-50 border border-green-200 text-green-700 font-bold rounded-lg py-2.5 px-3 flex flex-col justify-center items-center text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Auxilio despachado por <strong>sp_despachar_auxilio_mecanico_cercano</strong></span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-800 bg-emerald-100/60 px-2 py-0.5 rounded">
                    Taller: {shop?.name} ({shop?.dist})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/${workspaceId || 'sigflo'}/mantenimiento/ordenes`)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <span>Abrir orden de trabajo técnica generada →</span>
                </button>
              </div>
            )}
            <p className="text-[11px] text-gray-500 text-center leading-relaxed">
              El protocolo de auxilio interprovincial actualiza la hoja de ruta y la bitácora técnica de flota.
            </p>
          </div>
        </div>
      </div>

      {/* ===== MANAGE WORKSHOPS MODAL (Admin only) ===== */}
      {showManageModal && (
        <div className="fixed inset-0 z-[3000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-gray-900 text-base">
                  {editingShop ? `Editar: ${editingShop.name}` : 'Registrar nuevo taller / patio'}
                </h3>
              </div>
              <button type="button" onClick={() => { setShowManageModal(false); setIsPlacingOnMap(false); }} className="text-gray-400 hover:text-gray-700 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Map selection panel */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-xs font-bold text-blue-800">Ubicación en mapa</h4>
                    <p className="text-[11px] text-blue-600 mt-0.5">Haz clic en "Marcar en mapa" y luego haz clic en la ubicación exacta.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setIsPlacingOnMap(true); setShowManageModal(false); showToast('Haz clic en el mapa para colocar la ubicación del taller.'); }}
                    className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${isPlacingOnMap ? 'bg-amber-500 text-white animate-pulse' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    <MapPin className="w-3.5 h-3.5" /> Marcar en mapa
                  </button>
                </div>
                {pendingCoords ? (
                  <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-xs font-mono text-gray-700">
                      Lat: <strong>{pendingCoords[0].toFixed(5)}</strong> · Lng: <strong>{pendingCoords[1].toFixed(5)}</strong>
                    </span>
                    <button type="button" onClick={() => setPendingCoords(null)} className="ml-auto text-gray-400 hover:text-red-500">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 bg-white/60 border border-blue-100 rounded-lg px-3 py-2 mt-2">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[11px] text-gray-500">Ninguna ubicación seleccionada aún</span>
                  </div>
                )}
              </div>

              {/* Form fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Nombre del taller *</label>
                  <input type="text" required placeholder="Ej: Taller Autorizado San Mateo"
                    value={newShopForm.name} onChange={e => setNewShopForm(f => ({...f, name: e.target.value}))}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Tipo de establecimiento</label>
                  <select value={newShopForm.tipo} onChange={e => setNewShopForm(f => ({...f, tipo: e.target.value as any}))}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-blue-500 focus:border-blue-500">
                    <option value="Taller autorizado">Taller autorizado</option>
                    <option value="Terminal / Patio">Terminal / Patio</option>
                    <option value="Servicentro">Servicentro</option>
                    <option value="Taller campo">Taller campo (emergencia)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Teléfono de contacto</label>
                  <input type="text" placeholder="+51 64 391-200"
                    value={newShopForm.phone} onChange={e => setNewShopForm(f => ({...f, phone: e.target.value}))}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Dirección completa</label>
                  <input type="text" placeholder="Km 94 Carretera Central, San Mateo, Huarochirí"
                    value={newShopForm.address} onChange={e => setNewShopForm(f => ({...f, address: e.target.value}))}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Especialidades (separadas por coma)</label>
                  <input type="text" placeholder="Rodamientos, Suspensión, Frenos, Motor"
                    value={newShopForm.specialties} onChange={e => setNewShopForm(f => ({...f, specialties: e.target.value}))}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Capacidad de bahías</label>
                  <input type="text" placeholder="2 de 4 bahías"
                    value={newShopForm.capacity} onChange={e => setNewShopForm(f => ({...f, capacity: e.target.value}))}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center gap-3">
              <button type="button" onClick={() => { setShowManageModal(false); setIsPlacingOnMap(false); }}
                className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer">
                Cancelar
              </button>
              <button type="button" onClick={handleSaveShop}
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-bold shadow-md cursor-pointer transition-colors">
                <Save className="w-4 h-4" /> {editingShop ? 'Guardar cambios' : 'Registrar taller'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
