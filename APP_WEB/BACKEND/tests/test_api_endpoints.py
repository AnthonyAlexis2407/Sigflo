import pytest
from fastapi.testclient import TestClient

def test_api_auth_login_valido(client: TestClient):
    """RF-001 / RF-002: Iniciar sesión con credenciales válidas"""
    resp = client.post("/api/v1/auth/login", json={"username": "admin@sigflo.com", "password": "admin"})
    assert resp.status_code == 200, f"Login falló: {resp.text}"
    data = resp.json()
    assert "access_token" in data
    assert data["user"]["email"] == "admin@sigflo.com"
    assert data["user"]["rol"] == "Administrador"

def test_api_auth_login_invalido(client: TestClient):
    """RF-002: Rechazo con credenciales erróneas"""
    resp = client.post("/api/v1/auth/login", json={"username": "admin@sigflo.com", "password": "password_incorrecto"})
    assert resp.status_code == 400
    assert "incorrectos" in resp.json()["detail"].lower()

def test_api_auth_conductor_login(client: TestClient):
    """RF-081: Iniciar sesión de conductor en cabina"""
    resp = client.post("/api/v1/auth/login-conductor", json={"identificador": "45128736", "password": "123"})
    assert resp.status_code == 200
    data = resp.json()
    assert "conductor" in data
    assert "access_token" in data

def test_api_flota_unidades_list_and_get(client: TestClient):
    """RF-015 & RF-016: Listado y detalle de unidades vehiculares"""
    resp = client.get("/api/v1/flota/unidades")
    assert resp.status_code == 200
    unidades = resp.json()
    assert len(unidades) >= 5
    
    placa = unidades[0]["placa"]
    resp_detalle = client.get(f"/api/v1/flota/unidades/{placa}")
    assert resp_detalle.status_code == 200
    assert resp_detalle.json()["placa"] == placa

def test_api_flota_conductores(client: TestClient):
    """RF-023: Obtención de conductores de la flota"""
    resp = client.get("/api/v1/flota/conductores")
    assert resp.status_code == 200
    assert len(resp.json()) > 0

def test_api_flota_iot(client: TestClient):
    """RF-030: Listado de dispositivos IoT"""
    resp = client.get("/api/v1/flota/iot")
    assert resp.status_code == 200
    assert len(resp.json()) >= 3

def test_api_operaciones_paradas_list_and_validar(client: TestClient):
    """RF-079 & RF-080: Listar y validar paradas no planificadas"""
    resp = client.get("/api/v1/operaciones/paradas")
    assert resp.status_code == 200
    paradas = resp.json()
    assert len(paradas) > 0
    
    p = paradas[0]
    id_evento = p["id_evento"]
    resp_val = client.post(f"/api/v1/operaciones/paradas/{id_evento}/validar", json={"estado_validacion": "Justificada"})
    assert resp_val.status_code == 200
    assert resp_val.json()["estado_validacion"] == "Justificada"

    # RN-FISC-002: Dictamen pericial con payload flexible del frontend
    resp_dic = client.post(
        f"/api/v1/operaciones/paradas/{id_evento}/dictaminar",
        json={"dictamen": "JUSTIFICADA", "observaciones": "Validado por supervisión en ruta"}
    )
    assert resp_dic.status_code == 200
    assert resp_dic.json()["status"] == "success"

def test_api_operaciones_ordenes_list_and_update(client: TestClient):
    """RF-119 & RF-126: Gestión, actualización y cierre de Órdenes de Trabajo"""
    resp = client.get("/api/v1/operaciones/ordenes")
    assert resp.status_code == 200
    ordenes = resp.json()
    assert len(ordenes) > 0
    
    ot_num = ordenes[0]["numero_ot"]
    resp_ot = client.get(f"/api/v1/operaciones/ordenes/{ot_num}")
    assert resp_ot.status_code == 200
    assert resp_ot.json()["numero_ot"] == ot_num

    # RN-MAN-002: Cierre técnico de OT con esquema del frontend
    resp_cerrar = client.post(
        f"/api/v1/operaciones/ordenes/{ot_num}/cerrar",
        json={
            "diagnostico_final": "Calibración y cambio de sensor efectuado",
            "costo_mano_obra": 120.0,
            "costo_repuestos": 280.0,
            "horas_hombre": 3.0,
            "usuario": "Jefe de Taller"
        }
    )
    assert resp_cerrar.status_code == 200
    assert resp_cerrar.json()["status"] == "success"

def test_api_geo_rutas_y_paradas(client: TestClient):
    """RF-039 & RF-047: Rutas interprovinciales y paradas autorizadas"""
    resp_rutas = client.get("/api/v1/geo/rutas")
    assert resp_rutas.status_code == 200
    rutas = resp_rutas.json()
    assert len(rutas) > 0
    
    resp_paradas = client.get("/api/v1/geo/paradas")
    assert resp_paradas.status_code == 200
    paradas = resp_paradas.json()
    assert len(paradas) > 0

def test_api_geo_ruta_actualizar_endpoint_existencia(client: TestClient):
    """
    RF-038: Editar trazado y parámetros de ruta
    Comprueba si existe el endpoint PUT /api/v1/geo/rutas/{id_or_codigo}
    """
    resp_rutas = client.get("/api/v1/geo/rutas")
    rutas = resp_rutas.json()
    assert len(rutas) > 0
    codigo_o_id = rutas[0]["codigo_ruta"] # e.g. "PE-22"
    
    resp_put = client.put(f"/api/v1/geo/rutas/{codigo_o_id}", json={"ancho_corredor_metros": 450.0})
    # Debe ser 200 OK y no 405 Method Not Allowed ni 404
    assert resp_put.status_code == 200, f"Error en PUT /geo/rutas/{codigo_o_id}: {resp_put.status_code} ({resp_put.text})"

def test_api_usuarios_crud_endpoints(client: TestClient):
    """RF-004, RF-007, RF-009, RF-010: Gestión de usuarios y cuentas"""
    resp_list = client.get("/api/v1/usuarios")
    assert resp_list.status_code == 200
    users = resp_list.json()
    assert len(users) > 0
    
    user_test = users[0]
    uid = user_test["id_usuario"]
    
    # Inactivar
    resp_inact = client.post(f"/api/v1/usuarios/{uid}/inactivar")
    assert resp_inact.status_code == 200
    assert resp_inact.json()["activo"] is False
    
    # Activar (endpoint necesario para el frontend usuariosService.activarUsuario)
    resp_act = client.post(f"/api/v1/usuarios/{uid}/activar")
    assert resp_act.status_code == 200, f"Endpoint /usuarios/{uid}/activar retornó {resp_act.status_code}"
    assert resp_act.json()["activo"] is True
    
    # Desbloquear
    resp_desb = client.post(f"/api/v1/usuarios/{uid}/desbloquear")
    assert resp_desb.status_code == 200
    assert resp_desb.json()["bloqueado"] is False

def test_api_analitica_kpis_y_modelos(client: TestClient):
    """RF-106, RF-107, RF-128: KPIs ejecutivos y ciclo de vida de ML"""
    resp_kpis = client.get("/api/v1/analitica/kpis")
    assert resp_kpis.status_code == 200
    kpis = resp_kpis.json()
    assert "mtbf_horas" in kpis
    assert "mttr_horas" in kpis
    assert "costo_km_pen" in kpis
    
    # El reentrenamiento ejecuta el pipeline real y registra la versión con métricas medidas
    resp_reentrenar = client.post("/api/v1/analitica/modelos/reentrenar")
    assert resp_reentrenar.status_code == 200
    r = resp_reentrenar.json()
    assert r["status"] == "success" and 0.0 <= r["recall"] <= 1.0

    resp_modelos = client.get("/api/v1/analitica/modelos")
    assert resp_modelos.status_code == 200
    modelos = resp_modelos.json()
    assert any(m["version"] == r["nueva_version"] and m["estado"] == "Candidata" for m in modelos)

def test_api_telemetria_resumen_y_unidad(client: TestClient):
    """RF-059 a RF-065: Resumen telemétrico y telemetría por unidad"""
    resp_resumen = client.get("/api/v1/telemetria/resumen")
    assert resp_resumen.status_code == 200
    res = resp_resumen.json()
    assert "total_unidades" in res
    assert "en_ruta" in res
    
    resp_u = client.get("/api/v1/telemetria/unidad/D4F-302")
    assert resp_u.status_code == 200
    u = resp_u.json()
    assert u["placa"] == "D4F-302"
    assert "rpm" in u
    assert "temperatura_c" in u
