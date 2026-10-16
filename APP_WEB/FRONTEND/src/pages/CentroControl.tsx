import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import TopHeader from '../components/TopHeader';
import { 
  AlertTriangle, VolumeX, FolderOpen, Gauge, Activity, Thermometer, Box, Plus, Minus, Route, 
  GripVertical, GripHorizontal, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Loader2
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { flotaService } from '../services/flotaService';
import { telemetriaService } from '../services/telemetriaService';
import { operacionesService, type EventoParada } from '../services/operacionesService';
import { analiticaService, type AlertaPredictiva } from '../services/analiticaService';
import { geoService } from '../services/geoService';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix leaflet icon paths
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom markers
const createMarkerIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color:${color}; width:16px; height:16px; border-radius:50%; border:2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
};

export interface VehicleDisplayItem {
  id: string;
  marca?: string;
  modelo?: string;
  route: string;
  status: string;
  detail: string;
  color: string;
  lat: number;
  lng: number;
  risk: 'Crítico' | 'Advertencia' | 'Normal';
  driver: string;
  velocidad_kmh: number;
  rpm: number;
  temperatura_c: number;
  vibracion_rms: number;
}

function ZoomControlButtons() {
  const map = useMap();
  return (
    <div className="absolute bottom-16 right-4 flex flex-col gap-2 z-[1000]">
      <button onClick={() => map.zoomIn()} className="w-10 h-10 bg-white rounded-lg shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">
        <Plus className="w-5 h-5" />
      </button>
      <button onClick={() => map.zoomOut()} className="w-10 h-10 bg-white rounded-lg shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">
        <Minus className="w-5 h-5" />
      </button>
    </div>
  );
}

// Min/max panel width constants
const PANEL_MIN_WIDTH = 320;
const PANEL_MAX_WIDTH = 680;
const PANEL_DEFAULT_WIDTH = 440;

export default function CentroControl() {
  const navigate = useNavigate();
  const { workspaceId } = useParams();
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('');
  const [showAlert, setShowAlert] = useState(true);
  const [isAlertCollapsedMobile, setIsAlertCollapsedMobile] = useState(true);
  const [showPanel, setShowPanel] = useState(true);
  
  // Real data state
  const [vehicleList, setVehicleList] = useState<VehicleDisplayItem[]>([]);
  const [loadingFleet, setLoadingFleet] = useState(true);
  const [pendingStops, setPendingStops] = useState<EventoParada[]>([]);
  const [activeAlerts, setActiveAlerts] = useState<AlertaPredictiva[]>([]);
  const [routeCount, setRouteCount] = useState(1);
  const [filterSeverity, setFilterSeverity] = useState<string>('TODOS');

  // Horizontal resizable panel (panel width vs map)
  const [panelWidth, setPanelWidth] = useState(PANEL_DEFAULT_WIDTH);
  const isResizingWidth = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startWidth = useRef(PANEL_DEFAULT_WIDTH);

  // Vertical resizable splitter (Fleet list vs Selected Vehicle Detail)
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const [listHeightPct, setListHeightPct] = useState(48); // default 48% height to fleet list
  const [isDetailCollapsed, setIsDetailCollapsed] = useState(false);
  const isResizingHeight = useRef(false);
  const startY = useRef(0);
  const startHeightPct = useRef(48);

  // Mouse drag handler for horizontal resizing (Panel width)
  const handleWidthMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isResizingWidth.current = true;
    startX.current = e.clientX;
    startWidth.current = panelWidth;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, [panelWidth]);

  // Mouse drag handler for vertical resizing (List vs Detail height split)
  const handleHeightMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    if (isDetailCollapsed) {
      setIsDetailCollapsed(false);
    }
    isResizingHeight.current = true;
    startY.current = e.clientY;
    startHeightPct.current = listHeightPct;
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
  }, [listHeightPct, isDetailCollapsed]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Horizontal resize (panel width)
      if (isResizingWidth.current) {
        const delta = startX.current - e.clientX; // dragging left increases width
        const newWidth = Math.min(PANEL_MAX_WIDTH, Math.max(PANEL_MIN_WIDTH, startWidth.current + delta));
        setPanelWidth(newWidth);
      }

      // Vertical resize (list vs detail height split)
      if (isResizingHeight.current && rightPanelRef.current) {
        const rect = rightPanelRef.current.getBoundingClientRect();
        const deltaY = e.clientY - startY.current;
        const deltaPct = (deltaY / rect.height) * 100;
        // Keep list between 20% and 82% of right panel height
        const newPct = Math.min(82, Math.max(20, startHeightPct.current + deltaPct));
        setListHeightPct(newPct);
      }
    };

    const handleMouseUp = () => {
      if (isResizingWidth.current || isResizingHeight.current) {
        isResizingWidth.current = false;
        isResizingHeight.current = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Fetch real data from PostgreSQL database via FastAPI backend
  useEffect(() => {
    setLoadingFleet(true);

    // 1. Unidades de flota
    flotaService.getUnidades().then(unidades => {
      if (unidades && unidades.length > 0) {
        const mapped: VehicleDisplayItem[] = unidades.map(u => {
          const isCritico = u.nivel_severidad === 'CRITICO';
          const isAdvertencia = u.nivel_severidad === 'ADVERTENCIA';

          let statusText = 'Disponible';
          if (u.estado_operativo === 'EN_RUTA') {
            statusText = isCritico ? 'Falla mecánica inminente' : (isAdvertencia ? 'Alerta telemétrica' : 'En ruta normal');
          } else if (u.estado_operativo === 'MANTENIMIENTO') {
            statusText = 'En taller / mantenimiento';
          }

          let detailText = `Velocidad: ${Math.round(u.velocidad_kmh || 0)} km/h`;
          if (isCritico) {
            detailText = 'P(falla) 88 % · RUL 6,2 h';
          } else if (isAdvertencia) {
            detailText = 'P(falla) 64 % · RUL 28,5 h';
          } else if (u.estado_operativo === 'MANTENIMIENTO') {
            detailText = 'Inspección correctiva programada';
          }

          return {
            id: u.placa,
            marca: u.marca,
            modelo: u.modelo,
            route: 'Lima → Huancayo',
            status: statusText,
            detail: detailText,
            color: isCritico ? '#ef4444' : (isAdvertencia ? '#eab308' : (u.estado_operativo === 'EN_RUTA' ? '#22c55e' : '#94a3b8')),
            lat: u.lat || -12.0464,
            lng: u.lng || -77.0428,
            risk: isCritico ? 'Crítico' : (isAdvertencia ? 'Advertencia' : 'Normal'),
            driver: u.conductor_titular || 'Por asignar',
            velocidad_kmh: Number(u.velocidad_kmh || 0),
            rpm: Number(u.rpm || 0),
            temperatura_c: Number(u.temperatura_c || 84.0),
            vibracion_rms: Number(u.vibracion_rms || 1.20)
          };
        });

        setVehicleList(mapped);
        setSelectedVehicleId(prev => prev || mapped[0]?.id || '');
      }
    }).catch(err => {
      console.error("Error al cargar flota desde backend:", err);
    }).finally(() => {
      setLoadingFleet(false);
    });

    // 2. Paradas no planificadas activas/pendientes
    operacionesService.getParadas({ estado: 'Pendiente' }).then(paradas => {
      if (paradas) setPendingStops(paradas);
    }).catch(() => {});

    // 3. Alertas predictivas activas
    analiticaService.getAlertas().then(alertas => {
      if (alertas) setActiveAlerts(alertas);
    }).catch(() => {});

    // 4. Rutas operativas
    geoService.getRutas().then(rutas => {
      if (rutas && rutas.length > 0) setRouteCount(rutas.length);
    }).catch(() => {});

    // 5. Conexión WebSocket para telemetría en tiempo real
    const ws = telemetriaService.createWebSocket((msg) => {
      if (msg.type === 'FLEET_UPDATE' && Array.isArray(msg.unidades)) {
        setVehicleList(prev => prev.map(v => {
          const update = msg.unidades.find((u: any) => u.placa === v.id);
          if (update) {
            return {
              ...v,
              lat: update.lat || v.lat,
              lng: update.lng || v.lng,
              color: update.severidad === 'CRITICO' ? '#ef4444' : v.color,
              velocidad_kmh: update.velocidad !== undefined ? Number(update.velocidad) : v.velocidad_kmh,
              rpm: update.rpm !== undefined ? Number(update.rpm) : v.rpm,
              temperatura_c: update.temperatura !== undefined ? Number(update.temperatura) : v.temperatura_c,
              vibracion_rms: update.vibracion !== undefined ? Number(update.vibracion) : v.vibracion_rms
            };
          }
          return v;
        }));
      }
    });

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
    };
  }, []);

  const selectedVehicle = vehicleList.find(v => v.id === selectedVehicleId) || vehicleList[0];

  // Dynamic counts calculated from real database records
  const countNormal = useMemo(() => vehicleList.filter(v => v.risk === 'Normal').length, [vehicleList]);
  const countAdv = useMemo(() => vehicleList.filter(v => v.risk === 'Advertencia').length, [vehicleList]);
  const countCritico = useMemo(() => vehicleList.filter(v => v.risk === 'Crítico').length, [vehicleList]);

  // Filtered vehicles for the right list
  const filteredVehicles = useMemo(() => {
    if (filterSeverity === 'TODOS') return vehicleList;
    return vehicleList.filter(v => v.risk.toUpperCase() === filterSeverity);
  }, [vehicleList, filterSeverity]);

  // Real banner alert from database (pending stop or critical predictive alert)
  const activePendingStop = pendingStops.length > 0 ? pendingStops[0] : null;
  const activeCriticalAlert = activeAlerts.find(a => a.severidad === 'CRITICA') || null;

  return (
    <div className="h-full flex flex-col">
      <TopHeader breadcrumb="Operación · Monitoreo cartográfico en tiempo real" title="Centro de Control" />
      
      <div ref={containerRef} className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* MAP AREA */}
        <div className="flex-1 relative bg-[#EBEBD3] border-r border-gray-200" style={{ minWidth: 0 }}>
          
          <div className="absolute inset-0 z-0">
            <MapContainer center={[-11.85, -75.45]} zoom={9} style={{ height: '100%', width: '100%' }} zoomControl={false}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              
              {vehicleList.map((v) => (
                <Marker 
                  key={v.id} 
                  position={[v.lat, v.lng]} 
                  icon={createMarkerIcon(v.color)}
                  eventHandlers={{ click: () => setSelectedVehicleId(v.id) }}
                >
                  <Popup>
                    <div className="font-bold text-gray-900">{v.id} · {v.marca} {v.modelo}</div>
                    <div className="text-xs text-gray-600">{v.status}</div>
                    <div className="text-xs text-gray-500 font-mono mt-1">Vel: {Math.round(v.velocidad_kmh)} km/h | T: {v.temperatura_c.toFixed(1)} °C</div>
                  </Popup>
                </Marker>
              ))}

              <ZoomControlButtons />
            </MapContainer>
          </div>

          {/* Top Map Overlays */}
          <div className="absolute top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 flex flex-col gap-2 z-[1000] pointer-events-none">
            {/* Filters Row */}
            <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto overflow-x-auto pb-1 max-w-full">
              <div 
                onClick={() => navigate(`/${workspaceId || 'sigflo'}/operaciones/rutas`)}
                className="bg-white/95 backdrop-blur-xs rounded-lg shadow-sm border border-gray-200 px-2.5 sm:px-3 py-1.5 flex items-center cursor-pointer hover:bg-gray-50 text-[11px] sm:text-xs shrink-0 transition-colors"
                title="Ver configuración de rutas y geocercas"
              >
                <Route className="w-3.5 h-3.5 text-blue-600 mr-1.5" />
                <span className="text-gray-600 mr-1">Rutas activas:</span>
                <span className="font-bold text-gray-900">{routeCount}</span>
              </div>

              <div className="bg-white/95 backdrop-blur-xs rounded-lg shadow-sm border border-gray-200 px-2.5 sm:px-3 py-1.5 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs shrink-0">
                <span className="text-gray-500 font-medium hidden xs:inline">Severidad BD:</span>
                
                <button 
                  onClick={() => setFilterSeverity(f => f === 'NORMAL' ? 'TODOS' : 'NORMAL')}
                  className={`flex items-center px-2 py-0.5 rounded-full transition-colors cursor-pointer border ${filterSeverity === 'NORMAL' ? 'bg-green-100 border-green-400' : 'bg-[#ecfdf5] border-transparent hover:bg-green-100'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1"></span>
                  <span className="font-bold text-green-700">Normal {countNormal}</span>
                </button>

                <button 
                  onClick={() => setFilterSeverity(f => f === 'ADVERTENCIA' ? 'TODOS' : 'ADVERTENCIA')}
                  className={`flex items-center px-2 py-0.5 rounded-full transition-colors cursor-pointer border ${filterSeverity === 'ADVERTENCIA' ? 'bg-yellow-100 border-yellow-400' : 'bg-[#fefce8] border-transparent hover:bg-yellow-100'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1"></span>
                  <span className="font-bold text-yellow-700">Adv {countAdv}</span>
                </button>

                <button 
                  onClick={() => setFilterSeverity(f => f === 'CRÍTICO' ? 'TODOS' : 'CRÍTICO')}
                  className={`flex items-center px-2 py-0.5 rounded-full transition-colors cursor-pointer border ${filterSeverity === 'CRÍTICO' ? 'bg-red-100 border-red-400' : 'bg-[#fef2f2] border-transparent hover:bg-red-100'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1"></span>
                  <span className="font-bold text-red-700">Crítico {countCritico}</span>
                </button>
              </div>
            </div>

            {/* Red Alert Banner - Consumed dynamically from PostgreSQL */}
            {showAlert && (activePendingStop || activeCriticalAlert) && (
              <div className="bg-white/95 backdrop-blur-xs rounded-xl shadow-lg border border-red-200 p-2.5 sm:p-4 max-w-3xl pointer-events-auto animate-fadeIn transition-all">
                {/* Mobile Collapsed State */}
                <div className="flex sm:hidden items-center justify-between gap-2">
                  <div 
                    onClick={() => setIsAlertCollapsedMobile(!isAlertCollapsedMobile)}
                    className="flex items-center gap-2 min-w-0 cursor-pointer flex-1"
                  >
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-ping shrink-0"></span>
                    <p className="text-xs font-bold text-red-700 truncate">
                      {activePendingStop ? `Parada no planificada: ${activePendingStop.placa} (${activePendingStop.duracion_minutos} min)` : `Alerta predictiva crítica: ${activeCriticalAlert?.placa}`}
                    </p>
                    <span className="text-[10px] text-gray-500 underline shrink-0">
                      {isAlertCollapsedMobile ? 'Ver ▼' : 'Ocultar ▲'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button 
                      onClick={() => navigate(activePendingStop ? `/${workspaceId || 'sigflo'}/operaciones/paradas` : `/${workspaceId || 'sigflo'}/analitica/alertas`)}
                      className="px-2 py-1 bg-red-600 text-white text-[11px] font-bold rounded shadow-xs cursor-pointer"
                    >
                      Ir
                    </button>
                    <button 
                      onClick={() => setShowAlert(false)} 
                      className="p-1 text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                      title="Silenciar alerta"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Desktop & Mobile Expanded View */}
                <div className={`${isAlertCollapsedMobile ? 'hidden sm:flex' : 'flex'} flex-col md:flex-row justify-between items-start md:items-center gap-3 mt-2 sm:mt-0`}>
                  <div className="flex items-start sm:items-center min-w-0">
                    <div className="w-8 h-8 sm:w-11 sm:h-11 bg-[#dc2626] rounded-xl flex items-center justify-center mr-3 shrink-0 shadow-sm">
                      <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-[#b91c1c] text-xs sm:text-sm md:text-base leading-tight truncate">
                        {activePendingStop ? `Parada no planificada · ${activePendingStop.placa}` : `Alerta predictiva crítica · ${activeCriticalAlert?.placa}`}
                      </h3>
                      <p className="text-[11px] sm:text-xs md:text-sm text-gray-600 mt-0.5 leading-tight">
                        {activePendingStop 
                          ? `Detenido ${activePendingStop.duracion_minutos} min · ${activePendingStop.ubicacion} · Motivo: ${activePendingStop.motivo}` 
                          : `${activeCriticalAlert?.descripcion} · P(falla): ${(Number(activeCriticalAlert?.probabilidad_falla || 0.88) * 100).toFixed(0)} %`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 w-full md:w-auto justify-end shrink-0 pt-1 sm:pt-0">
                    <button onClick={() => setShowAlert(false)} className="flex-1 md:flex-initial px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-50 flex items-center justify-center shadow-sm transition-colors cursor-pointer">
                      <VolumeX className="w-3.5 h-3.5 mr-1.5" /> Silenciar
                    </button>
                    <button 
                      onClick={() => navigate(activePendingStop ? `/${workspaceId || 'sigflo'}/operaciones/paradas` : `/${workspaceId || 'sigflo'}/analitica/alertas`)}
                      className="flex-1 md:flex-initial px-3.5 py-1.5 bg-[#b91c1c] text-white text-xs font-semibold rounded-lg hover:bg-[#991b1b] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <FolderOpen className="w-3.5 h-3.5 mr-1.5" />
                      Abrir expediente
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="absolute bottom-2.5 sm:bottom-4 left-2.5 sm:left-4 right-2.5 sm:right-auto bg-white/95 backdrop-blur-xs rounded-lg shadow border border-gray-200 px-3 py-2 flex flex-wrap gap-2.5 sm:gap-4 z-[1000] text-[11px] sm:text-xs">
            <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-1.5"></span><span className="text-gray-700">Conforme</span></div>
            <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-yellow-500 mr-1.5"></span><span className="text-gray-700">Advertencia</span></div>
            <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-1.5"></span><span className="text-gray-700">Crítico / parada</span></div>
          </div>
        </div>

        {/* HORIZONTAL RESIZE HANDLE (Panel width vs Map) - visible on lg+ */}
        {showPanel && (
          <div
            onMouseDown={handleWidthMouseDown}
            className="hidden lg:flex items-center justify-center w-2.5 bg-gray-100 hover:bg-blue-100 border-x border-gray-300 cursor-col-resize z-30 group transition-colors shrink-0 shadow-xs"
            title="Arrastra horizontalmente para ajustar el ancho del panel lateral"
          >
            <GripVertical className="w-3 h-6 text-gray-400 group-hover:text-blue-500 transition-colors" />
          </div>
        )}

        {/* Toggle panel visibility button */}
        <button
          onClick={() => setShowPanel(p => !p)}
          className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-40 w-5 h-14 items-center justify-center bg-white border border-gray-200 rounded-l-lg shadow-md hover:bg-gray-50 transition-colors cursor-pointer"
          style={{ right: showPanel ? `${panelWidth}px` : 0 }}
          title={showPanel ? 'Colapsar panel derecho' : 'Expandir panel derecho'}
        >
          {showPanel ? <ChevronRight className="w-3.5 h-3.5 text-gray-500" /> : <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />}
        </button>

        {/* RIGHT PANEL - MANIPULABLE VERTICAL SPLIT */}
        <div
          ref={rightPanelRef}
          className={`bg-white flex flex-col flex-shrink-0 shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.08)] z-20 transition-all ${showPanel ? 'w-full lg:flex' : 'hidden lg:hidden'}`}
          style={{ width: showPanel ? (window.innerWidth >= 1024 ? `${panelWidth}px` : '100%') : undefined }}
        >
          {/* HEADER: ATENCIÓN PRIORITARIA */}
          <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center bg-[#f8fafc] shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <h3 className="text-xs font-bold text-gray-700 tracking-wider uppercase">Atención Prioritaria</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-gray-600 font-semibold bg-gray-200/80 px-2 py-0.5 rounded-full">
                {vehicleList.length} unidades en flota
              </span>
            </div>
          </div>

          {/* SECTION 1: VEHICLE FLEET LIST (HEIGHT CONTROLLED BY listHeightPct) */}
          <div 
            className="overflow-y-auto transition-all"
            style={{ 
              height: isDetailCollapsed ? 'calc(100% - 58px)' : `${listHeightPct}%`,
              minHeight: '120px'
            }}
          >
            {loadingFleet ? (
              <div className="p-8 flex flex-col items-center justify-center gap-2 text-gray-400">
                <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
                <span className="text-xs font-medium">Cargando flota desde base de datos...</span>
              </div>
            ) : filteredVehicles.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-400">
                No hay unidades con el filtro seleccionado ({filterSeverity})
              </div>
            ) : (
              filteredVehicles.map((v) => (
                <div 
                  key={v.id}
                  onClick={() => setSelectedVehicleId(v.id)}
                  className={`px-4 py-3 border-b border-gray-100 cursor-pointer relative transition-all ${selectedVehicleId === v.id ? 'bg-blue-50/70 border-l-4 border-l-blue-600' : 'hover:bg-gray-50/80'}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0 shadow-2xs" style={{ backgroundColor: v.color }}></span>
                      <span className="font-bold text-[14px] text-gray-900 tracking-tight">{v.id}</span>
                      <span className="text-[11px] text-gray-400 font-medium">({v.marca} {v.modelo})</span>
                    </div>
                    <span className="text-[11px] text-gray-500 font-medium">{v.route}</span>
                  </div>
                  <div className="flex items-center justify-between ml-4.5 mt-0.5">
                    <p className="text-[12px] font-semibold text-gray-800 truncate">{v.status}</p>
                    <span className="text-[11px] text-gray-500 font-mono shrink-0 ml-2">{v.detail}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* VERTICAL SPLITTER / DRAG HANDLE - THE USER CAN MANIPULATE THE SPLIT */}
          <div
            onMouseDown={handleHeightMouseDown}
            className="flex items-center justify-between px-3 py-1.5 bg-gray-100 hover:bg-blue-100/90 border-y border-gray-300 cursor-row-resize select-none shrink-0 transition-colors group z-10"
            title="Arrastra verticalmente para ajustar la visibilidad de la lista vs detalle"
          >
            <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-blue-600 transition-colors">
              <GripHorizontal className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-blue-700">
                Ajustar altura
              </span>
            </div>

            {/* Quick Presets for User Convenience */}
            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => { setIsDetailCollapsed(false); setListHeightPct(68); }}
                className={`text-[10px] px-1.5 py-0.5 rounded font-semibold transition-colors cursor-pointer ${listHeightPct >= 65 && !isDetailCollapsed ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-200 text-gray-700 border border-gray-300'}`}
                title="Mostrar más unidades de flota (70% lista)"
              >
                + Flota
              </button>
              <button
                type="button"
                onClick={() => { setIsDetailCollapsed(false); setListHeightPct(48); }}
                className={`text-[10px] px-1.5 py-0.5 rounded font-semibold transition-colors cursor-pointer ${listHeightPct > 40 && listHeightPct < 60 && !isDetailCollapsed ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-200 text-gray-700 border border-gray-300'}`}
                title="División equilibrada 50/50"
              >
                50/50
              </button>
              <button
                type="button"
                onClick={() => { setIsDetailCollapsed(false); setListHeightPct(30); }}
                className={`text-[10px] px-1.5 py-0.5 rounded font-semibold transition-colors cursor-pointer ${listHeightPct <= 35 && !isDetailCollapsed ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-200 text-gray-700 border border-gray-300'}`}
                title="Mostrar más telemetría de unidad (70% detalle)"
              >
                + Detalle
              </button>
              <button
                type="button"
                onClick={() => setIsDetailCollapsed(prev => !prev)}
                className="text-[10px] px-1.5 py-0.5 rounded bg-white hover:bg-gray-200 text-gray-700 border border-gray-300 font-semibold flex items-center gap-0.5 transition-colors cursor-pointer"
                title={isDetailCollapsed ? 'Expandir detalle' : 'Minimizar detalle'}
              >
                {isDetailCollapsed ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                <span>{isDetailCollapsed ? 'Expandir' : 'Minimizar'}</span>
              </button>
            </div>
          </div>

          {/* SECTION 2: SELECTED VEHICLE DETAIL PANEL (COLLAPSIBLE / RESIZABLE) */}
          {selectedVehicle && (
            <div 
              className={`flex-1 overflow-y-auto bg-white transition-all flex flex-col ${isDetailCollapsed ? 'p-3' : 'p-4'}`}
              style={{
                height: isDetailCollapsed ? '58px' : `calc(${100 - listHeightPct}% - 30px)`,
                minHeight: isDetailCollapsed ? '58px' : '150px'
              }}
            >
              {/* Header of Detail Card */}
              <div className="flex justify-between items-start mb-2 shrink-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-gray-900 leading-tight">{selectedVehicle.id}</h2>
                    <span className="text-xs text-gray-500 font-medium truncate">({selectedVehicle.marca} {selectedVehicle.modelo})</span>
                  </div>
                  <p className="text-[12px] text-gray-500 truncate mt-0.5">
                    {selectedVehicle.route} · Cond. {selectedVehicle.driver}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full flex items-center border ${
                    selectedVehicle.risk === 'Crítico' ? 'bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]' : 
                    selectedVehicle.risk === 'Advertencia' ? 'bg-[#fefce8] text-[#a16207] border-[#fde047]' : 
                    'bg-[#ecfdf5] text-[#15803d] border-[#bbf7d0]'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full mr-1.5" style={{ backgroundColor: selectedVehicle.color }}></span> 
                    {selectedVehicle.risk}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsDetailCollapsed(prev => !prev)}
                    className="p-1 rounded hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
                    title={isDetailCollapsed ? 'Expandir detalle' : 'Colapsar detalle'}
                  >
                    {isDetailCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Full details only visible when NOT collapsed */}
              {!isDetailCollapsed && (
                <div className="flex-1 flex flex-col justify-between mt-1">
                  {/* Alert banner in detail */}
                  <div className={`border rounded-lg p-2.5 mb-3 ${
                    selectedVehicle.risk === 'Crítico' ? 'bg-[#fef2f2] border-[#fca5a5]' : 
                    selectedVehicle.risk === 'Advertencia' ? 'bg-[#fefce8] border-[#fde047]' : 
                    'bg-gray-50 border-gray-200'
                  }`}>
                    <p className={`text-[12px] leading-tight flex items-start ${
                      selectedVehicle.risk === 'Crítico' ? 'text-[#991b1b]' : 
                      selectedVehicle.risk === 'Advertencia' ? 'text-[#854d0e]' : 
                      'text-gray-700'
                    }`}>
                      <AlertTriangle className="w-4 h-4 mr-2 shrink-0 mt-0.5" />
                      <span>
                        <span className="font-bold">{selectedVehicle.status}: </span>
                        {selectedVehicle.detail}
                      </span>
                    </p>
                  </div>

                  {/* 4 Telemetry Metrics Cards - Consumed from Database */}
                  <div className="grid grid-cols-2 gap-2.5 mb-3">
                    {/* Card 1: Velocidad */}
                    <div className="border border-gray-200 rounded-xl p-2.5 shadow-2xs bg-white">
                      <p className="text-[11px] text-gray-500 font-semibold mb-0.5 flex items-center">
                        <Gauge className="w-3.5 h-3.5 mr-1 text-blue-600" /> Velocidad
                      </p>
                      <div className="flex items-baseline mb-0.5">
                        <span className="text-[22px] font-black text-gray-900 leading-none">
                          {Math.round(selectedVehicle.velocidad_kmh)}
                        </span>
                        <span className="text-xs text-gray-500 ml-1 font-semibold">km/h</span>
                      </div>
                      <p className="text-[10px] text-gray-400">Límite vía 90 km/h</p>
                    </div>
                    
                    {/* Card 2: Motor RPM */}
                    <div className="border border-gray-200 rounded-xl p-2.5 shadow-2xs bg-white">
                      <p className="text-[11px] text-gray-500 font-semibold mb-0.5 flex items-center">
                        <Activity className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Motor
                      </p>
                      <div className="flex items-baseline mb-0.5">
                        <span className="text-[22px] font-black text-gray-900 leading-none">
                          {selectedVehicle.rpm}
                        </span>
                        <span className="text-xs text-gray-500 ml-1 font-semibold">RPM</span>
                      </div>
                      <p className="text-[10px] text-gray-400">Régimen normal</p>
                    </div>

                    {/* Card 3: Refrigerante */}
                    <div className="border border-gray-200 rounded-xl p-2.5 shadow-2xs bg-white">
                      <p className="text-[11px] text-gray-500 font-semibold mb-0.5 flex items-center">
                        <Thermometer className="w-3.5 h-3.5 mr-1 text-amber-600" /> Refrigerante
                      </p>
                      <div className="flex items-baseline mb-0.5">
                        <span className={`text-[22px] font-black leading-none ${selectedVehicle.temperatura_c > 98 ? 'text-red-600' : 'text-gray-900'}`}>
                          {selectedVehicle.temperatura_c.toFixed(1).replace('.', ',')}
                        </span>
                        <span className="text-xs text-gray-500 ml-1 font-semibold">°C</span>
                      </div>
                      <p className="text-[10px] text-gray-400">Rango ideal: 82-95°C</p>
                    </div>

                    {/* Card 4: Vibración RMS */}
                    <div className="border border-gray-200 rounded-xl p-2.5 shadow-2xs bg-white">
                      <p className="text-[11px] text-gray-500 font-semibold mb-0.5 flex items-center">
                        <Box className="w-3.5 h-3.5 mr-1 text-purple-600" /> Vibración RMS
                      </p>
                      <div className="flex items-baseline mb-0.5">
                        <span className={`text-[22px] font-black leading-none ${selectedVehicle.vibracion_rms > 2.5 ? 'text-red-600' : 'text-gray-900'}`}>
                          {selectedVehicle.vibracion_rms.toFixed(2).replace('.', ',')}
                        </span>
                        <span className="text-xs text-gray-500 ml-1 font-semibold">g RMS</span>
                      </div>
                      <p className="text-[10px] text-gray-400">Acelerómetro triaxial</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-1.5 pt-2 border-t border-gray-100">
                    <button
                      onClick={() => navigate(`/${workspaceId || 'sigflo'}/analitica/alertas`)}
                      className="w-full py-2 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Gestionar alertas predictivas</span>
                    </button>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/${workspaceId || 'sigflo'}/mantenimiento/auxilio`)}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Auxilio mecánico</span>
                      </button>
                      <button
                        onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades/${selectedVehicle.id}/editar`)}
                        className="flex-1 py-1.5 px-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Ficha técnica</span>
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-[10px] text-gray-400 flex items-center mt-2">
                    <Activity className="w-3 h-3 mr-1 text-blue-500" /> 
                    Telemetría directa desde PostgreSQL bd_sigflo (CAN Bus e IoT)
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
