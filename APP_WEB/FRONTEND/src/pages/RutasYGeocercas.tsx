import React, { useState, useEffect, useRef } from 'react';
import TopHeader from '../components/TopHeader';
import { 
  Search, Plus, MapPin, UploadCloud, Edit2, Minus, 
  Check, Copy, Download, Trash2, ArrowLeftRight, Undo2, 
  X, AlertCircle, Save, CheckCircle2, Navigation, Target
} from 'lucide-react';
import { MapContainer, TileLayer, Circle, Polyline, Marker, Tooltip as LeafletTooltip, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { geoService } from '../services/geoService';

interface StopItem {
  id: string;
  name: string;
  coords: [number, number];
  radius: number;
  maxTime: number;
  tipo: string;
}

interface RouteItem {
  id: string;
  name: string;
  dist: string;
  time: string;
  status: 'Activa' | 'Inactiva';
  coords: [number, number][];
  tolerance: number;
  stops: StopItem[];
}

const defaultRoutes: RouteItem[] = [
  { 
    id: 'RUT-LIM-HYO-01', 
    name: 'Lima – Huancayo vía Carretera Central', 
    dist: '305 km', 
    time: '7 h 30 min',
    status: 'Activa',
    tolerance: 50,
    // Carretera Central real: Plaza Norte -> Ate -> Chosica -> San Mateo -> Ticlio -> La Oroya -> Jauja -> Huancayo
    coords: [
      [-11.9990, -77.0490],  // Terminal Plaza Norte - Lima
      [-12.0240, -76.9200],  // Ate / La Molina
      [-11.9355, -76.7025],  // Chosica
      [-11.7870, -76.3420],  // Matucana
      [-11.7040, -76.2300],  // San Mateo
      [-11.5860, -76.0520],  // Ticlio (paso)
      [-11.5170, -75.9050],  // La Oroya
      [-11.7720, -75.4770],  // Jauja
      [-12.0643, -75.2047],  // Terminal Los Andes - Huancayo
    ],
    stops: [
      { id: 'P1', name: 'Terminal Plaza Norte - Lima', coords: [-11.9990, -77.0490], radius: 80, maxTime: 30, tipo: 'Terminal origen' },
      { id: 'P2', name: 'Chosica - Control Km 34', coords: [-11.9355, -76.7025], radius: 60, maxTime: 15, tipo: 'Control intermedio' },
      { id: 'P3', name: 'San Mateo - Km 94', coords: [-11.7040, -76.2300], radius: 100, maxTime: 25, tipo: 'Auxilio y refrigerio' },
      { id: 'P4', name: 'La Oroya - Intersección Central', coords: [-11.5170, -75.9050], radius: 80, maxTime: 20, tipo: 'Control y desvío' },
      { id: 'P5', name: 'Terminal Los Andes - Huancayo', coords: [-12.0643, -75.2047], radius: 90, maxTime: 45, tipo: 'Terminal destino' }
    ]
  },
  { 
    id: 'RUT-HYO-LIM-01', 
    name: 'Huancayo – Lima vía Carretera Central', 
    dist: '305 km', 
    time: '7 h 30 min',
    status: 'Activa',
    tolerance: 50,
    // Ruta inversa
    coords: [
      [-12.0643, -75.2047],  // Terminal Los Andes - Huancayo
      [-11.7720, -75.4770],  // Jauja
      [-11.5170, -75.9050],  // La Oroya
      [-11.5860, -76.0520],  // Ticlio
      [-11.7040, -76.2300],  // San Mateo
      [-11.7870, -76.3420],  // Matucana
      [-11.9355, -76.7025],  // Chosica
      [-12.0240, -76.9200],  // Ate
      [-11.9990, -77.0490],  // Terminal Plaza Norte - Lima
    ],
    stops: [
      { id: 'P1', name: 'Terminal Los Andes - Huancayo', coords: [-12.0643, -75.2047], radius: 90, maxTime: 45, tipo: 'Terminal origen' },
      { id: 'P2', name: 'La Oroya - Control', coords: [-11.5170, -75.9050], radius: 80, maxTime: 20, tipo: 'Control intermedio' },
      { id: 'P3', name: 'San Mateo - Km 94', coords: [-11.7040, -76.2300], radius: 100, maxTime: 25, tipo: 'Refrigerio e inspección' },
      { id: 'P4', name: 'Chosica - Km 34', coords: [-11.9355, -76.7025], radius: 60, maxTime: 15, tipo: 'Control intermedio' },
      { id: 'P5', name: 'Terminal Plaza Norte - Lima', coords: [-11.9990, -77.0490], radius: 80, maxTime: 30, tipo: 'Terminal destino' }
    ]
  },
  { 
    id: 'RUT-HYO-AYA-01', 
    name: 'Huancayo – Ayacucho', 
    dist: '245 km', 
    time: '6 h 40 min',
    status: 'Activa',
    tolerance: 40,
    // Ruta Huancayo -> Izcuchaca -> Pampas -> Ayacucho (via 3S)
    coords: [
      [-12.0643, -75.2047],  // Terminal Huancayo
      [-12.3700, -74.9500],  // Izcuchaca
      [-12.5480, -74.8720],  // Pampas - Tayacaja
      [-12.9080, -74.4890],  // Pisco - desvío Ayacucho
      [-13.1600, -74.2240],  // Terminal Ayacucho
    ],
    stops: [
      { id: 'P1', name: 'Terminal Huancayo', coords: [-12.0643, -75.2047], radius: 80, maxTime: 30, tipo: 'Terminal origen' },
      { id: 'P2', name: 'Punto de Control Izcuchaca', coords: [-12.3700, -74.9500], radius: 70, maxTime: 15, tipo: 'Control intermedio' },
      { id: 'P3', name: 'Terminal Terrestre Ayacucho', coords: [-13.1600, -74.2240], radius: 80, maxTime: 30, tipo: 'Terminal destino' }
    ]
  },
  { 
    id: 'RUT-ORO-TAR-01', 
    name: 'La Oroya – Tarma', 
    dist: '60 km', 
    time: '1 h 15 min',
    status: 'Activa',
    tolerance: 30,
    // La Oroya -> Junin -> Tarma (real highway)
    coords: [
      [-11.5170, -75.9050],  // La Oroya
      [-11.4600, -75.7800],  // San Pedro de Cajas
      [-11.4160, -75.6900],  // Acobamba
      [-11.4139, -75.6904],  // Terminal Tarma
    ],
    stops: [
      { id: 'P1', name: 'Control La Oroya', coords: [-11.5170, -75.9050], radius: 80, maxTime: 30, tipo: 'Terminal origen' },
      { id: 'P2', name: 'Terminal Terrestre Tarma', coords: [-11.4139, -75.6904], radius: 80, maxTime: 30, tipo: 'Terminal destino' }
    ]
  },
];


function ZoomControlButtons() {
  const map = useMap();
  return (
    <div className="absolute bottom-16 right-4 flex flex-col gap-2 z-[1000]">
      <button 
        type="button"
        onClick={() => map.zoomIn()} 
        className="w-9 h-9 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        aria-label="Acercar mapa"
      >
        <Plus className="w-4 h-4" />
      </button>
      <button 
        type="button"
        onClick={() => map.zoomOut()} 
        className="w-9 h-9 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        aria-label="Alejar mapa"
      >
        <Minus className="w-4 h-4" />
      </button>
    </div>
  );
}

function MapController({ 
  selectedRoute, 
  focusedCoords 
}: { 
  selectedRoute: RouteItem; 
  focusedCoords: [number, number] | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (focusedCoords) {
      map.flyTo(focusedCoords, 14, { duration: 0.8 });
    } else if (selectedRoute && selectedRoute.coords.length > 0) {
      const bounds = L.latLngBounds(selectedRoute.coords);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
    }
  }, [focusedCoords, selectedRoute, map]);

  return null;
}

function MapEventsHandler({ 
  mode, 
  onMapClick 
}: { 
  mode: 'none' | 'editing' | 'placing_stop'; 
  onMapClick: (latlng: L.LatLng, mode: 'editing' | 'placing_stop') => void;
}) {
  useMapEvents({
    click(e) {
      if (mode === 'editing' || mode === 'placing_stop') {
        onMapClick(e.latlng, mode);
      }
    }
  });
  return null;
}

export default function RutasYGeocercas() {
  const [routeList, setRouteList] = useState<RouteItem[]>(defaultRoutes);
  const [selectedRouteId, setSelectedRouteId] = useState<string>('RUT-LIM-HYO-01');
  const [searchFilter, setSearchFilter] = useState('');
  
  // Interactive features state
  const [selectedStopIndex, setSelectedStopIndex] = useState<number | null>(null);
  const [focusedCoords, setFocusedCoords] = useState<[number, number] | null>(null);
  const [isEditingTrazado, setIsEditingTrazado] = useState(false);
  const [showGeoJsonModal, setShowGeoJsonModal] = useState(false);
  const [showAddStopModal, setShowAddStopModal] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [copiedGeoJson, setCopiedGeoJson] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Pending stop placement on map
  const [isPlacingStop, setIsPlacingStop] = useState(false);
  const [pendingStopCoords, setPendingStopCoords] = useState<[number, number] | null>(null);

  // Address geocoding state
  const [addressQuery, setAddressQuery] = useState('');
  const [geoResults, setGeoResults] = useState<Array<{ display_name: string; lat: string; lon: string }>>([]);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const geocodeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // New stop form state
  const [newStopName, setNewStopName] = useState('');
  const [newStopRadius, setNewStopRadius] = useState(80);
  const [newStopTime, setNewStopTime] = useState(30);
  const [newStopTipo, setNewStopTipo] = useState('Control intermedio');

  const selectedRoute = routeList.find(r => r.id === selectedRouteId) || routeList[0];

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  useEffect(() => {
    geoService.getRutas().then(rutas => {
      if (rutas && rutas.length > 0) {
        const mapped: RouteItem[] = rutas.map(r => {
          let parsedCoords: [number, number][] = defaultRoutes[0].coords;
          try {
            parsedCoords = JSON.parse(r.geojson_trazado || '[]');
          } catch {}

          const stops: StopItem[] = (r.paradas && r.paradas.length > 0)
            ? r.paradas.map((p, idx) => ({
                id: p.id_parada || `P${idx + 1}`,
                name: p.nombre_parada || `Parada ${idx + 1}`,
                coords: [p.lat, p.lng] as [number, number],
                radius: p.radio_tolerancia_metros || 80,
                maxTime: p.tiempo_maximo_minutos || 30,
                tipo: p.tipo_parada || 'Control'
              }))
            : defaultRoutes[0].stops;

          return {
            id: r.codigo_ruta || 'RUT-01',
            name: r.nombre_ruta,
            dist: `${r.distancia_km} km`,
            time: `${r.tiempo_estimado_horas} h`,
            status: (r.estado === 'Inactiva' ? 'Inactiva' : 'Activa') as 'Activa' | 'Inactiva',
            tolerance: r.ancho_corredor_metros || 50,
            coords: parsedCoords.length ? parsedCoords : defaultRoutes[0].coords,
            stops
          };
        });
        setRouteList(mapped);
      }
    }).catch(() => {});
  }, []);

  // Create new route
  const handleCreateRoute = async () => {
    const defaultCoords: [number, number][] = [[-12.0464, -77.0428], [-12.0500, -77.0500]];
    const newId = `RUT-NUEVA-${Date.now().toString().slice(-4)}`;
    
    await geoService.crearRuta({
      codigo_ruta: newId,
      nombre_ruta: 'Nueva Ruta Interprovincial',
      geojson_trazado: JSON.stringify(defaultCoords),
      ancho_corredor_metros: 50,
      estado: 'Activa'
    }).catch(() => {});

    const newRoute: RouteItem = {
      id: newId,
      name: 'Nueva Ruta Interprovincial',
      dist: '0 km',
      time: '0 h',
      status: 'Activa',
      tolerance: 50,
      coords: defaultCoords,
      stops: []
    };

    setRouteList(prev => [newRoute, ...prev]);
    setSelectedRouteId(newId);
    setSelectedStopIndex(null);
    setFocusedCoords(defaultCoords[0]);
    setIsEditingTrazado(true);
    showToast(`Nueva ruta creada. Haz clic en el mapa para trazar el recorrido.`);
  };

  // Update tolerance for current route
  const handleToleranceChange = (newTol: number) => {
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, tolerance: newTol } : r));
  };

  // Toggle active/inactive route status
  const handleToggleRouteStatus = () => {
    const nextStatus = selectedRoute.status === 'Activa' ? 'Inactiva' : 'Activa';
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, status: nextStatus } : r));
    showToast(`Ruta ${selectedRoute.name} marcada como ${nextStatus}.`);
  };

  // Save changes handler
  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      await geoService.actualizarRuta(selectedRoute.id, {
        nombre_ruta: selectedRoute.name,
        ancho_corredor_metros: selectedRoute.tolerance,
        estado: selectedRoute.status,
        geojson_trazado: JSON.stringify(selectedRoute.coords)
      });
    } catch {}
    setIsSaving(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
    showToast(`✓ Cambios guardados con éxito en la ruta ${selectedRoute.id} (Tolerancia ±${selectedRoute.tolerance}m, ${selectedRoute.stops.length} paradas).`);
  };

  // Delete route
  const handleDeleteRoute = async () => {
    if (!window.confirm(`¿Estás seguro de eliminar la ruta ${selectedRoute.name}? Esta acción no se puede deshacer.`)) {
      return;
    }
    try {
      await geoService.eliminarRuta(selectedRoute.id);
      const updated = routeList.filter(r => r.id !== selectedRoute.id);
      if (updated.length > 0) {
        setRouteList(updated);
        setSelectedRouteId(updated[0].id);
      } else {
        setRouteList([]);
      }
      showToast(`Ruta ${selectedRoute.id} eliminada.`);
    } catch (error: any) {
      showToast(`Error al eliminar la ruta: ${error.message || 'Error del servidor'}`);
    }
  };

  // Stop selection
  const handleSelectStop = (index: number) => {
    setSelectedStopIndex(index);
    const stop = selectedRoute.stops[index];
    if (stop) {
      setFocusedCoords(stop.coords);
    }
  };

  // Stop radius modification
  const handleStopRadiusChange = (index: number, newRadius: number) => {
    const updatedStops = [...selectedRoute.stops];
    updatedStops[index] = { ...updatedStops[index], radius: newRadius };
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, stops: updatedStops } : r));
  };

  // Stop max dwell time modification
  const handleStopMaxTimeChange = (index: number, newTime: number) => {
    const updatedStops = [...selectedRoute.stops];
    updatedStops[index] = { ...updatedStops[index], maxTime: newTime };
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, stops: updatedStops } : r));
  };

  // Delete stop
  const handleDeleteStop = (index: number) => {
    const stopToDelete = selectedRoute.stops[index];
    const updatedStops = selectedRoute.stops.filter((_, i) => i !== index);
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, stops: updatedStops } : r));
    setSelectedStopIndex(null);
    geoService.eliminarParada(stopToDelete.id).catch(() => {});
    showToast(`Parada ${stopToDelete.name} eliminada de la ruta.`);
  };

  // Map click handler (edits trazado or places stop)
  const handleMapClick = (latlng: L.LatLng, mode: 'editing' | 'placing_stop') => {
    if (mode === 'editing') {
      const newCoords: [number, number][] = [...selectedRoute.coords, [latlng.lat, latlng.lng]];
      setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, coords: newCoords } : r));
      showToast(`Vértice añadido en (${latlng.lat.toFixed(4)}, ${latlng.lng.toFixed(4)}).`);
    } else if (mode === 'placing_stop') {
      setPendingStopCoords([latlng.lat, latlng.lng]);
      setIsPlacingStop(false);
      setShowAddStopModal(true);
      showToast(`Ubicación capturada: (${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}). Completa los datos de la parada.`);
    }
  };

  // Nominatim geocoding
  const handleAddressSearch = (query: string) => {
    setAddressQuery(query);
    if (geocodeTimeout.current) clearTimeout(geocodeTimeout.current);
    if (query.length < 4) { setGeoResults([]); return; }
    geocodeTimeout.current = setTimeout(async () => {
      setIsGeocoding(true);
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&countrycodes=pe&limit=5`);
        const data = await res.json();
        setGeoResults(data);
      } catch { setGeoResults([]); }
      setIsGeocoding(false);
    }, 600);
  };

  const handleSelectGeoResult = (r: { display_name: string; lat: string; lon: string }) => {
    setPendingStopCoords([parseFloat(r.lat), parseFloat(r.lon)]);
    if (!newStopName) setNewStopName(r.display_name.split(',')[0]);
    setAddressQuery(r.display_name.split(',').slice(0, 2).join(','));
    setGeoResults([]);
    showToast('Dirección encontrada. Confirma la ubicación en el mapa.');
  };

  // Undo last vertex
  const handleUndoVertex = () => {
    if (selectedRoute.coords.length <= 2) {
      showToast('Se requiere un mínimo de 2 vértices para mantener el trazado.');
      return;
    }
    const newCoords = selectedRoute.coords.slice(0, -1);
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, coords: newCoords } : r));
    showToast('Último vértice removido.');
  };

  // Reverse route corridor
  const handleReverseRoute = () => {
    const newCoords = [...selectedRoute.coords].reverse();
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, coords: newCoords } : r));
    showToast('Sentido del trazado invertido.');
  };

  // Add new stop submit
  const handleAddStopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStopName.trim()) return;

    // Use selected coordinates from map click or geocoding, fallback to route midpoint
    const midpoint = selectedRoute.coords[Math.floor(selectedRoute.coords.length / 2)] || [-12.0464, -77.0428];
    const coords: [number, number] = pendingStopCoords || [midpoint[0], midpoint[1]];

    const newStop: StopItem = {
      id: `P${selectedRoute.stops.length + 1}`,
      name: newStopName,
      coords,
      radius: Number(newStopRadius) || 80,
      maxTime: Number(newStopTime) || 30,
      tipo: newStopTipo
    };

    geoService.crearParada({
      id_ruta: selectedRoute.id,
      nombre_parada: newStop.name,
      lat: coords[0],
      lng: coords[1],
      radio_tolerancia_metros: newStop.radius,
      tiempo_maximo_minutos: newStop.maxTime,
      tipo_parada: newStop.tipo
    }).catch(() => {});

    const updatedStops = [...selectedRoute.stops, newStop];
    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, stops: updatedStops } : r));
    setShowAddStopModal(false);
    setNewStopName('');
    setPendingStopCoords(null);
    setAddressQuery('');
    setGeoResults([]);
    setIsPlacingStop(false);
    setSelectedStopIndex(updatedStops.length - 1);
    setFocusedCoords(newStop.coords);
    showToast(`Nueva parada "${newStop.name}" agregada en (${coords[0].toFixed(5)}, ${coords[1].toFixed(5)}).`);
  };

  // Generate valid RFC 7946 GeoJSON FeatureCollection
  const getGeoJsonString = (timestamp: string = '') => {
    const featureCollection = {
      type: 'FeatureCollection',
      metadata: {
        sistema: 'SIGFLO Interprovincial',
        ruta_id: selectedRoute.id,
        nombre: selectedRoute.name,
        generado: timestamp
      },
      features: [
        {
          type: 'Feature',
          properties: {
            id: selectedRoute.id,
            nombre_ruta: selectedRoute.name,
            distancia_km: selectedRoute.dist,
            tiempo_estimado: selectedRoute.time,
            ancho_corredor_metros: selectedRoute.tolerance,
            estado: selectedRoute.status,
            tipo: 'Corredor_Principal'
          },
          geometry: {
            type: 'LineString',
            // GeoJSON coordinates are [longitude, latitude]
            coordinates: selectedRoute.coords.map(c => [c[1], c[0]])
          }
        },
        ...selectedRoute.stops.map(s => ({
          type: 'Feature',
          properties: {
            id_parada: s.id,
            nombre_parada: s.name,
            radio_tolerancia_metros: s.radius,
            tiempo_maximo_minutos: s.maxTime,
            tipo_parada: s.tipo
          },
          geometry: {
            type: 'Point',
            coordinates: [s.coords[1], s.coords[0]]
          }
        }))
      ]
    };
    return JSON.stringify(featureCollection, null, 2);
  };

  // Download GeoJSON
  const handleDownloadGeoJson = () => {
    const geoStr = getGeoJsonString(new Date().toISOString());
    const blob = new Blob([geoStr], { type: 'application/geo+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedRoute.id}_geocercas.geojson`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Archivo GeoJSON de ${selectedRoute.id} descargado.`);
  };

  // Copy GeoJSON to clipboard
  const handleCopyGeoJson = () => {
    navigator.clipboard.writeText(getGeoJsonString(new Date().toISOString()));
    setCopiedGeoJson(true);
    setTimeout(() => setCopiedGeoJson(false), 2000);
    showToast('✓ GeoJSON copiado al portapapeles.');
  };

  // Filter routes
  const filteredRoutes = routeList.filter(r => 
    r.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
    r.id.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC] min-w-0">
      <TopHeader 
        breadcrumb="Activos › Rutas interprovinciales" 
        title="Rutas y geocercas" 
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGeoJsonModal(true)}
              className="px-3 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <UploadCloud className="w-3.5 h-3.5 text-blue-600" /> Exportar GeoJSON
            </button>
          </div>
        }
      />

      {/* Floating Notification Toast */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-[2000] bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl border border-slate-700 text-xs font-medium flex items-center gap-2 animate-fadeIn max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="flex-1">{notification}</span>
          <button 
            type="button"
            onClick={() => setNotification(null)}
            className="text-slate-400 hover:text-white p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row min-w-0">
        
        {/* Left Sidebar - Route List */}
        <div className="w-full lg:w-[300px] xl:w-[320px] bg-white border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col shrink-0 z-10 max-h-[220px] lg:max-h-none min-w-0">
          <div className="p-3 sm:p-4 border-b border-gray-100">
            <div className="flex items-center">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="block w-full pl-9 pr-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-[13px] text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Buscar ruta o código"
                />
              </div>
              <button 
                type="button"
                onClick={handleCreateRoute}
                className="ml-2 px-3 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-xs font-bold transition-colors shadow-sm shrink-0 flex items-center gap-1 cursor-pointer"
                title="Crear nueva ruta"
              >
                <Plus className="w-4 h-4" /> Ruta
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            <div className="px-4 py-2.5 bg-gray-50 flex justify-between items-center">
              <h3 className="text-[11px] font-bold text-gray-500 tracking-wider uppercase">
                Rutas disponibles ({filteredRoutes.length})
              </h3>
              <span className="text-[10px] text-gray-400 font-medium">GPS y Geocercas</span>
            </div>
            
            {filteredRoutes.map(route => {
              const isSelected = selectedRouteId === route.id;
              return (
                <div 
                  key={route.id}
                  onClick={() => {
                    setSelectedRouteId(route.id);
                    setSelectedStopIndex(null);
                    setFocusedCoords(null);
                    setIsEditingTrazado(false);
                  }}
                  className={`px-4 py-3 cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-l-4 border-blue-600 bg-blue-50/70 shadow-xs' 
                      : 'border-l-4 border-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] sm:text-[11px] font-mono font-semibold ${isSelected ? 'text-blue-700' : 'text-gray-400'}`}>
                      {route.id}
                    </span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      route.status === 'Activa' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {route.status}
                    </span>
                  </div>
                  <h4 className={`text-xs sm:text-[13px] font-bold mt-1 mb-1 leading-snug ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                    {route.name}
                  </h4>
                  <div className="flex items-center gap-3 text-[11px] text-gray-500 font-medium">
                    <span>{route.dist}</span>
                    <span>·</span>
                    <span>{route.time}</span>
                    <span>·</span>
                    <span className="text-blue-600 font-semibold">{route.stops.length} paradas</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Area - Map */}
        <div className="h-[360px] sm:h-[460px] lg:h-full flex-1 bg-[#e5e5e0] relative overflow-hidden flex flex-col min-h-[300px] shrink-0 lg:shrink min-w-0">
          
          <div className="absolute inset-0 z-0">
            <MapContainer 
              center={[-12.0000, -76.0000]} 
              zoom={8} 
              style={{ height: '100%', width: '100%' }} 
              zoomControl={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <ZoomControlButtons />
              <MapController selectedRoute={selectedRoute} focusedCoords={focusedCoords} />
              <MapEventsHandler 
                mode={isPlacingStop ? 'placing_stop' : isEditingTrazado ? 'editing' : 'none'} 
                onMapClick={handleMapClick} 
              />
              
              {/* Route Polyline corridor and center line */}
              {selectedRoute && (
                <>
                  {/* Tolerance Corridor buffer */}
                  <Polyline 
                    positions={selectedRoute.coords as any} 
                    color={selectedRoute.status === 'Activa' ? '#3b82f6' : '#94a3b8'} 
                    weight={selectedRoute.tolerance} 
                    opacity={0.25} 
                  />
                  {/* Center Line */}
                  <Polyline 
                    positions={selectedRoute.coords as any} 
                    color={selectedRoute.status === 'Activa' ? '#1d4ed8' : '#64748b'} 
                    weight={5} 
                    opacity={0.85} 
                  />
                  
                  {/* Authorized Stops Geocercas */}
                  {selectedRoute.stops.map((stop, i) => {
                    const isSelected = selectedStopIndex === i;
                    return (
                      <React.Fragment key={stop.id || i}>
                        {/* Geofence buffer circle */}
                        <Circle 
                          center={stop.coords as any} 
                          radius={stop.radius} 
                          pathOptions={{ 
                            color: isSelected ? '#1d4ed8' : '#059669', 
                            fillColor: isSelected ? '#3b82f6' : '#10b981', 
                            fillOpacity: isSelected ? 0.35 : 0.18,
                            weight: isSelected ? 3 : 1.5,
                            dashArray: isSelected ? '4, 4' : undefined
                          }}
                          eventHandlers={{
                            click: () => handleSelectStop(i)
                          }}
                        >
                          <LeafletTooltip direction="top" offset={[0, -10]} opacity={1}>
                            <div className="text-center font-sans">
                              <strong className="block text-gray-900 font-bold">{stop.id}: {stop.name}</strong>
                              <span className="text-[11px] text-gray-600">Radio: {stop.radius}m · Máx: {stop.maxTime}min</span>
                            </div>
                          </LeafletTooltip>
                        </Circle>

                        {/* Central pin circle */}
                        <Circle 
                          center={stop.coords as any} 
                          radius={18} 
                          pathOptions={{ 
                            color: '#ffffff', 
                            fillColor: isSelected ? '#1d4ed8' : '#059669', 
                            fillOpacity: 1, 
                            weight: 2 
                          }}
                          eventHandlers={{
                            click: () => handleSelectStop(i)
                          }}
                        />
                      </React.Fragment>
                    );
                  })}
                  {/* Pending new stop marker */}
                  {pendingStopCoords && showAddStopModal && (
                    <Marker 
                      position={pendingStopCoords}
                      icon={L.divIcon({
                        className: '',
                        html: `<div style="width:22px;height:22px;background:#f59e0b;border-radius:50%;border:3px solid white;box-shadow:0 0 8px rgba(245,158,11,0.7);"></div>`,
                        iconSize: [22, 22], iconAnchor: [11, 11]
                      })}
                    >
                      <LeafletTooltip direction="top" offset={[0, -14]} permanent opacity={1}>
                        <span className="text-xs font-bold text-amber-800">Nueva parada</span>
                      </LeafletTooltip>
                    </Marker>
                  )}
                </>
              )}
            </MapContainer>
          </div>

          {/* Map cursor hint when placing stop */}
          {isPlacingStop && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1100] bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg animate-pulse flex items-center gap-2 pointer-events-none">
              <Target className="w-4 h-4" /> Haz clic en el mapa para ubicar la parada
            </div>
          )}
          
          {/* Top Map Controls Floating Toolbar */}
          <div className="absolute top-3 left-3 right-3 sm:right-auto flex flex-wrap items-center gap-1.5 sm:gap-2 z-[1000] pointer-events-auto">
            <button 
              type="button"
              onClick={() => {
                const next = !isEditingTrazado;
                setIsEditingTrazado(next);
                if (next) {
                  showToast('Modo edición activado: Haz clic en el mapa para añadir vértices.');
                }
              }}
              className={`flex items-center text-xs font-bold rounded-lg px-3 py-1.5 shadow-sm transition-all cursor-pointer ${
                isEditingTrazado 
                  ? 'bg-amber-600 text-white ring-2 ring-amber-300 animate-pulse' 
                  : 'bg-[#0f172a] text-white hover:bg-[#1e293b]'
              }`}
            >
              <Edit2 className="w-3.5 h-3.5 mr-1.5" /> 
              {isEditingTrazado ? 'Finalizar edición' : 'Editar trazado'}
            </button>

            <button 
              type="button"
              onClick={() => {
                setPendingStopCoords(null);
                setAddressQuery('');
                setGeoResults([]);
                setIsPlacingStop(false);
                setShowAddStopModal(true);
              }}
              className="flex items-center text-xs font-bold text-gray-700 bg-white border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 shadow-sm transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 mr-1.5 text-emerald-600" /> + Parada
            </button>

            <button 
              type="button"
              onClick={() => setShowGeoJsonModal(true)}
              className="flex items-center text-xs font-bold text-gray-700 bg-white border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 shadow-sm transition-colors cursor-pointer"
            >
              <UploadCloud className="w-3.5 h-3.5 mr-1.5 text-blue-600" /> GeoJSON
            </button>
          </div>

          {/* Active Trazado Editing Bar */}
          {isEditingTrazado && (
            <div className="absolute top-14 left-3 right-3 sm:right-auto bg-amber-50/95 backdrop-blur-xs border border-amber-300 rounded-xl p-2.5 shadow-lg z-[1000] flex flex-wrap items-center gap-2 max-w-xl animate-fadeIn">
              <span className="text-[11px] text-amber-900 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                Editando: Haz clic en el mapa para añadir puntos.
              </span>
              <div className="flex items-center gap-1 ml-auto">
                <button
                  type="button"
                  onClick={handleUndoVertex}
                  className="px-2 py-1 bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 rounded text-[11px] font-bold flex items-center gap-1 shadow-2xs cursor-pointer"
                >
                  <Undo2 className="w-3 h-3" /> Deshacer
                </button>
                <button
                  type="button"
                  onClick={handleReverseRoute}
                  className="px-2 py-1 bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 rounded text-[11px] font-bold flex items-center gap-1 shadow-2xs cursor-pointer"
                >
                  <ArrowLeftRight className="w-3 h-3" /> Invertir
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingTrazado(false)}
                  className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded text-[11px] font-bold shadow-2xs cursor-pointer"
                >
                  Listo
                </button>
              </div>
            </div>
          )}

          {/* Map info bottom bar */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-xs rounded-lg shadow-md border border-gray-200 px-3.5 py-1.5 flex items-center gap-4 text-xs font-medium z-[1000] whitespace-nowrap">
            <span className="text-gray-600">Vértices: <strong className="text-gray-900 font-mono">{selectedRoute?.coords.length}</strong></span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-600">Longitud: <strong className="text-gray-900">{selectedRoute?.dist}</strong></span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-600">Tolerancia: <strong className="text-blue-700 font-mono">±{selectedRoute?.tolerance} m</strong></span>
          </div>
        </div>

        {/* Right Sidebar - Route & Geofence Details */}
        <div className="w-full lg:w-[420px] xl:w-[450px] bg-white border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col shrink-0 z-10 min-w-0">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 min-w-0">
            
            {/* Header info */}
            <div className="flex justify-between items-center mb-2">
              <span className="text-[12px] font-mono font-semibold text-gray-500 tracking-wider">
                {selectedRoute?.id}
              </span>
              <span className={`text-[12px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
                selectedRoute?.status === 'Activa' 
                  ? 'bg-[#dcfce7] text-[#166534] border border-emerald-200' 
                  : 'bg-slate-100 text-slate-600 border border-slate-300'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${selectedRoute?.status === 'Activa' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                {selectedRoute?.status}
              </span>
            </div>
            
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Nombre de la ruta</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500 mb-4" 
                  value={selectedRoute?.name}
                  onChange={(e) => {
                    const newName = e.target.value;
                    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, name: newName } : r));
                  }}
                />
              </div>

            {/* Metrics inputs */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Distancia nominal (km)</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-[14px] font-mono text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500" 
                  value={selectedRoute?.dist.replace(' km', '')}
                  onChange={(e) => {
                    const newDist = e.target.value + ' km';
                    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, dist: newDist } : r));
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Tiempo estándar</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500" 
                  value={selectedRoute?.time}
                  onChange={(e) => {
                    const newTime = e.target.value;
                    setRouteList(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, time: newTime } : r));
                  }}
                />
              </div>
            </div>

            {/* Tolerance corridor slider */}
            <div className="mb-6 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-gray-800">
                  Ancho del corredor de tolerancia
                </label>
                <span className="text-xs font-bold font-mono text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                  ± {selectedRoute?.tolerance} m
                </span>
              </div>
              <input 
                type="range" 
                min="10" max="200" step="10"
                value={selectedRoute?.tolerance || 50}
                onChange={(e) => handleToleranceChange(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mb-2 accent-blue-600"
              />
              <p className="text-[11px] text-gray-500 leading-snug">
                Fuera de este corredor el sistema despacha una alerta crítica de desvío de ruta no autorizado.
              </p>
            </div>

            {/* Authorized Stops Header */}
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-[11px] font-bold text-gray-500 tracking-wider uppercase">
                  Paradas autorizadas ({selectedRoute?.stops.length})
                </h3>
                <p className="text-[10px] text-gray-400">Haz clic en una fila para inspeccionar o editar</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowAddStopModal(true)}
                className="text-[11px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-1 rounded border border-blue-200 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3 h-3" /> Añadir
              </button>
            </div>

            {/* Stops Table with selection */}
            <div className="border border-gray-200 rounded-lg overflow-hidden mb-5">
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left text-xs whitespace-nowrap">
                  <thead className="bg-[#f8fafc] text-gray-500 font-bold tracking-wider text-[10px] uppercase border-b border-gray-200">
                    <tr>
                      <th className="px-3 py-2.5">Código</th>
                      <th className="px-3 py-2.5">Parada</th>
                      <th className="px-3 py-2.5 text-right">Radio</th>
                      <th className="px-3 py-2.5 text-right">Permanencia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    {selectedRoute?.stops.map((stop, i) => {
                      const isSelected = selectedStopIndex === i;
                      return (
                        <tr 
                          key={stop.id || i} 
                          onClick={() => handleSelectStop(i)}
                          className={`cursor-pointer transition-colors ${
                            isSelected 
                              ? 'bg-blue-50 text-blue-900 font-medium' 
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <td className="px-3 py-2.5 font-bold">
                            <span className={`px-1.5 py-0.5 rounded text-[11px] font-mono ${
                              isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                            }`}>
                              {stop.id}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 whitespace-normal leading-tight max-w-[150px]">
                            {stop.name}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono text-[11px]">
                            {stop.radius} m
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono text-[11px]">
                            {stop.maxTime} min
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Stop Inspector / Editor Card */}
            {selectedStopIndex !== null && selectedRoute.stops[selectedStopIndex] && (
              <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl mb-6 animate-fadeIn">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-wider">
                    Inspector de geocerca · {selectedRoute.stops[selectedStopIndex].id}
                  </span>
                  <button 
                    type="button"
                    onClick={() => setSelectedStopIndex(null)}
                    className="text-gray-400 hover:text-gray-600 p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h4 className="text-xs font-bold text-gray-900 mb-2">
                  {selectedRoute.stops[selectedStopIndex].name}
                </h4>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 mb-1">
                      Radio ({selectedRoute.stops[selectedStopIndex].radius}m)
                    </label>
                    <input 
                      type="range"
                      min="30"
                      max="250"
                      step="10"
                      value={selectedRoute.stops[selectedStopIndex].radius}
                      onChange={(e) => handleStopRadiusChange(selectedStopIndex, parseInt(e.target.value))}
                      className="w-full h-1.5 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 mb-1">
                      Permanencia ({selectedRoute.stops[selectedStopIndex].maxTime} min)
                    </label>
                    <input 
                      type="range"
                      min="5"
                      max="120"
                      step="5"
                      value={selectedRoute.stops[selectedStopIndex].maxTime}
                      onChange={(e) => handleStopMaxTimeChange(selectedStopIndex, parseInt(e.target.value))}
                      className="w-full h-1.5 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-blue-200/60 text-[11px]">
                  <button 
                    type="button"
                    onClick={() => setFocusedCoords(selectedRoute.stops[selectedStopIndex].coords)}
                    className="text-blue-700 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Navigation className="w-3 h-3" /> Centrar en mapa
                  </button>

                  <button 
                    type="button"
                    onClick={() => handleDeleteStop(selectedStopIndex)}
                    className="text-red-600 hover:text-red-800 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" /> Eliminar parada
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Action Buttons Footer */}
          <div className="p-4 sm:p-6 border-t border-gray-200 bg-white flex flex-col sm:flex-row gap-3">
            <button 
              type="button"
              onClick={handleDeleteRoute}
              title="Eliminar ruta"
              className="px-3 font-bold rounded-lg py-2.5 flex justify-center items-center transition-colors shadow-xs cursor-pointer text-xs sm:text-[13px] bg-white border border-red-300 text-red-600 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button 
              type="button"
              onClick={handleToggleRouteStatus}
              className={`flex-1 font-bold rounded-lg py-2.5 px-3 flex justify-center items-center transition-colors shadow-xs cursor-pointer text-xs sm:text-[13px] ${
                selectedRoute?.status === 'Activa' 
                  ? 'bg-white border border-amber-300 text-amber-600 hover:bg-amber-50' 
                  : 'bg-emerald-50 border border-emerald-300 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              {selectedRoute?.status === 'Activa' ? 'Inactivar ruta' : 'Reactivar ruta'}
            </button>
            <button 
              type="button"
              onClick={handleSaveChanges}
              disabled={isSaving}
              className="flex-[1.5] bg-[#1d4ed8] text-white font-bold rounded-lg py-2.5 px-3 flex justify-center items-center hover:bg-[#1e40af] transition-all shadow-md cursor-pointer text-xs sm:text-[13px]"
            >
              {isSaving ? (
                <span>Guardando...</span>
              ) : savedSuccess ? (
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> ¡Guardado!</span>
              ) : (
                <span className="flex items-center gap-1.5"><Save className="w-4 h-4" /> Guardar cambios</span>
              )}
            </button>
          </div>

        </div>

      </div>

      {/* GeoJSON Modal */}
      {showGeoJsonModal && (
        <div className="fixed inset-0 z-[2500] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-2xl w-full flex flex-col max-h-[85vh] overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                  GeoJSON: {selectedRoute.id} · {selectedRoute.name}
                </h3>
              </div>
              <button 
                type="button"
                onClick={() => setShowGeoJsonModal(false)}
                className="text-gray-400 hover:text-gray-700 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 flex-1 overflow-y-auto">
              <p className="text-xs text-gray-600 mb-3">
                Especificación RFC 7946 completa que incluye el trazado del corredor interprovincial (LineString) y todas las geocercas autorizadas con sus radios de tolerancia (Points).
              </p>
              
              <div className="relative">
                <pre className="p-3.5 bg-slate-900 text-slate-100 rounded-xl text-[11px] sm:text-xs font-mono overflow-x-auto max-h-[350px] leading-relaxed">
                  {getGeoJsonString()}
                </pre>
              </div>
            </div>

            <div className="px-5 py-4 border-t border-gray-200 bg-gray-50 flex flex-wrap justify-between items-center gap-3">
              <span className="text-xs text-gray-500 font-mono">
                {selectedRoute.coords.length} vértices · {selectedRoute.stops.length} geocercas
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyGeoJson}
                  className="px-3 py-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 text-xs font-bold rounded-lg shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedGeoJson ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-500" />}
                  {copiedGeoJson ? '¡Copiado!' : 'Copiar'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadGeoJson}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Descargar .geojson
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Stop Modal - with map-click and geocoding */}
      {showAddStopModal && (
        <div className="fixed inset-0 z-[2500] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-lg w-full overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-gray-900 text-sm">Añadir parada autorizada</h3>
              </div>
              <button 
                type="button"
                onClick={() => { setShowAddStopModal(false); setIsPlacingStop(false); }}
                className="text-gray-400 hover:text-gray-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStopSubmit} className="p-5 flex flex-col gap-4 overflow-y-auto">
              
              {/* Location selection - 2 methods */}
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">1. Ubicación en el mapa</h4>
                </div>
                <div className="p-4 space-y-3">
                  {/* Method A: Click on map */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-xs text-gray-600">
                      <p className="font-semibold text-gray-800 mb-0.5">Clic directo en el mapa</p>
                      <p className="text-gray-500">Presiona el botón y haz clic en la ubicación exacta.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlacingStop(true);
                        setShowAddStopModal(false);
                        showToast('Haz clic en el mapa para ubicar la parada. El modal se reabrirá automáticamente.');
                      }}
                      className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                        isPlacingStop ? 'bg-amber-500 text-white animate-pulse' : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      <Target className="w-3.5 h-3.5" /> {isPlacingStop ? 'Colocando…' : 'Marcar en mapa'}
                    </button>
                  </div>

                  {/* Method B: Address search */}
                  <div className="border-t border-gray-100 pt-3">
                    <p className="text-xs font-semibold text-gray-800 mb-2">Buscar por dirección / nombre de lugar</p>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Ej: Terminal Plaza Norte Lima, La Oroya..."
                        value={addressQuery}
                        onChange={e => handleAddressSearch(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs text-gray-900 focus:ring-blue-500 focus:border-blue-500 pr-8"
                      />
                      {isGeocoding && (
                        <span className="absolute right-2 top-2.5 text-[10px] text-blue-500 font-bold animate-pulse">Buscando…</span>
                      )}
                    </div>
                    {geoResults.length > 0 && (
                      <div className="mt-1 border border-gray-200 rounded-lg overflow-hidden shadow-md">
                        {geoResults.map((r, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSelectGeoResult(r)}
                            className="w-full text-left px-3 py-2.5 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-800 border-b border-gray-100 last:border-b-0 cursor-pointer transition-colors"
                          >
                            <span className="font-semibold block">{r.display_name.split(',')[0]}</span>
                            <span className="text-gray-400 text-[10px]">{r.display_name.split(',').slice(1, 3).join(',')}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Confirmed coords indicator */}
                  {pendingStopCoords ? (
                    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="text-xs text-emerald-800 font-semibold font-mono">
                        {pendingStopCoords[0].toFixed(5)}, {pendingStopCoords[1].toFixed(5)}
                      </span>
                      <button type="button" onClick={() => setPendingStopCoords(null)} className="ml-auto text-gray-400 hover:text-red-500">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="text-xs text-amber-700">Sin coordenadas seleccionadas — usa clic en mapa o búsqueda de dirección</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Stop details */}
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">2. Datos de la parada</h4>
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Nombre / Terminal *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Ej: Control Matucana - Km 75"
                      value={newStopName}
                      onChange={(e) => setNewStopName(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2.5 text-xs text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Tipo de punto</label>
                    <select
                      value={newStopTipo}
                      onChange={(e) => setNewStopTipo(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2.5 text-xs text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Control intermedio">Control intermedio</option>
                      <option value="Terminal origen">Terminal origen</option>
                      <option value="Terminal destino">Terminal destino</option>
                      <option value="Auxilio y refrigerio">Auxilio y refrigerio</option>
                      <option value="Punto de pesaje / Peaje">Punto de pesaje / Peaje</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Radio geocerca (m)</label>
                      <input 
                        type="number" min="30" max="300"
                        value={newStopRadius}
                        onChange={(e) => setNewStopRadius(parseInt(e.target.value) || 80)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Permanencia máx (min)</label>
                      <input 
                        type="number" min="5" max="180"
                        value={newStopTime}
                        onChange={(e) => setNewStopTime(parseInt(e.target.value) || 30)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => { setShowAddStopModal(false); setIsPlacingStop(false); }}
                  className="flex-1 py-2.5 border border-gray-300 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-[1.5] py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5" /> Crear parada
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


    </div>
  );
}
