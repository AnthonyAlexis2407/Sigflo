"""
Modelo predictivo por viaje (versión de la tesis SIGFLO).

Reproduce el modelo descrito en el Capítulo IV de la tesis: regresión logística con
pesos balanceados, entrenada sobre los datos operativos de 200 viajes y evaluada con
validación cruzada agrupada por unidad vehicular (cada unidad se predice con un modelo
que no vio ninguno de sus viajes). La etiqueta es la ocurrencia de una falla en los
cinco viajes siguientes y el umbral de decisión (0.16) prioriza la sensibilidad según
el criterio de costo asimétrico: una falla no anticipada cuesta más que una inspección.

Uso:
    python -m app.ml.por_viaje.entrenar_por_viaje        (desde APP_WEB/BACKEND)
"""
from pathlib import Path
import json

import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (accuracy_score, confusion_matrix, f1_score,
                             precision_score, recall_score, roc_auc_score)
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

BASE = Path(__file__).resolve().parent
DATASET = BASE / "dataset_viajes_200.csv"
SALIDA = BASE / "metricas_por_viaje.json"

# Variables operativas disponibles al cierre de cada viaje (sin sensores propios)
FEATURES = [
    "km_serv_obs",      # km recorridos desde el último servicio (orden de trabajo)
    "edad",             # antigüedad de la unidad en años
    "AID5",             # índice de exigencia de la ruta del viaje
    "exig_acum5",       # exigencia acumulada en los últimos cinco viajes
    "hallazgos_obs",    # hallazgos de la inspección del conductor
    "eventos_prev3",    # eventos de riesgo en los tres viajes previos
    "consumo_prev3",    # consumo medio (L/100 km) en los tres viajes previos
    "pasajeros",        # pasajeros transportados (manifiesto)
    "carga_kg",         # carga en bodega (manifiesto)
    "fallas_previas",   # fallas registradas previamente en la unidad
]
ETIQUETA = "falla_5_viajes"
UMBRAL = 0.16


def entrenar() -> dict:
    df = (pd.read_csv(DATASET, parse_dates=["fecha_salida"])
            .sort_values(["placa", "fecha_salida"]).reset_index(drop=True))
    y = df[ETIQUETA].to_numpy()
    prob = np.zeros(len(df))
    for placa in df["placa"].unique():
        m = (df["placa"] == placa).to_numpy()
        modelo = make_pipeline(StandardScaler(),
                               LogisticRegression(max_iter=2000, class_weight="balanced"))
        modelo.fit(df.loc[~m, FEATURES], y[~m])
        prob[m] = modelo.predict_proba(df.loc[m, FEATURES])[:, 1]
    pred = (prob >= UMBRAL).astype(int)
    tn, fp, fn, tp = confusion_matrix(y, pred).ravel()
    metricas = {
        "modelo": "Regresión logística (class_weight='balanced')",
        "validacion": "Validación cruzada agrupada por unidad vehicular",
        "viajes": int(len(df)),
        "viajes_positivos": int(y.sum()),
        "umbral": UMBRAL,
        "exactitud": round(accuracy_score(y, pred), 3),
        "sensibilidad": round(recall_score(y, pred), 3),
        "precision": round(precision_score(y, pred), 3),
        "f1": round(f1_score(y, pred), 3),
        "auc": round(roc_auc_score(y, prob), 3),
        "matriz_confusion": {"VN": int(tn), "FP": int(fp), "FN": int(fn), "VP": int(tp)},
        "features": FEATURES,
    }
    SALIDA.write_text(json.dumps(metricas, ensure_ascii=False, indent=2), encoding="utf-8")
    return metricas


if __name__ == "__main__":
    print(json.dumps(entrenar(), ensure_ascii=False, indent=2))
