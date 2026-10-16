import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TopHeader from '../components/TopHeader';
import { Link2, Check, ArrowLeft, Bus, CheckCircle2, AlertCircle } from 'lucide-react';
import { flotaService } from '../services/flotaService';

export default function EditarUnidad() {
  const navigate = useNavigate();
  const { workspaceId, placa: paramPlaca } = useParams<{ workspaceId: string, placa?: string }>();
  
  const [saved, setSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const isNew = !paramPlaca;
  const [placa, setPlaca] = useState(isNew ? '' : (paramPlaca || ''));
  const [vin, setVin] = useState(isNew ? '' : '9532L82W8KR300871');
  const [initialKm, setInitialKm] = useState(isNew ? 0 : 98450);
  const [marca, setMarca] = useState(isNew ? '' : 'Volvo');
  const [modelo, setModelo] = useState(isNew ? '' : 'B420R');
  const [anio, setAnio] = useState(isNew ? new Date().getFullYear().toString() : '2023');
  const [motor, setMotor] = useState(isNew ? '' : 'D13K420-0081');
  const [combustible, setCombustible] = useState('Diésel B5');
  const [asientos, setAsientos] = useState(isNew ? '' : '50');
  const [km, setKm] = useState(isNew ? '0' : '98 450');
  const [configuracion, setConfiguracion] = useState('Bus dos pisos');
  const [tanque, setTanque] = useState(isNew ? '' : '130');
  const [conductorTitular, setConductorTitular] = useState('Edwin Mendoza Lazo · Lic. A-IIIC');
  const [conductorRelevo, setConductorRelevo] = useState('Pedro Sulca Ramos · Lic. A-IIIC');
  const [estadoOperativo, setEstadoOperativo] = useState<'OPERATIVO' | 'EN_RUTA' | 'MANTENIMIENTO'>('OPERATIVO');
  const [dispositivoVinculado, setDispositivoVinculado] = useState(false);

  useEffect(() => {
    if (!paramPlaca) return;
    flotaService.getUnidades().then(unidades => {
      const u = unidades.find(un => un.placa === paramPlaca);
      if (u) {
        setPlaca(u.placa);
        setVin(u.vin);
        setMarca(u.marca);
        setModelo(u.modelo);
        setKm(String(u.kilometraje_actual));
        setInitialKm(u.kilometraje_actual);
        setEstadoOperativo((u.estado_operativo as any) || 'OPERATIVO');
        if (u.dispositivo_iot) {
          setDispositivoVinculado(true);
        }
      }
    }).catch(() => {});
  }, [paramPlaca]);

  const handleSave = async () => {
    setErrorMessage('');
    const newKm = parseFloat(km.toString().replace(/\s/g, '')) || initialKm;
    
    // Regla de Negocio RN-ACT-003: Monotonía no decreciente del odómetro
    if (!isNew && newKm < initialKm) {
      setErrorMessage(`Regla RN-ACT-003 violada: El odómetro no puede disminuir (${newKm.toLocaleString()} km < ${initialKm.toLocaleString()} km actual).`);
      return;
    }
    
    const placaRegex = /^[A-Z0-9]{3}-[A-Z0-9]{3}$/;
    if (!placaRegex.test(placa)) {
      setErrorMessage('Formato de placa inválido. Debe ser de la forma ABC-123 (exactamente 3 caracteres alfanuméricos en ambos lados).');
      return;
    }

    if (isNew) {
      const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/;
      if (!vinRegex.test(vin)) {
        setErrorMessage('El número VIN debe tener exactamente 17 caracteres alfanuméricos válidos (sin I, O, Q).');
        return;
      }
    }

    const currentYear = new Date().getFullYear();
    const anioNum = parseInt(anio);
    if (isNaN(anioNum) || anioNum < 1990 || anioNum > currentYear + 1) {
      setErrorMessage(`El año de fabricación debe estar entre 1990 y ${currentYear + 1}.`);
      return;
    }

    if (newKm < 0) {
      setErrorMessage('El kilometraje no puede ser un valor negativo.');
      return;
    }

    if (!placa || !marca || !modelo) {
      setErrorMessage(`Complete los datos requeridos (placa, marca, modelo).`);
      return;
    }

    try {
      if (isNew) {
        await flotaService.crearUnidad({
          placa: placa.toUpperCase(),
          vin: vin,
          kilometraje_actual: newKm,
          estado_operativo: estadoOperativo,
          marca,
          modelo,
          anio_fabricacion: parseInt(anio) || new Date().getFullYear(),
        });
      } else {
        await flotaService.updateUnidad(placa, {
          placa: placa.toUpperCase(),
          kilometraje_actual: newKm,
          estado_operativo: estadoOperativo,
          marca,
          modelo
        });
      }
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        navigate(`/${workspaceId || 'sigflo'}/flota/unidades`);
      }, 1500);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Error al guardar la unidad vehicular en el servidor.');
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader 
        breadcrumb={`Activos › Flota vehicular › ${isNew ? 'Registrar unidad' : 'Ficha de unidad'}`} 
        title={isNew ? 'Registrar nueva unidad' : `Editar unidad · ${placa}`} 
      />

      {saved && (
        <div className="bg-emerald-600 text-white px-6 py-2.5 flex items-center justify-between text-sm font-semibold shadow-md animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Los cambios de la unidad vehicular {placa} se han guardado exitosamente. Redirigiendo a Flota...</span>
          </div>
          <button 
            onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades`)}
            className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-xs"
          >
            Volver de inmediato
          </button>
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-600 text-white px-6 py-2.5 flex items-center justify-between text-sm font-semibold shadow-md animate-fadeIn">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button 
            onClick={() => setErrorMessage('')}
            className="bg-white/20 hover:bg-white/30 text-white px-2 py-0.5 rounded text-xs"
          >
            Entendido
          </button>
        </div>
      )}

      <div className="p-4 lg:p-6 pb-2 flex items-center justify-between">
        <button
          onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades`)}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al listado de flota</span>
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 lg:p-6 pt-0 flex flex-col xl:flex-row gap-4 lg:gap-6">
        
        {/* Left Column */}
        <div className="flex-1 flex flex-col gap-6 max-w-4xl min-w-0">
          
          {/* Identificación */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 lg:p-6">
            <h2 className="text-[20px] font-bold text-gray-900 mb-5 flex items-center gap-2">
              <Bus className="w-5 h-5 text-blue-600" />
              <span>Identificación del vehículo</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Placa de rodaje</label>
                <input 
                  type="text" 
                  value={placa}
                  onChange={(e) => setPlaca(e.target.value.toUpperCase())}
                  pattern="^[A-Z0-9]{3}-[A-Z0-9]{3}$"
                  maxLength={7}
                  placeholder="ABC-123"
                  required
                  className="w-full border border-green-500 rounded-lg p-3 text-[14px] text-gray-900 focus:ring-green-500 focus:border-green-500 outline-none font-bold uppercase" 
                />
                <p className="text-[13px] text-green-700 font-medium mt-1.5">Formato MTC válido y habilitado</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Número VIN (Chasis)</label>
                <input 
                  type="text" 
                  value={vin}
                  onChange={(e) => setVin(e.target.value.toUpperCase())}
                  readOnly={!isNew}
                  pattern="^[A-HJ-NPR-Z0-9]{17}$"
                  maxLength={17}
                  title={!isNew ? "Inmutable por regla de negocio RN-ACT-004" : "Ingresa el código VIN"}
                  className={`w-full border rounded-lg p-3 text-[14px] outline-none font-mono uppercase ${!isNew ? 'border-slate-200 bg-slate-100 text-slate-600 cursor-not-allowed select-none' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500 text-gray-900'}`} 
                />
                {!isNew ? (
                  <p className="text-[12px] text-amber-700 font-semibold mt-1.5 leading-tight flex items-center gap-1">
                    <span>🔒 Inmutable según RN-ACT-004 (identificador pericial de chasis único).</span>
                  </p>
                ) : (
                  <p className="text-[12px] text-gray-500 font-medium mt-1.5 leading-tight flex items-center gap-1">
                    <span>Ingresa el identificador de chasis único.</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Marca</label>
                <select 
                  value={marca} 
                  onChange={(e) => setMarca(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Volvo">Volvo</option>
                  <option value="Scania">Scania</option>
                  <option value="Mercedes-Benz">Mercedes-Benz</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Modelo</label>
                <input 
                  type="text"
                  value={modelo}
                  onChange={(e) => setModelo(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Año de fabricación</label>
                <input 
                  type="number" 
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 focus:ring-blue-500 focus:border-blue-500" 
                  value={anio}
                  min={1990}
                  max={new Date().getFullYear() + 1}
                  required
                  onChange={(e) => setAnio(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Especificaciones técnicas */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 lg:p-6">
            <h2 className="text-[20px] font-bold text-gray-900 mb-5">Especificaciones técnicas</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">N.º de motor</label>
                <input 
                  type="text" 
                  value={motor}
                  onChange={(e) => setMotor(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 focus:ring-blue-500 focus:border-blue-500 font-mono" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Combustible</label>
                <select 
                  value={combustible}
                  onChange={(e) => setCombustible(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Diésel B5">Diésel B5</option>
                  <option value="GNV">GNV</option>
                  <option value="GLP">GLP</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Capacidad (asientos)</label>
                <input 
                  type="number" 
                  value={asientos}
                  onChange={(e) => setAsientos(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 focus:ring-blue-500 focus:border-blue-500" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Kilometraje actual</label>
                <input 
                  type="text" 
                  value={km}
                  onChange={(e) => setKm(e.target.value.replace(/[^0-9\s]/g, ''))}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 focus:ring-blue-500 focus:border-blue-500 font-bold" 
                />
                <p className="text-[12px] text-gray-500 mt-1.5">Sincronizado con telemetría IoT CAN Bus</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Configuración</label>
                <select 
                  value={configuracion}
                  onChange={(e) => setConfiguracion(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Bus dos pisos">Bus dos pisos (13m)</option>
                  <option value="Bus un piso">Bus un piso (11m)</option>
                  <option value="Bus articulado">Bus articulado (18m)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tanque de combustible (gal)</label>
                <input 
                  type="number" 
                  value={tanque}
                  onChange={(e) => setTanque(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 focus:ring-blue-500 focus:border-blue-500" 
                />
              </div>
            </div>
          </div>

          {/* Conductores asignados */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 lg:p-6">
            <h2 className="text-[20px] font-bold text-gray-900 mb-5">Conductores asignados</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Conductor titular</label>
                <select 
                  value={conductorTitular}
                  onChange={(e) => setConductorTitular(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Edwin Mendoza Lazo · Lic. A-IIIC">Edwin Mendoza Lazo · Lic. A-IIIC</option>
                  <option value="Mario Rojas Tito · Lic. A-IIIC">Mario Rojas Tito · Lic. A-IIIC</option>
                  <option value="Luis Canchari Ñaupari · Lic. A-IIIC">Luis Canchari Ñaupari · Lic. A-IIIC</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Conductor de relevo</label>
                <select 
                  value={conductorRelevo}
                  onChange={(e) => setConductorRelevo(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Pedro Sulca Ramos · Lic. A-IIIC">Pedro Sulca Ramos · Lic. A-IIIC</option>
                  <option value="Luis Canchari Ñaupari · Lic. A-IIIC">Luis Canchari Ñaupari · Lic. A-IIIC</option>
                  <option value="Mario Rojas Tito · Lic. A-IIIC">Mario Rojas Tito · Lic. A-IIIC</option>
                </select>
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="w-full xl:w-[400px] flex flex-col gap-6 xl:flex-shrink-0">
          
          {/* Estado Operativo */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase mb-4">Estado operativo</h3>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button 
                type="button"
                onClick={() => setEstadoOperativo('OPERATIVO')}
                className={`flex-1 py-2 text-[14px] font-semibold transition-colors ${
                  estadoOperativo === 'OPERATIVO' ? 'bg-[#0f172a] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Operativo
              </button>
              <button 
                type="button"
                onClick={() => setEstadoOperativo('EN_RUTA')}
                className={`flex-1 py-2 text-[14px] font-semibold transition-colors border-l border-gray-300 ${
                  estadoOperativo === 'EN_RUTA' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                En ruta
              </button>
              <button 
                type="button"
                onClick={() => setEstadoOperativo('MANTENIMIENTO')}
                className={`flex-1 py-2 text-[14px] font-semibold transition-colors border-l border-gray-300 ${
                  estadoOperativo === 'MANTENIMIENTO' ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Mantenimiento
              </button>
            </div>
          </div>

          {/* Dispositivo IoT */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase">Dispositivo IoT vinculado</h3>
              <span className={`text-[12px] font-bold px-2.5 py-1 rounded-full ${
                dispositivoVinculado ? 'bg-emerald-100 text-emerald-800' : 'bg-[#fef2f2] text-[#991b1b]'
              }`}>
                {dispositivoVinculado ? 'Vinculado' : 'Sin vincular'}
              </span>
            </div>
            
            <p className="text-[14px] text-gray-600 leading-relaxed mb-5">
              {dispositivoVinculado 
                ? 'El dispositivo está enviando telemetría MQTT activa en tiempo real.'
                : 'La unidad no transmitirá telemetría ni será evaluada por el modelo predictivo hasta vincular un dispositivo.'}
            </p>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Dispositivo disponible</label>
              <select className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500">
                <option>IOT-A1-0031 · 24:6F:28:A1:9C:04</option>
                <option>IOT-B2-0042 · 30:AE:A4:05:81:12</option>
              </select>
            </div>

            <button 
              type="button"
              onClick={() => setDispositivoVinculado(!dispositivoVinculado)}
              className="w-full bg-white border border-gray-300 text-gray-800 font-bold rounded-lg py-2.5 flex justify-center items-center hover:bg-gray-50 transition-colors shadow-sm"
            >
              <Link2 className="w-4 h-4 mr-2 text-gray-500" />
              {dispositivoVinculado ? 'Desvincular dispositivo' : 'Vincular dispositivo'}
            </button>
          </div>

          {/* Historial */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase mb-5">Historial de cambios</h3>
            <div className="space-y-4">
              <div className="flex gap-4 border-b border-gray-100 border-dashed pb-3">
                <span className="text-[14px] text-gray-400 font-mono w-20 shrink-0">12/09/26</span>
                <span className="text-[14px] text-gray-700">Relevo asignado: P. Sulca</span>
              </div>
              <div className="flex gap-4 border-b border-gray-100 border-dashed pb-3">
                <span className="text-[14px] text-gray-400 font-mono w-20 shrink-0">02/08/26</span>
                <span className="text-[14px] text-gray-700">Kilometraje ajustado a 97 900</span>
              </div>
              <div className="flex gap-4 pb-1">
                <span className="text-[14px] text-gray-400 font-mono w-20 shrink-0">15/07/26</span>
                <span className="text-[14px] text-gray-700">Unidad registrada por A. Paucar</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mt-auto pt-4">
            <button 
              type="button"
              onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades`)}
              className="flex-1 bg-white border border-gray-300 text-gray-800 font-bold rounded-lg py-3 flex justify-center items-center hover:bg-gray-50 transition-colors shadow-sm"
            >
              Cancelar
            </button>
            <button 
              type="button"
              onClick={handleSave} 
              className={`flex-[1.5] font-bold rounded-lg py-3 flex justify-center items-center transition-colors shadow-md ${saved ? 'bg-green-600 text-white' : 'bg-[#1d4ed8] text-white hover:bg-[#1e40af]'}`}
            >
              {saved ? <><Check className="w-5 h-5 mr-1.5" /> Unidad guardada</> : 'Guardar unidad'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
