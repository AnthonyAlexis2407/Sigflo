"""
Inferencia en línea del modelo predictivo de SIGFLO (RF098-RF104).

Mantiene un búfer de las últimas 10 lecturas por unidad, calcula las características de la
ventana, estima la probabilidad calibrada de falla en los próximos 30 minutos, la vida útil
remanente (RUL) y las tres variables con mayor contribución SHAP traducidas a lenguaje de taller.
Si no hay modelo desplegado o la ventana está incompleta, aplica la regla de umbrales de respaldo.
"""
from datetime import datetime, timedelta
from pathlib import Path

import joblib
import numpy as np
import pandas as pd

from app.ml.features import calcular_features_ventana

ARTEFACTO = Path(__file__).resolve().parent / "artefactos" / "modelo_predictivo.joblib"
VENTANA = 10

TRADUCCION = {  # variable -> (nombre en lenguaje de taller, unidad)
    "temperatura_motor_c": ("Temperatura del motor", "°C"),
    "temperatura_motor_c_mean": ("Temperatura promedio del motor", "°C"),
    "temperatura_motor_c_max": ("Temperatura máxima del motor", "°C"),
    "temperatura_motor_c_std": ("Variabilidad térmica del motor", "°C"),
    "temperatura_motor_c_slope": ("Recalentamiento progresivo", "°C/min"),
    "vibracion_rms_g": ("Vibración RMS", "g"),
    "vibracion_rms_g_mean": ("Vibración persistente", "g"),
    "vibracion_rms_g_max": ("Pico de vibración", "g"),
    "vibracion_rms_g_std": ("Variabilidad de la vibración", "g"),
    "vibracion_rms_g_slope": ("Incremento progresivo de la vibración", "g/min"),
    "presion_aceite_psi": ("Presión de aceite", "psi"),
    "presion_aceite_psi_mean": ("Presión de aceite promedio", "psi"),
    "presion_aceite_psi_max": ("Presión de aceite máxima", "psi"),
    "presion_aceite_psi_std": ("Variabilidad de la presión de aceite", "psi"),
    "presion_aceite_psi_slope": ("Caída progresiva de la presión de aceite", "psi/min"),
    "velocidad_kmh": ("Velocidad", "km/h"),
    "rpm": ("Revoluciones del motor", "rpm"),
    "lat": ("Tramo de la ruta (latitud)", "°"),
    "lng": ("Tramo de la ruta (longitud)", "°"),
}
SUBSISTEMA = {"temperatura": "Sistema de refrigeración", "vibracion": "Rodamientos y transmisión",
              "presion": "Sistema de lubricación", "rpm": "Motor", "velocidad": "Conducción"}


class Predictor:
    def __init__(self, artefacto_path=ARTEFACTO):
        self.artefacto_path = Path(artefacto_path)
        self.buffer = {}  # placa -> lista de lecturas (máx. 10)
        self.load_model()

    def load_model(self):
        """Carga (o recarga en caliente) el artefacto de producción."""
        self.buffer = {}
        if self.artefacto_path.exists():
            art = joblib.load(self.artefacto_path)
            self.clf, self.calibrador = art["clasificador"], art.get("calibrador")
            self.umbral, self.rul_model = art["umbral"], art["regresor_rul"]
            self.explainer, self.features_list = art.get("explainer"), art["features"]
            self.version, self.algoritmo = art.get("version", "sin-version"), art.get("algoritmo", "")
            self.modelo_cargado = True
            print(f"Modelo ML cargado: {self.version} (umbral {self.umbral:.2f})")
        else:
            self.modelo_cargado = False
            print("No se encontró artefacto ML. Se usará la regla de umbrales de respaldo.")

    def predict(self, payload: dict) -> dict:
        placa = payload["placa"]
        ts = pd.to_datetime(payload.get("fecha_hora") or datetime.now())
        buf = self.buffer.setdefault(placa, [])
        if buf and ts - pd.to_datetime(buf[-1]["fecha_hora"]) > timedelta(minutes=10):
            buf.clear()  # nuevo viaje o pérdida prolongada de señal
        buf.append({**payload, "fecha_hora": ts})
        if len(buf) > VENTANA:
            buf.pop(0)
        if not self.modelo_cargado or len(buf) < VENTANA:
            return self._fallback_rule(payload)

        X = calcular_features_ventana(pd.DataFrame(buf), window_size=VENTANA).iloc[[-1]][self.features_list]
        cruda = float(self.clf.predict_proba(X)[0, 1])
        prob = float(self.calibrador.predict_proba(np.log([[max(min(cruda, 1 - 1e-6), 1e-6) / (1 - max(min(cruda, 1 - 1e-6), 1e-6))]]))[0, 1]) \
            if self.calibrador is not None else cruda
        rul_horas = max(0.0, float(self.rul_model.predict(X)[0])) / 60.0

        severidad = "CRITICO" if prob >= self.umbral else ("ADVERTENCIA" if prob >= self.umbral * 0.5 else "NORMAL")
        top = self._explicar(X)
        diagnostico = ""
        if severidad != "NORMAL":
            factores = "; ".join(f"{t['nombre']} ({t['medicion']})" for t in top) or "degradación combinada"
            diagnostico = (f"El modelo {self.algoritmo} ({self.version}) estima una probabilidad de falla de "
                           f"{prob:.0%} en los próximos 30 minutos. Factores principales: {factores}.")
        return {"severidad": severidad, "probabilidad": prob, "rul_horas": round(rul_horas, 2), "top_shap": top,
                "diagnostico": diagnostico, "subsistema": self._subsistema(top), "version_modelo": self.version,
                "is_ml": True}

    def _explicar(self, X):
        if self.explainer is None:
            return []
        entrada = self.clf[0].transform(X) if hasattr(self.clf, "steps") else X  # LR: espacio estandarizado
        sv = self.explainer.shap_values(entrada)
        sv = np.asarray(sv[1] if isinstance(sv, list) else sv)
        fila = sv[0, :, 1] if sv.ndim == 3 else sv[0]  # contribución a la clase "falla"
        orden = [i for i in np.argsort(-fila) if fila[i] > 0 and self.features_list[i] not in ("lat", "lng")][:3]
        salida = []
        for i in orden:
            var = self.features_list[i]
            nombre, unidad = TRADUCCION.get(var, (var, ""))
            salida.append({"variable": var, "nombre": nombre, "valor": f"+{fila[i]:.3f}", "unidad": "",
                           "medicion": f"{float(X.iloc[0, i]):.2f} {unidad}".strip()})
        return salida

    @staticmethod
    def _subsistema(top):
        for t in top:
            for clave, sub in SUBSISTEMA.items():
                if clave in t["variable"]:
                    return sub
        return "Motor"

    def _fallback_rule(self, payload):
        """Regla de respaldo: no estima probabilidad ni RUL, por eso se reportan en 0."""
        severidad = "NORMAL"
        if payload["vibracion_rms_g"] >= 2.5 or payload["temperatura_motor_c"] >= 95.0:
            severidad = "CRITICO"
        elif payload["vibracion_rms_g"] >= 1.8 or payload["temperatura_motor_c"] >= 90.0:
            severidad = "ADVERTENCIA"
        top = []
        if severidad != "NORMAL":
            top = [{"variable": "vibracion_rms_g", "nombre": "Vibración RMS (regla)", "valor": "", "unidad": "",
                    "medicion": f"{payload['vibracion_rms_g']} g"},
                   {"variable": "temperatura_motor_c", "nombre": "Temperatura del motor (regla)", "valor": "", "unidad": "",
                    "medicion": f"{payload['temperatura_motor_c']} °C"}]
        return {"severidad": severidad, "probabilidad": 0.0, "rul_horas": 0.0, "top_shap": top,
                "diagnostico": "Umbral estático superado (regla de respaldo; sin estimación de probabilidad ni RUL)."
                if severidad != "NORMAL" else "", "subsistema": "Motor (regla de umbrales)",
                "version_modelo": None, "is_ml": False}


predictor_global = Predictor()
