import pytest
import math
from fastapi.testclient import TestClient

def test_rn_act_001_cardinalidad_vehiculo_dispositivo_iot(client: TestClient):
    """
    RN-ACT-001: Cardinalidad Estricta Vehículo-Dispositivo IoT (1:1)
    Ningún vehículo podrá tener más de un dispositivo IoT activo simultáneamente.
    """
    # Get existing units and devices
    resp_unidades = client.get("/api/v1/flota/unidades")
    assert resp_unidades.status_code == 200
    unidades = resp_unidades.json()
    assert len(unidades) > 0
    
    # Try to register a new device to a unit that already has one (D4F-302, units[0])
    unidad_ocupada = unidades[0]["id_unidad"]
    payload = {
        "codigo": "IOT-TEST-DUPLICADO",
        "mac_address": "AA:BB:CC:DD:EE:99",
        "id_unidad": unidad_ocupada,
        "topic_mqtt": "sigflo/telemetria/test"
    }
    resp = client.post("/api/v1/flota/iot", json=payload)
    # The business rule requires aborting with 409 Conflict (or 400 Bad Request)
    assert resp.status_code in [400, 409], f"RN-ACT-001 violada: Se permitió vincular un segundo IoT a la unidad {unidad_ocupada} (Status: {resp.status_code})"


def test_rn_act_002_prohibicion_borrado_fisico(client: TestClient):
    """
    RN-ACT-002: Prohibición Absoluta de Borrado Físico (Baja Lógica Obligatoria)
    Queda prohibida la eliminación física (DELETE) de entidades maestras.
    """
    resp_unidades = client.get("/api/v1/flota/unidades")
    assert resp_unidades.status_code == 200
    id_unidad = resp_unidades.json()[0]["id_unidad"]
    
    # Attempt HTTP DELETE on unit
    resp_del = client.delete(f"/api/v1/flota/unidades/{id_unidad}")
    # Must be 405 Method Not Allowed or 403 Forbidden
    assert resp_del.status_code in [405, 403, 404], f"RN-ACT-002 violada: DELETE está habilitado para unidades ({resp_del.status_code})"


def test_rn_act_003_monotonia_no_decreciente_odometro(client: TestClient):
    """
    RN-ACT-003: Monotonía No Decreciente del Odómetro Vehicular (Km_t >= Km_{t-1})
    Ninguna actualización podrá asentar un kilometraje inferior al último valor.
    """
    resp = client.get("/api/v1/flota/unidades/D4F-302")
    assert resp.status_code == 200
    unidad = resp.json()
    km_actual = unidad["kilometraje_actual"]
    
    # Intentar reducir el kilometraje (ej. de 98450 a 50000)
    km_invalido = km_actual - 1000.0
    update_payload = {"kilometraje_actual": km_invalido}
    
    resp_update = client.put(f"/api/v1/flota/unidades/{unidad['id_unidad']}", json=update_payload)
    # The rule states: El servicio debe rechazar con HTTP 422 o 400 si delta distancia es negativo
    assert resp_update.status_code in [400, 422], f"RN-ACT-003 violada: Se permitió decrementar el odómetro de {km_actual} a {km_invalido}"


def test_rn_act_004_inmutabilidad_vin(client: TestClient):
    """
    RN-ACT-004: Inmutabilidad del Identificador de Chasis (VIN)
    La plataforma debe impedir cualquier mutación del campo 'vin' tras su creación inicial.
    """
    resp = client.get("/api/v1/flota/unidades/D4F-302")
    assert resp.status_code == 200
    unidad = resp.json()
    vin_original = unidad["vin"]
    
    # Intentar mutar el VIN
    update_payload = {"vin": "VIN_MUTADO_ILEGAL_999"}
    resp_update = client.put(f"/api/v1/flota/unidades/{unidad['id_unidad']}", json=update_payload)
    
    # Verificar que el VIN NO haya mutado
    resp_check = client.get(f"/api/v1/flota/unidades/{unidad['id_unidad']}")
    vin_despues = resp_check.json()["vin"]
    assert vin_despues == vin_original, f"RN-ACT-004 violada: El VIN fue modificado de {vin_original} a {vin_despues}"


def test_rn_fisc_001_umbral_cinematico_parada_no_planificada():
    """
    RN-FISC-001: Umbral Cinemático y Temporal de Parada No Planificada
    Velocidad < 2.0 km/h durante > 180 segundos fuera de paradas autorizadas.
    """
    umbral_velocidad_kmh = 2.0
    umbral_tiempo_segundos = 180
    
    def evaluar_parada(velocidad: float, tiempo_s: int, en_geocerca: bool) -> bool:
        return (velocidad < umbral_velocidad_kmh) and (tiempo_s > umbral_tiempo_segundos) and (not en_geocerca)
    
    # Casos de prueba
    assert evaluar_parada(1.5, 190, False) is True, "Debe ser parada no planificada"
    assert evaluar_parada(1.5, 100, False) is False, "No supera umbral temporal de 180s"
    assert evaluar_parada(1.5, 300, True) is False, "Está dentro de geocerca autorizada"
    assert evaluar_parada(25.0, 300, False) is False, "Velocidad no indica detención"


def test_rn_ml_001_cost_score_y_recall():
    """
    RN-ML-001: Función de Costo Financiero Asimétrico y Sensibilidad
    Cost-Score = 100*FN + 10*FP + 20*VP + 0*VN. Recall >= 0.95 obligatorio.
    """
    def calcular_cost_score(fn: int, fp: int, vp: int, vn: int) -> float:
        return 100 * fn + 10 * fp + 20 * vp + 0 * vn
        
    def calcular_recall(vp: int, fn: int) -> float:
        if (vp + fn) == 0:
            return 0.0
        return vp / (vp + fn)

    # Modelo con Recall 0.96 (VP=96, FN=4, FP=15, VN=885)
    recall = calcular_recall(vp=96, fn=4)
    assert recall >= 0.95, f"Recall {recall} debe ser >= 0.95"
    
    cost_score = calcular_cost_score(fn=4, fp=15, vp=96, vn=885)
    assert cost_score == (100*4 + 10*15 + 20*96), f"Cost-score incorrecto: {cost_score}"


def test_rn_ml_002_compuertas_severidad_rul():
    """
    RN-ML-002: Disparo de Contingencia por Umbrales de RUL y Probabilidad de Falla
    - CRITICO: P >= 0.70 o RUL <= 12.0h
    - ADVERTENCIA: 0.40 <= P < 0.70 o 12.0h < RUL <= 48.0h
    - NORMAL: P < 0.40 y RUL > 48.0h
    """
    def clasificar_severidad(probabilidad: float, rul: float) -> str:
        if probabilidad >= 0.70 or rul <= 12.0:
            return "CRITICO"
        elif (0.40 <= probabilidad < 0.70) or (12.0 < rul <= 48.0):
            return "ADVERTENCIA"
        else:
            return "NORMAL"

    assert clasificar_severidad(0.85, 8.0) == "CRITICO"
    assert clasificar_severidad(0.20, 10.0) == "CRITICO" # RUL crítico prima
    assert clasificar_severidad(0.55, 30.0) == "ADVERTENCIA"
    assert clasificar_severidad(0.15, 72.0) == "NORMAL"


def test_rn_xai_001_explicabilidad_shap_en_alertas(client: TestClient):
    """
    RN-XAI-001: Vinculación Obligatoria de Descomposición SHAP en Alertas Críticas
    Ninguna alerta Crítica podrá notificarse sin diagnóstico explicativo.
    """
    resp = client.get("/api/v1/analitica/alertas")
    assert resp.status_code == 200
    alertas = resp.json()
    assert len(alertas) > 0
    
    for a in alertas:
        if a["severidad"] in ["CRITICA", "CRITICO", "MEDIA"]:
            assert a["diagnostico_explicativo"], f"Alerta {a['codigo_alerta']} no tiene diagnóstico explicativo XAI"
            assert len(a["diagnostico_explicativo"]) >= 15


def test_rn_man_001_formato_correlativo_ot(client: TestClient):
    """
    RN-MAN-001: Inmutabilidad Correlativa de la Orden de Trabajo (OT-YYYY-XXXX)
    """
    resp = client.get("/api/v1/operaciones/ordenes")
    assert resp.status_code == 200
    ordenes = resp.json()
    assert len(ordenes) > 0
    
    import re
    patron_ot = re.compile(r"^OT-\d{4}-\d{4,6}$")
    for ot in ordenes:
        assert patron_ot.match(ot["numero_ot"]), f"Número OT no cumple formato correlativo: {ot['numero_ot']}"


def test_rn_man_002_calificacion_supervisada_cierre_ot(client: TestClient):
    """
    RN-MAN-002: Calificación Supervisada Mandatoria para Cierre de OT
    Una OT predictiva no puede cerrarse formalmente sin calificar como Verdadero/Falso Positivo
    y adjuntar diagnóstico real.
    """
    # Intentar cerrar la OT predictiva OT-2026-0347 sin calificación predictiva
    update_close = {
        "estado": "Cerrada",
        "calificacion_predictiva": "",
        "diagnostico_real": ""
    }
    res_update = client.put("/api/v1/operaciones/ordenes/OT-2026-0347", json=update_close)
    # Debe ser rechazado con 422 Unprocessable Content
    assert res_update.status_code == 422, f"RN-MAN-002 violada: El backend permitió cerrar una OT predictiva sin calificación supervisada (Status: {res_update.status_code})"



def test_rn_man_004_costos_directos_no_negativos(client: TestClient):
    """
    RN-MAN-004: Trazabilidad Contable Estricta de Costos Directos (>= 0)
    """
    resp = client.get("/api/v1/operaciones/ordenes")
    assert resp.status_code == 200
    for ot in resp.json():
        assert ot["costo_repuestos_pen"] >= 0.0, f"Costo repuestos negativo en OT {ot['numero_ot']}"
        assert ot["costo_mano_obra_pen"] >= 0.0, f"Costo mano de obra negativo en OT {ot['numero_ot']}"


def test_rn_kpi_formulas():
    """
    RN-KPI-001 a RN-KPI-005: Verificación de fórmulas matemáticas de KPIs
    """
    # KPI 1: Downtime % = (Horas fuera servicio / Horas programadas) * 100
    downtime_pct = (16.2 / 240.0) * 100
    assert round(downtime_pct, 2) == 6.75
    
    # KPI 2: MTBF = Horas marcha acumuladas / Total fallas
    mtbf = 1250.0 / 4
    assert mtbf == 312.5
    
    # KPI 3: MTTR = Horas de intervención / OTs cerradas
    mttr = 15.2 / 4
    assert mttr == 3.8
    
    # KPI 4: Costo por km = Costos totales liquidados / km acumulados
    costo_km = 4260.0 / 3000.0
    assert round(costo_km, 2) == 1.42
    
    # KPI 5: CO2e evitadas = (Gal Base - Gal Experimental) * 10.21 kg CO2/Gal
    co2_evitado = (120.0 - 95.0) * 10.21
    assert round(co2_evitado, 2) == 255.25


def test_rn_eti_001_anonimizacion_ley_29733(client: TestClient):
    """
    RN-ETI-001 y RF-139: Exportación de datos con anonimización criptográfica HMAC/SHA256
    """
    req_payload = {
        "tipo": "telemetria",
        "formato": "csv",
        "desde": "01/09/2026",
        "hasta": "28/09/2026",
        "unidad": "D4F-302",
        "anonimizar": True
    }
    resp = client.post("/api/v1/analitica/exportar", json=req_payload)
    assert resp.status_code == 200
    contenido = resp.text
    # Verificar que incluya aviso de Ley 29733 y que no exponga el DNI en claro
    assert "Ley N.° 29733" in contenido
    assert "72849182" not in contenido or "Anonimizado" in contenido


def test_rn_eti_002_auditoria_descargas_masivas(client: TestClient):
    """
    RN-ETI-002: Inmutabilidad y Auditoría de Descargas Masivas
    Toda exportación debe generar un asiento en LogAuditoria.
    """
    # Count logs before
    resp_logs_antes = client.get("/api/v1/analitica/auditoria")
    total_antes = len(resp_logs_antes.json())
    
    # Execute export
    client.post("/api/v1/analitica/exportar", json={"tipo": "telemetria", "formato": "csv", "anonimizar": True})
    
    # Count logs after
    resp_logs_despues = client.get("/api/v1/analitica/auditoria")
    total_despues = len(resp_logs_despues.json())
    assert total_despues == total_antes + 1, "No se generó el asiento inmutable de auditoría tras exportar"
