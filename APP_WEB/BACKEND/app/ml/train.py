"""
Pipeline de entrenamiento del modelo predictivo de SIGFLO (RF105-RF108, RNF055-RNF060).

Uso (desde APP_WEB/BACKEND):
    python -m app.ml.train               # entrena y registra una versión candidata
    python -m app.ml.train --desplegar   # además la deja como modelo de producción
"""
import json
import os
import shutil
import sys
from datetime import datetime
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[2]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

import joblib
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import shap
from imblearn.over_sampling import SMOTE
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (accuracy_score, confusion_matrix, f1_score, mean_absolute_error,
                             precision_score, recall_score, roc_auc_score, roc_curve)
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from xgboost import XGBClassifier

from app.ml.features import calcular_features_ventana

DATASET = BACKEND_DIR / "scripts" / "dataset_telemetria.csv"
ARTEFACTOS = BACKEND_DIR / "app" / "ml" / "artefactos"
MODELO_PRODUCCION = ARTEFACTOS / "modelo_predictivo.joblib"
SEMILLA = 42
VENTANA = 10
SENSIBILIDAD_MINIMA = 0.95                      # RNF055
COSTOS = {"TP": 3.0, "FP": 1.0, "FN": 27.0}     # costo relativo FN:FP = 27:1
EXCLUIDAS = {"id_viaje", "placa", "fecha_hora", "km", "falla_proxima", "minutos_a_falla",
             "en_degradacion", "nivel_combustible_pct"}


def cost_score(y, pred):
    """Cost-Score normalizado (Lins et al.): 0 = costo mínimo; 1 = costo de no anticipar ninguna falla."""
    tn, fp, fn, tp = confusion_matrix(y, pred, labels=[0, 1]).ravel()
    c = tp * COSTOS["TP"] + fp * COSTOS["FP"] + fn * COSTOS["FN"]
    cmin, cbase = (tp + fn) * COSTOS["TP"], (tp + fn) * COSTOS["FN"]
    return float((c - cmin) / (cbase - cmin)) if cbase > cmin else float("nan")


def metricas(y, pred, prob=None):
    tn, fp, fn, tp = confusion_matrix(y, pred, labels=[0, 1]).ravel()
    m = {"exactitud": accuracy_score(y, pred), "sensibilidad": recall_score(y, pred, zero_division=0),
         "precision": precision_score(y, pred, zero_division=0), "f1": f1_score(y, pred, zero_division=0),
         "auc": roc_auc_score(y, prob) if prob is not None else None, "cost_score": cost_score(y, pred),
         "cm": {"TN": int(tn), "FP": int(fp), "FN": int(fn), "TP": int(tp)}}
    return {k: (round(float(v), 4) if isinstance(v, (float, np.floating)) else v) for k, v in m.items()}


def regla_umbrales(df):
    """Regla vigente antes del modelo: CRÍTICO si vibración >= 2.5 g o temperatura >= 95 °C."""
    return ((df["vibracion_rms_g"] >= 2.5) | (df["temperatura_motor_c"] >= 95.0)).astype(int).values


def _logit(p):
    p = np.clip(np.asarray(p, dtype=float), 1e-6, 1 - 1e-6)
    return np.log(p / (1 - p)).reshape(-1, 1)


def _umbral(y, prob):
    """Menor Cost-Score entre los umbrales con sensibilidad >= 0.95; si ninguno la alcanza, el de menor costo."""
    candidatos = []
    for u in np.arange(0.02, 0.98, 0.01):
        pred = (prob >= u).astype(int)
        candidatos.append((recall_score(y, pred, zero_division=0) >= SENSIBILIDAD_MINIMA, cost_score(y, pred), float(round(u, 2))))
    validos = [c for c in candidatos if c[0]] or candidatos
    return min(validos, key=lambda c: c[1])[2]


def _anticipacion(df, pred):
    """Minutos antes de la falla en que se emite la primera alerta, solo dentro de la fase de degradación."""
    d = df.assign(alerta=pred)
    vals = [g.loc[g.alerta == 1, "minutos_a_falla"].max() if (g.alerta == 1).any() else 0.0
            for _, g in d[d.en_degradacion == 1].groupby("id_viaje")]
    return round(float(np.mean(vals)), 1) if vals else 0.0


def train_pipeline(csv_path=DATASET, out_dir=ARTEFACTOS, desplegar=False):
    out_dir = Path(out_dir); out_dir.mkdir(parents=True, exist_ok=True)
    print("Iniciando pipeline de entrenamiento ML...")
    df = calcular_features_ventana(pd.read_csv(csv_path), window_size=VENTANA, agrupador="id_viaje")
    features = [c for c in df.columns if c not in EXCLUIDAS]

    # Partición cronológica por viajes 70/15/15 (evita fuga temporal)
    viajes = df.groupby("id_viaje")["fecha_hora"].min().sort_values().index.tolist()
    n = len(viajes)
    tr = df[df.id_viaje.isin(viajes[:int(.70 * n)])]
    va = df[df.id_viaje.isin(viajes[int(.70 * n):int(.85 * n)])]
    te = df[df.id_viaje.isin(viajes[int(.85 * n):])]
    X_res, y_res = SMOTE(random_state=SEMILLA).fit_resample(tr[features], tr["falla_proxima"])  # solo entrenamiento

    candidatos = {
        "Regresión logística": make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)),
        "Random Forest": RandomForestClassifier(n_estimators=300, max_depth=12, n_jobs=-1, random_state=SEMILLA),
        "XGBoost": XGBClassifier(n_estimators=400, max_depth=5, learning_rate=0.05, subsample=0.9,
                                 colsample_bytree=0.9, eval_metric="aucpr", random_state=SEMILLA, n_jobs=-1),
    }
    resultados, entrenados = {}, {}
    for nombre, clf in candidatos.items():
        print(f"Entrenando {nombre}...")
        clf.fit(X_res, y_res)
        # Calibración de Platt sobre validación: la probabilidad mostrada al usuario es interpretable
        cal = LogisticRegression().fit(_logit(clf.predict_proba(va[features])[:, 1]), va["falla_proxima"])
        p_va = cal.predict_proba(_logit(clf.predict_proba(va[features])[:, 1]))[:, 1]
        p_te = cal.predict_proba(_logit(clf.predict_proba(te[features])[:, 1]))[:, 1]
        umbral = _umbral(va["falla_proxima"], p_va)
        resultados[nombre] = {"umbral": umbral,
                              "validacion": metricas(va["falla_proxima"], (p_va >= umbral).astype(int), p_va),
                              "prueba": metricas(te["falla_proxima"], (p_te >= umbral).astype(int), p_te)}
        entrenados[nombre] = (clf, cal, p_te)

    mejor = min(resultados, key=lambda k: resultados[k]["validacion"]["cost_score"])
    clf, cal, p_te = entrenados[mejor]
    umbral = resultados[mejor]["umbral"]
    pred_te = (p_te >= umbral).astype(int)
    regla = regla_umbrales(te)
    resultados["Regla de umbrales"] = {"umbral": None, "validacion": None, "prueba": metricas(te["falla_proxima"], regla)}

    normales = te[te.groupby("id_viaje")["en_degradacion"].transform("max") == 0]
    horas = len(normales) / 60
    p_norm = cal.predict_proba(_logit(clf.predict_proba(normales[features])[:, 1]))[:, 1]

    # Vida útil remanente (RF099): minutos hasta la falla durante la degradación
    deg_tr, deg_te = tr[tr.en_degradacion == 1], te[te.en_degradacion == 1]
    rul = RandomForestRegressor(n_estimators=200, max_depth=10, n_jobs=-1, random_state=SEMILLA)
    rul.fit(deg_tr[features], deg_tr["minutos_a_falla"])
    mae_rul = float(mean_absolute_error(deg_te["minutos_a_falla"], rul.predict(deg_te[features])))

    # Explicabilidad SHAP (RF101-RF102)
    muestra = te[features].sample(min(1000, len(te)), random_state=SEMILLA)
    es_arbol = mejor in ("Random Forest", "XGBoost")
    if es_arbol:
        explainer = shap.TreeExplainer(clf)
        sv = explainer.shap_values(muestra)
    else:
        explainer = shap.LinearExplainer(clf[-1], clf[0].transform(X_res.sample(500, random_state=SEMILLA)))
        sv = explainer.shap_values(clf[0].transform(muestra))
    sv = np.asarray(sv[1] if isinstance(sv, list) else sv)
    sv = sv[:, :, 1] if sv.ndim == 3 else sv
    importancia = pd.Series(np.abs(sv).mean(axis=0), index=features).sort_values(ascending=False)

    slug = {"Regresión logística": "RegLog", "Random Forest": "RandomForest", "XGBoost": "XGBoost"}[mejor]
    version = f"{slug}-v{datetime.now().strftime('%Y%m%d%H%M')}"
    reporte = {
        "version": version, "modelo_seleccionado": mejor, "umbral_optimo": umbral,
        "dataset": {"lecturas": int(len(df)), "viajes": n, "viajes_con_falla": int(df.groupby("id_viaje")["en_degradacion"].max().sum()),
                    "lecturas_prefalla": int(df["falla_proxima"].sum()), "entrenamiento": len(tr),
                    "validacion": len(va), "prueba": len(te), "entrenamiento_tras_smote": int(len(y_res))},
        "metricas_ml": resultados[mejor]["prueba"],
        "metricas_regla_actual": resultados["Regla de umbrales"]["prueba"],
        "comparacion_modelos": resultados,
        "anticipacion_media_min": {"modelo": _anticipacion(te, pred_te), "regla": _anticipacion(te, regla)},
        "falsas_alarmas_por_100h_viajes_normales": {"modelo": round(float((p_norm >= umbral).sum() / horas * 100), 2),
                                                    "regla": round(float(regla_umbrales(normales).sum() / horas * 100), 2)},
        "rul_mae_minutos": round(mae_rul, 2),
        "importancia_shap": importancia.round(4).to_dict(),
        "features_usadas": features,
    }
    artefacto = out_dir / f"modelo_{version}.joblib"
    joblib.dump({"clasificador": clf, "calibrador": cal, "umbral": umbral, "regresor_rul": rul,
                 "explainer": explainer, "features": features, "version": version,
                 "algoritmo": mejor}, artefacto)
    reporte["artefacto"] = str(artefacto)
    (out_dir / "metricas.json").write_text(json.dumps(reporte, indent=2, ensure_ascii=False))
    (out_dir / f"metricas_{version}.json").write_text(json.dumps(reporte, indent=2, ensure_ascii=False))
    _figuras(out_dir, te, entrenados, resultados, mejor, pred_te, importancia)
    if desplegar:
        shutil.copyfile(artefacto, MODELO_PRODUCCION)
    print(f"Modelo seleccionado: {mejor} | umbral {umbral} | artefacto {artefacto.name}")
    return reporte


def _figuras(out_dir, te, entrenados, resultados, mejor, pred_te, importancia):
    y = te["falla_proxima"]
    cm = confusion_matrix(y, pred_te, labels=[0, 1])
    fig, ax = plt.subplots(figsize=(4.8, 4.2)); ax.imshow(cm, cmap="Blues")
    for (i, j), v in np.ndenumerate(cm):
        ax.text(j, i, f"{v:,}", ha="center", va="center", color="white" if v > cm.max() / 2 else "black", fontsize=12)
    ax.set_xticks([0, 1], ["Sin prefalla", "Prefalla"]); ax.set_yticks([0, 1], ["Sin prefalla", "Prefalla"])
    ax.set_xlabel("Predicción"); ax.set_ylabel("Valor real"); ax.set_title(f"Matriz de confusión – {mejor}")
    fig.tight_layout(); fig.savefig(out_dir / "matriz_confusion.png", dpi=200); plt.close(fig)

    fig, ax = plt.subplots(figsize=(5.5, 4.2))
    for nombre, (_, _, p) in entrenados.items():
        fpr, tpr, _ = roc_curve(y, p)
        ax.plot(fpr, tpr, label=f"{nombre} (AUC = {resultados[nombre]['prueba']['auc']:.3f})")
    ax.plot([0, 1], [0, 1], "--", color="gray"); ax.set_xlabel("Tasa de falsos positivos")
    ax.set_ylabel("Sensibilidad"); ax.set_title("Curvas ROC – conjunto de prueba"); ax.legend(fontsize=8)
    fig.tight_layout(); fig.savefig(out_dir / "roc_comparacion.png", dpi=200); plt.close(fig)

    from app.ml.predictor import TRADUCCION
    top = importancia.head(10)[::-1]
    fig, ax = plt.subplots(figsize=(6.5, 4.2))
    ax.barh([TRADUCCION.get(k, (k, ""))[0] for k in top.index], top.values, color="#2E75B6")
    ax.set_xlabel("Importancia media |SHAP|"); ax.set_title(f"Variables más influyentes (SHAP) – {mejor}", fontsize=10)
    fig.tight_layout(); fig.savefig(out_dir / "shap_summary.png", dpi=200); plt.close(fig)

    nombres = list(resultados)
    fig, ax = plt.subplots(figsize=(7.5, 4.2)); x = np.arange(len(nombres)); w = 0.25
    for k, (met, etq) in enumerate([("sensibilidad", "Sensibilidad"), ("precision", "Precisión"), ("f1", "F1-Score")]):
        ax.bar(x + (k - 1) * w, [resultados[nm]["prueba"][met] for nm in nombres], w, label=etq)
    ax.set_xticks(x, nombres, fontsize=8); ax.set_ylim(0, 1.05); ax.legend()
    ax.set_title("Comparación de métodos – conjunto de prueba")
    fig.tight_layout(); fig.savefig(out_dir / "comparacion_metodos.png", dpi=200); plt.close(fig)


if __name__ == "__main__":
    r = train_pipeline(desplegar="--desplegar" in sys.argv)
    print(json.dumps({k: r[k] for k in ("version", "modelo_seleccionado", "umbral_optimo", "dataset", "metricas_ml",
                                        "metricas_regla_actual", "anticipacion_media_min",
                                        "falsas_alarmas_por_100h_viajes_normales", "rul_mae_minutos")},
                     indent=2, ensure_ascii=False))
