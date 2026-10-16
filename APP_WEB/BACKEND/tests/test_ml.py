import pytest
import pandas as pd
from datetime import datetime
from app.ml.features import calcular_features_ventana
from app.ml.predictor import Predictor

def test_features_ventana_deslizante():
    # Simulamos un dataframe de telemetría de 3 filas
    datos = [
        {"fecha_hora": "2026-10-06 10:00:00", "temperatura_motor_c": 80.0, "vibracion_rms_g": 1.0, "presion_aceite_psi": 50.0},
        {"fecha_hora": "2026-10-06 10:01:00", "temperatura_motor_c": 85.0, "vibracion_rms_g": 1.5, "presion_aceite_psi": 45.0},
        {"fecha_hora": "2026-10-06 10:02:00", "temperatura_motor_c": 90.0, "vibracion_rms_g": 2.0, "presion_aceite_psi": 40.0}
    ]
    df = pd.DataFrame(datos)
    
    # Calcular features con ventana 3
    df_feats = calcular_features_ventana(df, window_size=3)
    
    # Verificar columnas generadas
    assert "temperatura_motor_c_mean" in df_feats.columns
    assert "vibracion_rms_g_slope" in df_feats.columns
    
    # Verificaciones lógicas en la última fila (índice 2)
    last_row = df_feats.iloc[-1]
    assert last_row["temperatura_motor_c_max"] == 90.0
    assert last_row["temperatura_motor_c_mean"] == 85.0
    
    # Pendiente (slope) debe ser positiva para temp y negativa para presión
    assert last_row["temperatura_motor_c_slope"] > 0
    assert last_row["presion_aceite_psi_slope"] < 0

def test_predictor_fallback():
    # Inicializar predictor con un modelo falso para forzar fallback
    predictor = Predictor(artefacto_path="ruta/falsa.joblib")
    assert predictor.modelo_cargado is False
    
    payload = {
        "placa": "TEST-123",
        "velocidad_kmh": 60.0,
        "rpm": 1500,
        "temperatura_motor_c": 96.0, # Critico por regla
        "presion_aceite_psi": 40.0,
        "vibracion_rms_g": 1.2,
        "fecha_hora": "2026-10-06 10:00:00"
    }
    
    # Enviar al predictor
    res = predictor.predict(payload)
    
    assert res["is_ml"] is False
    assert res["severidad"] == "CRITICO"
    assert res["probabilidad"] == 0.0  # la regla no estima probabilidad
    
    # Verificar buffer
    assert len(predictor.buffer["TEST-123"]) == 1

def test_predictor_buffer_limit():
    predictor = Predictor(artefacto_path="ruta/falsa.joblib")
    
    payload = {
        "placa": "TEST-456",
        "velocidad_kmh": 60.0,
        "rpm": 1500,
        "temperatura_motor_c": 80.0,
        "presion_aceite_psi": 40.0,
        "vibracion_rms_g": 1.2,
        "fecha_hora": "2026-10-06 10:00:00"
    }
    
    # Enviar 15 lecturas
    for _ in range(15):
        predictor.predict(payload.copy())
        
    # El buffer no debe superar 10
    assert len(predictor.buffer["TEST-456"]) == 10


def test_predictor_modelo_entrenado_detecta_degradacion():
    """Con el artefacto de producción, una ventana con degradación progresiva debe clasificarse como CRÍTICO
    y entregar probabilidad, RUL y variables SHAP; una ventana normal no debe alertar."""
    from app.ml.predictor import ARTEFACTO
    if not ARTEFACTO.exists():
        pytest.skip("No hay modelo desplegado (ejecutar: python -m app.ml.train --desplegar)")
    p = Predictor()
    base = datetime(2026, 10, 6, 10, 0)
    from datetime import timedelta
    res = None
    for m in range(10):
        res = p.predict({"placa": "TEST-ML", "fecha_hora": (base + timedelta(minutes=m)).strftime("%Y-%m-%d %H:%M:%S"),
                         "lat": -11.85, "lng": -76.39, "velocidad_kmh": 60.0, "rpm": 1450,
                         "temperatura_motor_c": 89 + 2.0 * m, "presion_aceite_psi": 39 - 1.2 * m,
                         "vibracion_rms_g": 1.4 + 0.3 * m})
    assert res["is_ml"] is True and res["severidad"] == "CRITICO"
    assert 0 < res["probabilidad"] <= 1 and res["rul_horas"] >= 0 and len(res["top_shap"]) >= 1
    p2 = Predictor()
    for m in range(10):
        res = p2.predict({"placa": "TEST-N", "fecha_hora": (base + timedelta(minutes=m)).strftime("%Y-%m-%d %H:%M:%S"),
                          "lat": -11.85, "lng": -76.39, "velocidad_kmh": 62.0, "rpm": 1450,
                          "temperatura_motor_c": 89.0, "presion_aceite_psi": 39.3, "vibracion_rms_g": 1.4})
    assert res["severidad"] == "NORMAL"
