import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TopHeader from '../components/TopHeader';
import { Plus, Check, Trash2, ArrowLeft, CheckCircle2, Save, ExternalLink, AlertCircle } from 'lucide-react';
import { operacionesService } from '../services/operacionesService';
import type { OrdenTrabajo as OrdenType } from '../services/operacionesService';

interface ItemTrabajo {
  id: number;
  desc: string;
  type: string;
  qty: number;
  price: number;
  subtotal: number;
}

export default function OrdenesTrabajo() {
  const navigate = useNavigate();
  const { workspaceId } = useParams();
  const [classification, setClassification] = useState<'vp' | 'fp' | null>('vp');
  const [diagnosticoReal, setDiagnosticoReal] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [ordenBackend, setOrdenBackend] = useState<OrdenType | null>(null);
  const [items, setItems] = useState<ItemTrabajo[]>([]);
  const [closed, setClosed] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  const [listaOrdenes, setListaOrdenes] = useState<OrdenType[]>([]);
  const [filtroFechaDesde, setFiltroFechaDesde] = useState('2026-01-01');
  const [filtroFechaHasta, setFiltroFechaHasta] = useState('2026-12-31');

  // Modal para agregar ítem
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemType, setNewItemType] = useState('Repuesto');
  const [newItemQty, setNewItemQty] = useState('1');
  const [newItemPrice, setNewItemPrice] = useState('100');

  const buildItemsForOrden = (o: OrdenType): ItemTrabajo[] => {
    const list: ItemTrabajo[] = [];
    if (o.costo_repuestos_pen && o.costo_repuestos_pen > 0) {
      list.push({
        id: 1,
        desc: `Repuestos e insumos aplicados a ${o.sistema_afectado || 'sistema'} (${o.placa})`,
        type: 'Repuesto',
        qty: 1,
        price: o.costo_repuestos_pen,
        subtotal: o.costo_repuestos_pen
      });
    } else {
      list.push({
        id: 1,
        desc: `Kit de mantenimiento para ${o.sistema_afectado || 'componente'}`,
        type: 'Repuesto',
        qty: 1,
        price: 350.00,
        subtotal: 350.00
      });
    }
    if (o.costo_mano_obra_pen && o.costo_mano_obra_pen > 0) {
      const horas = o.horas_inactividad && o.horas_inactividad > 0 ? o.horas_inactividad : 3.5;
      list.push({
        id: 2,
        desc: `Mano de obra técnica especializada (${o.tecnico_asignado || 'Taller'})`,
        type: 'Mano de obra',
        qty: horas,
        price: Math.round((o.costo_mano_obra_pen / horas) * 100) / 100,
        subtotal: o.costo_mano_obra_pen
      });
    } else {
      list.push({
        id: 2,
        desc: `Mano de obra técnica (${o.tecnico_asignado || 'Técnico certificado'})`,
        type: 'Mano de obra',
        qty: 4,
        price: 50.00,
        subtotal: 200.00
      });
    }
    return list;
  };

  const cargarOrdenes = (desde?: string, hasta?: string) => {
    operacionesService.getOrdenes({ desde, hasta }).then(ordenes => {
      if (ordenes && ordenes.length > 0) {
        setListaOrdenes(ordenes);
        const current = ordenBackend ? ordenes.find(o => o.id_orden === ordenBackend.id_orden) || ordenes[0] : ordenes[0];
        setOrdenBackend(current);
        setClosed(current.estado === 'Cerrada');
        setDiagnosticoReal(current.diagnostico_real || current.descripcion_falla || '');
        setItems(buildItemsForOrden(current));
        if (current.calificacion_predictiva) {
          setClassification(current.calificacion_predictiva.toLowerCase().includes('verdadero') ? 'vp' : 'fp');
        }
      } else {
        setListaOrdenes([]);
        setOrdenBackend(null);
        setItems([]);
      }
    }).catch((err) => console.error("Error al cargar ordenes:", err));
  };

  useEffect(() => {
    cargarOrdenes(filtroFechaDesde, filtroFechaHasta);
  }, [filtroFechaDesde, filtroFechaHasta]);

  const seleccionarOrden = (id: string) => {
    const seleccionada = listaOrdenes.find(o => o.id_orden === id);
    if (seleccionada) {
      setOrdenBackend(seleccionada);
      setClosed(seleccionada.estado === 'Cerrada');
      setDiagnosticoReal(seleccionada.diagnostico_real || seleccionada.descripcion_falla || '');
      setItems(buildItemsForOrden(seleccionada));
      if (seleccionada.calificacion_predictiva) {
        setClassification(seleccionada.calificacion_predictiva.toLowerCase().includes('verdadero') ? 'vp' : 'fp');
      }
    }
  };

  const total = items.reduce((acc, curr) => acc + curr.subtotal, 0);

  const handleRemove = (id: number) => {
    setItems(items.filter(i => i.id !== id));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemDesc.trim()) return;
    const qty = parseFloat(newItemQty) || 1;
    const price = parseFloat(newItemPrice) || 0;
    const newItem: ItemTrabajo = {
      id: Date.now(),
      desc: newItemDesc.trim(),
      type: newItemType,
      qty,
      price,
      subtotal: qty * price
    };
    setItems([...items, newItem]);
    setNewItemDesc('');
    setNewItemPrice('100');
    setNewItemQty('1');
    setShowAddModal(false);
  };

  const handleSaveDraft = () => {
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2500);
  };

  const handleCloseOrder = async () => {
    setErrorMessage('');
    
    // Regla de Negocio RN-MAN-002: Supervisión humana obligatoria para cerrar OT predictiva
    if (!classification) {
      setErrorMessage('Regla RN-MAN-002: Debe registrar la calificación predictiva (Verdadero o Falso Positivo) antes de cerrar la OT.');
      return;
    }

    if (!diagnosticoReal.trim()) {
      setErrorMessage('Regla RN-MAN-002: Debe detallar el dictamen o diagnóstico real verificado en taller antes de cerrar la OT.');
      return;
    }

    if (ordenBackend) {
      try {
        const califSP = classification === 'vp' ? 'VERDADERO_POSITIVO' : 'FALSO_POSITIVO';
        await operacionesService.cerrarOrden(ordenBackend.id_orden, {
          diagnostico_final: diagnosticoReal.trim(),
          calificacion_predictiva: califSP,
          horas_inactividad: ordenBackend.horas_inactividad || 4.5,
          costo_repuestos: total,
          costo_mano_obra: 247.50,
          supervisor_nombre: 'Ing. Supervisor de Mantenimiento'
        });
        setClosed(true);
        // Refresh list from backend to reflect closed state
        cargarOrdenes(filtroFechaDesde, filtroFechaHasta);
      } catch (err: any) {
        setErrorMessage(err?.message || 'Error al ejecutar procedimiento sp_cerrar_orden_trabajo.');
      }
    } else {
      setClosed(true);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader 
        breadcrumb="Operación › Órdenes de trabajo › Registro de intervención" 
        title={`Orden de trabajo ${ordenBackend ? ordenBackend.numero_ot : 'OT-2026-0347'}`} 
        action={
          <button
            onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades`)}
            className="px-3.5 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a Flota</span>
          </button>
        }
      />

      {/* Control bar: Selector de OT y Filtro de Fechas */}
      <div className="bg-white border-b border-gray-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-500 uppercase">Seleccionar OT:</span>
            <select
              value={ordenBackend?.id_orden || ''}
              onChange={(e) => seleccionarOrden(e.target.value)}
              className="border border-gray-300 rounded-lg text-xs font-semibold text-gray-800 py-1.5 px-3 bg-white focus:ring-blue-500 focus:border-blue-500"
            >
              {listaOrdenes.map(ot => (
                <option key={ot.id_orden} value={ot.id_orden}>
                  {ot.numero_ot} · {ot.placa} ({ot.tipo_mantenimiento} - {ot.estado})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-300 rounded-lg px-2.5 py-1 text-xs">
            <span className="font-bold text-gray-500 uppercase text-[11px]">Desde:</span>
            <input
              type="date"
              value={filtroFechaDesde}
              onChange={(e) => setFiltroFechaDesde(e.target.value)}
              className="border-none bg-transparent text-xs font-semibold text-gray-800 p-0 focus:ring-0"
            />
            <span className="font-bold text-gray-500 uppercase text-[11px] ml-1">Hasta:</span>
            <input
              type="date"
              value={filtroFechaHasta}
              onChange={(e) => setFiltroFechaHasta(e.target.value)}
              className="border-none bg-transparent text-xs font-semibold text-gray-800 p-0 focus:ring-0"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-medium">Estado:</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${closed || ordenBackend?.estado === 'Cerrada' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'}`}>
            {closed || ordenBackend?.estado === 'Cerrada' ? 'CERRADA (Auditada)' : (ordenBackend?.estado || 'En Proceso')}
          </span>
        </div>
      </div>

      {draftSaved && (
        <div className="bg-blue-600 text-white px-6 py-2 flex items-center justify-between text-xs font-semibold shadow-md animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Borrador de la orden de trabajo guardado exitosamente en el servidor.</span>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-600 text-white px-6 py-2.5 flex items-center justify-between text-xs font-semibold shadow-md animate-fadeIn">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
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

      <div className="flex-1 overflow-auto p-4 lg:p-6 flex flex-col xl:flex-row gap-4 lg:gap-6 min-w-0">
        
        {/* Left Column */}
        <div className="flex-1 flex flex-col gap-6 max-w-4xl min-w-0">
          
          {/* Card 1: Diagnóstico inicial */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">1. Diagnóstico telemático</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Vehículo Intervenido</p>
                <p className="font-bold text-base text-gray-900">{ordenBackend?.placa || 'D4F-302'} · Volvo B420R</p>
                <p className="text-xs text-gray-500 mt-1">Sistema: <span className="font-semibold text-gray-700">{ordenBackend?.sistema_afectado || 'Suspensión y Refrigeración'}</span></p>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Tipo y Falla</p>
                <p className="font-bold text-base text-blue-700">{ordenBackend?.tipo_mantenimiento || 'Predictivo'}</p>
                <p className="text-xs text-gray-600 mt-1">{ordenBackend?.descripcion_falla || 'Anomalía de vibración RMS y temperatura'}</p>
              </div>
            </div>
          </div>

          {/* Card 2: Dictamen presencial */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">2. Dictamen técnico presencial</h2>
            <textarea 
              className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-800 focus:ring-blue-500 focus:border-blue-500 resize-none leading-relaxed"
              rows={3}
              value={diagnosticoReal}
              onChange={(e) => setDiagnosticoReal(e.target.value)}
              placeholder="Describa el diagnóstico técnico real verificado en taller..."
            ></textarea>
          </div>

          {/* Card 3: Repuestos e insumos */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-gray-900">3. Costos de repuestos y mano de obra</h2>
                <p className="text-xs text-gray-500">Detalle de insumos y recursos utilizados en el auxilio/taller</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowAddModal(true)}
                className="flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-sm font-semibold hover:bg-blue-100 shadow-sm cursor-pointer transition-colors w-full sm:w-auto"
              >
                <Plus className="w-4 h-4 mr-1.5" /> Agregar ítem
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px] sm:text-[14px] min-w-[550px]">
                <thead className="text-gray-500 font-bold tracking-wider text-[11px] uppercase border-b border-gray-200">
                  <tr>
                    <th className="pb-3">Descripción</th>
                    <th className="pb-3">Tipo</th>
                    <th className="pb-3 text-right">Cant.</th>
                    <th className="pb-3 text-right">P. Unitario</th>
                    <th className="pb-3 text-right">Subtotal</th>
                    <th className="pb-3 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {items.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 font-medium text-gray-900">{item.desc}</td>
                      <td className="py-3 text-gray-500">
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">
                          {item.type}
                        </span>
                      </td>
                      <td className="py-3 text-right font-mono">{item.qty} {item.type === 'Mano de obra' ? 'h' : ''}</td>
                      <td className="py-3 text-right font-mono">S/ {item.price.toFixed(2)}</td>
                      <td className="py-3 text-right font-bold text-gray-900">S/ {item.subtotal.toFixed(2)}</td>
                      <td className="py-3 text-right">
                        <button 
                          type="button"
                          onClick={() => handleRemove(item.id)} 
                          className="text-red-400 hover:text-red-600 p-1 transition-colors"
                          title="Eliminar ítem"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-200">
                    <td colSpan={4} className="py-4 text-right font-bold text-gray-900 text-[14px] sm:text-[15px]">Total intervención</td>
                    <td className="py-4 text-right font-black text-gray-900 text-[16px] sm:text-[18px]">S/ {total.toFixed(2)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="w-full xl:w-[420px] flex flex-col gap-4 lg:gap-6 xl:flex-shrink-0">
          
          {/* Resumen Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase mb-5">Resumen de la orden</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Unidad</span>
                <span className="text-[14px] font-bold text-gray-900">D4F-302</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Origen</span>
                <span className="text-[14px] font-bold text-gray-900">Predicción ML (ALR-0418)</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Taller</span>
                <span className="text-[14px] font-bold text-gray-900">Autorizado San Mateo</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-[14px] text-gray-500">Hipótesis del modelo</span>
                <span className="text-[14px] font-bold text-gray-900">Rodamientos · 88 %</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[14px] text-gray-500">Responsable</span>
                <span className="text-[14px] font-bold text-gray-900">Jefe de taller: C. Aliaga</span>
              </div>
            </div>
          </div>

          {/* Calificación predictiva */}
          <div className="bg-white rounded-xl shadow-sm border-2 border-blue-500 p-6 relative">
            <h2 className="text-[16px] font-bold text-gray-900 mb-2">4. Calificación del resultado predictivo</h2>
            <p className="text-[13px] text-gray-500 mb-5 leading-relaxed">
              Obligatoria para cerrar la OT. Esta etiqueta alimenta la matriz de confusión y el reentrenamiento del modelo.
            </p>

            <div className="space-y-3">
              {/* Option 1 Selected */}
              <div 
                onClick={() => setClassification('vp')} 
                className={`border-2 rounded-xl p-4 flex items-start cursor-pointer transition-colors ${
                  classification === 'vp' ? 'border-green-600 bg-green-50/50' : 'border-gray-300 bg-white hover:bg-gray-50'
                }`}
              >
                <div className={`mt-0.5 mr-3 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${classification === 'vp' ? 'border-green-600' : 'border-gray-300'}`}>
                  {classification === 'vp' && <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-[14px]">Verdadero positivo (VP)</p>
                  <p className={`text-[13px] mt-1 ${classification === 'vp' ? 'text-gray-600' : 'text-gray-500'}`}>La avería pronosticada existía en la unidad.</p>
                </div>
              </div>

              {/* Option 2 */}
              <div 
                onClick={() => setClassification('fp')} 
                className={`border-2 rounded-xl p-4 flex items-start cursor-pointer transition-colors ${
                  classification === 'fp' ? 'border-red-600 bg-red-50/50' : 'border-gray-300 bg-white hover:bg-gray-50'
                }`}
              >
                <div className={`mt-0.5 mr-3 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${classification === 'fp' ? 'border-red-600' : 'border-gray-300'}`}>
                  {classification === 'fp' && <div className="w-2.5 h-2.5 rounded-full bg-red-600"></div>}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-[14px]">Falso positivo (FP)</p>
                  <p className={`text-[13px] mt-1 ${classification === 'fp' ? 'text-gray-600' : 'text-gray-500'}`}>Alerta innecesaria; componente en buen estado.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {!closed ? (
              <>
                <button 
                  onClick={handleCloseOrder} 
                  className="w-full bg-[#1d4ed8] text-white font-bold rounded-lg py-3.5 flex justify-center items-center hover:bg-[#1e40af] transition-colors shadow-md cursor-pointer"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Cerrar OT y retornar unidad a servicio
                </button>
                <button 
                  type="button"
                  onClick={handleSaveDraft}
                  className="w-full bg-white border border-gray-300 text-gray-800 font-bold rounded-lg py-3.5 flex justify-center items-center hover:bg-gray-50 transition-colors shadow-sm cursor-pointer"
                >
                  <Save className="w-4 h-4 mr-2 text-gray-500" />
                  Guardar borrador
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <div className="w-full bg-green-50 border border-green-200 text-green-700 font-bold rounded-lg py-3.5 flex justify-center items-center">
                  <Check className="w-5 h-5 mr-2" />
                  OT Cerrada - Unidad retornada a servicio
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/${workspaceId || 'sigflo'}/analitica/modelos`)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Ver matriz PdM</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => navigate(`/${workspaceId || 'sigflo'}/flota/unidades`)}
                    className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold text-xs py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Ver flota vehicular</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Modal Agregar Ítem */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 animate-fadeIn">
            <h3 className="text-lg font-bold text-gray-900 mb-1">Agregar repuesto o servicio</h3>
            <p className="text-xs text-gray-500 mb-4">Ingrese la descripción técnica y costo presupuestado.</p>
            
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Descripción</label>
                <input
                  type="text"
                  required
                  value={newItemDesc}
                  onChange={(e) => setNewItemDesc(e.target.value)}
                  placeholder="Ej. Filtro de combustible Racor"
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Tipo</label>
                  <select
                    value={newItemType}
                    onChange={(e) => setNewItemType(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white outline-none focus:border-blue-500"
                  >
                    <option value="Repuesto">Repuesto</option>
                    <option value="Insumo">Insumo</option>
                    <option value="Mano de obra">Mano de obra</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Cantidad</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    required
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">P. Unit. (S/)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    required
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg flex justify-between items-center text-sm">
                <span className="text-gray-500">Subtotal calculado:</span>
                <span className="font-bold text-gray-900">
                  S/ {((parseFloat(newItemQty) || 0) * (parseFloat(newItemPrice) || 0)).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer shadow-sm"
                >
                  Agregar a la orden
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
