import { useState, useEffect, useMemo } from 'react';
import TopHeader from '../components/TopHeader';
import { Play, UploadCloud, Check, RefreshCw, GitCompare, CheckCircle2, AlertTriangle } from 'lucide-react';
import { analiticaService, type ModeloPredictivo } from '../services/analiticaService';

const SENSIBILIDAD_MINIMA = 0.95;
const fmt = (v?: number | null) => (v === undefined || v === null ? '—' : v.toFixed(3).replace('.', ','));
const parse = (s?: string) => { try { return s ? JSON.parse(s) : {}; } catch { return {}; } };

export default function ModelosPredictivos() {
  const [modelos, setModelos] = useState<ModeloPredictivo[]>([]);
  const [retraining, setRetraining] = useState(false);
  const [deploying, setDeploying] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [aviso, setAviso] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  const cargarModelos = () =>
    analiticaService.getModelos().then(res => setModelos(Array.isArray(res) ? res : [])).catch(() => setModelos([]));

  useEffect(() => { cargarModelos(); }, []);

  const ordenados = useMemo(() => [...modelos].sort((a, b) =>
    new Date(b.fecha_entrenamiento).getTime() - new Date(a.fecha_entrenamiento).getTime()), [modelos]);
  const produccion = ordenados.find(m => m.estado === 'Producción');
  const candidata = ordenados.find(m => m.estado === 'Candidata');
  const referencia = produccion || candidata;
  const cm = parse(referencia?.matriz_confusion);
  const hip = parse(referencia?.hiperparametros);

  const notificar = (tipo: 'ok' | 'error', texto: string) => {
    setAviso({ tipo, texto });
    setTimeout(() => setAviso(null), 5000);
  };

  const reentrenar = async () => {
    setRetraining(true);
    try {
      const r: any = await analiticaService.reentrenarModelo();
      notificar('ok', `Reentrenamiento completado: versión ${r.nueva_version} registrada como candidata.`);
      await cargarModelos();
    } catch (e: any) {
      notificar('error', `No se pudo reentrenar: ${e.message}`);
    } finally {
      setRetraining(false);
    }
  };

  const desplegar = async () => {
    if (!candidata) return;
    setDeploying(true);
    try {
      await analiticaService.desplegarModelo(candidata.version);
      notificar('ok', `Versión ${candidata.version} desplegada en producción y recargada en caliente.`);
      setShowCompare(false);
      await cargarModelos();
    } catch (e: any) {
      notificar('error', e.message);
    } finally {
      setDeploying(false);
    }
  };

  const tarjetas = [
    { t: 'Recall (Sensibilidad)', v: referencia?.recall, d: 'Prioridad: minimizar FN' },
    { t: 'Precisión', v: referencia?.precision_score, d: 'Alertas confirmadas' },
    { t: 'F1-Score', v: referencia?.f1_score, d: 'Conjunto de prueba' },
    { t: 'AUC-ROC', v: referencia?.auc_roc, d: 'Discriminación global' },
  ];
  const filasComparacion: [string, keyof ModeloPredictivo][] = [
    ['Recall (Sensibilidad)', 'recall'], ['Precisión', 'precision_score'], ['F1-Score', 'f1_score'], ['AUC-ROC', 'auc_roc'],
  ];

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader breadcrumb="Análisis › Ciclo de vida del modelo de Machine Learning" title="Modelos predictivos" />

      {aviso && (
        <div className={`${aviso.tipo === 'ok' ? 'bg-emerald-600' : 'bg-red-600'} text-white px-6 py-2.5 flex items-center gap-2 text-xs font-semibold`}>
          {aviso.tipo === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          <span>{aviso.texto}</span>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 flex flex-col xl:flex-row gap-4 lg:gap-6 min-w-0">
        <div className="flex-1 flex flex-col gap-4 lg:gap-6 min-w-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {tarjetas.map(c => (
              <div key={c.t} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5">
                <h3 className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-3">{c.t}</h3>
                <p className="text-3xl lg:text-4xl font-black text-gray-900 mb-2 leading-none">{fmt(c.v as number)}</p>
                <p className="text-[12px] text-gray-500">{referencia ? `${c.d} · ${referencia.version}` : 'Sin modelos entrenados'}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-5 flex justify-between items-center border-b border-gray-100">
              <h2 className="text-[16px] font-bold text-gray-900">Registro de versiones</h2>
              <span className="text-[13px] text-gray-500 font-medium">Criterio de despliegue: recall ≥ 0,95 (RNF055)</span>
            </div>
            <div className="overflow-x-auto p-2">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="text-gray-500 font-bold text-[11px] uppercase border-b border-gray-200">
                  <tr>{['Versión', 'Algoritmo', 'Recall', 'Precisión', 'F1', 'AUC', 'Cost-Score', 'Estado', 'Fecha'].map(h =>
                    <th key={h} className="px-4 py-3">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[14px] text-gray-700">
                  {ordenados.length === 0 && (
                    <tr><td colSpan={9} className="px-4 py-6 text-center text-gray-500">
                      Aún no hay versiones registradas. Ejecute el reentrenamiento para entrenar el primer modelo.
                    </td></tr>
                  )}
                  {ordenados.map(m => (
                    <tr key={m.id_modelo} className={m.estado === 'Producción' ? 'bg-emerald-50/40' : m.estado === 'Candidata' ? 'bg-blue-50/30' : ''}>
                      <td className="px-4 py-3 font-bold font-mono text-[13px] text-gray-900">{m.version}</td>
                      <td className="px-4 py-3">{m.algoritmo}</td>
                      <td className="px-4 py-3 font-mono font-bold">{fmt(m.recall)}</td>
                      <td className="px-4 py-3 font-mono">{fmt(m.precision_score)}</td>
                      <td className="px-4 py-3 font-mono">{fmt(m.f1_score)}</td>
                      <td className="px-4 py-3 font-mono">{fmt(m.auc_roc)}</td>
                      <td className="px-4 py-3 font-mono">{fmt(parse(m.hiperparametros).cost_score)}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-full ${m.estado === 'Producción' ? 'bg-[#dcfce7] text-[#166534]' : m.estado === 'Candidata' ? 'bg-[#eff6ff] text-[#1d4ed8]' : 'bg-gray-100 text-gray-600'}`}>{m.estado}</span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[13px] text-gray-500">{new Date(m.fecha_entrenamiento).toLocaleString('es-PE')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {candidata ? (
            <div className="bg-[#f8fafc] rounded-xl border border-blue-200 p-5 flex flex-col md:flex-row justify-between md:items-center gap-4">
              <div>
                <h3 className="text-[16px] font-bold text-gray-900 mb-1">Versión candidata {candidata.version}</h3>
                <p className="text-[14px] text-gray-600">
                  {candidata.algoritmo} · Recall {fmt(candidata.recall)} ·{' '}
                  {(candidata.recall ?? 0) >= SENSIBILIDAD_MINIMA ? 'cumple el criterio de despliegue' : 'no cumple el criterio de despliegue'}
                </p>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowCompare(true)} className="bg-white border border-gray-300 text-gray-800 font-bold rounded-lg px-5 py-2.5 text-[14px] flex items-center gap-1.5">
                  <GitCompare className="w-4 h-4" /> Comparar métricas
                </button>
                <button type="button" onClick={desplegar} disabled={deploying || (candidata.recall ?? 0) < SENSIBILIDAD_MINIMA}
                  className="bg-[#1d4ed8] disabled:bg-gray-400 text-white font-bold rounded-lg px-5 py-2.5 text-[14px] flex items-center gap-1.5">
                  <UploadCloud className="w-4 h-4" /> {deploying ? 'Desplegando...' : 'Desplegar a producción'}
                </button>
              </div>
            </div>
          ) : produccion && (
            <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><Check className="w-5 h-5" /></div>
              <div>
                <h3 className="text-[16px] font-bold text-emerald-950">Versión {produccion.version} activa en producción</h3>
                <p className="text-[13px] text-emerald-800">El modelo evalúa la telemetría en tiempo real de las unidades en ruta.</p>
              </div>
            </div>
          )}
        </div>

        <div className="w-full xl:w-[380px] flex flex-col gap-6 xl:flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-[16px] font-bold text-gray-900 mb-5">Matriz de confusión {referencia ? `(${referencia.version})` : ''}</h2>
            <div className="grid grid-cols-2 gap-4 text-center mb-5">
              {[['TP', 'Verdadero positivo', 'bg-[#f0fdf4] text-[#15803d]'], ['FP', 'Falso positivo', 'bg-[#fefce8] text-[#a16207]'],
                ['FN', 'Falso negativo', 'bg-[#fef2f2] text-[#b91c1c]'], ['TN', 'Verdadero negativo', 'bg-[#f1f5f9] text-[#334155]']].map(([k, etq, cls]) => (
                <div key={k} className={`${cls} rounded-lg p-4 border border-gray-200`}>
                  <span className="block text-3xl font-black">{cm[k] ?? '—'}</span>
                  <span className="font-bold text-[13px]">{etq}</span>
                </div>
              ))}
            </div>
            <p className="text-[12px] text-gray-500 border-t border-gray-100 pt-4">
              Lecturas del conjunto de prueba. La función de costo penaliza 27 veces más un falso negativo que un falso positivo.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-[16px] font-bold text-gray-900 mb-5">Reentrenamiento</h2>
            <div className="space-y-4 mb-6 text-[14px]">
              {[['Lecturas del dataset', hip.dataset?.lecturas], ['Viajes (con falla)', hip.dataset ? `${hip.dataset.viajes} (${hip.dataset.viajes_con_falla})` : undefined],
                ['Balanceo de clases', 'SMOTE (solo entrenamiento)'], ['Validación', 'Cronológica por viajes 70/15/15'],
                ['Umbral de decisión', hip.umbral]].map(([k, v]) => (
                <div key={k as string} className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-gray-500">{k}</span><span className="font-bold text-gray-900">{v ?? '—'}</span>
                </div>
              ))}
            </div>
            <button type="button" onClick={reentrenar} disabled={retraining}
              className="w-full flex items-center justify-center text-[14px] font-bold rounded-lg px-4 py-3 border border-gray-300 bg-white hover:bg-gray-50 disabled:bg-blue-50">
              {retraining ? <><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Entrenando pipeline ML...</> : <><Play className="w-4 h-4 mr-2" /> Ejecutar reentrenamiento</>}
            </button>
          </div>
        </div>
      </div>

      {showCompare && candidata && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-4">
              <h3 className="text-lg font-bold text-gray-900">Comparativa: {produccion?.version ?? 'sin producción'} vs. {candidata.version}</h3>
              <button type="button" onClick={() => setShowCompare(false)} className="text-gray-400 text-xl font-bold">✕</button>
            </div>
            <table className="w-full text-sm mb-6">
              <thead className="bg-slate-50 text-gray-500 text-xs uppercase"><tr>
                <th className="py-2 px-3 text-left">Métrica</th><th className="py-2 px-3">Producción</th><th className="py-2 px-3">Candidata</th><th className="py-2 px-3">Delta</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-100 font-mono">
                {filasComparacion.map(([etq, k]) => {
                  const p = produccion?.[k] as number | undefined, c = candidata[k] as number;
                  const d = p !== undefined ? c - p : undefined;
                  return (
                    <tr key={etq}>
                      <td className="py-2 px-3 font-sans font-semibold">{etq}</td>
                      <td className="py-2 px-3 text-center">{fmt(p)}</td>
                      <td className="py-2 px-3 text-center font-bold text-blue-700">{fmt(c)}</td>
                      <td className={`py-2 px-3 text-center ${d === undefined ? '' : d >= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {d === undefined ? '—' : `${d >= 0 ? '+' : ''}${d.toFixed(3)}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setShowCompare(false)} className="border border-gray-300 rounded-lg px-4 py-2 font-bold">Cerrar</button>
              <button type="button" onClick={desplegar} disabled={(candidata.recall ?? 0) < SENSIBILIDAD_MINIMA}
                className="bg-[#1d4ed8] disabled:bg-gray-400 text-white rounded-lg px-4 py-2 font-bold">Desplegar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
