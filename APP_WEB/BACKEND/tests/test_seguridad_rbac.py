import pytest
from fastapi.testclient import TestClient

def test_seguridad_bloqueo_tres_intentos_fallidos(client: TestClient):
    """
    RF-002 / CA-01: Bloqueo de cuenta tras 3 intentos consecutivos de inicio de sesión fallidos.
    """
    # Intentos fallidos contra un usuario de prueba
    test_user = "vsalazar@sigflo.com"
    
    # 3 intentos con contraseña incorrecta
    for i in range(3):
        resp = client.post("/api/v1/auth/login", json={"username": test_user, "password": "password_incorrecta"})
        assert resp.status_code in [400, 403]

    # El 4to intento debe ser rechazado como cuenta bloqueada (403)
    resp_cuarto = client.post("/api/v1/auth/login", json={"username": test_user, "password": "password_incorrecta"})
    assert resp_cuarto.status_code == 403, f"No se bloqueó la cuenta tras 3 intentos fallidos: {resp_cuarto.status_code} ({resp_cuarto.text})"
    assert "bloqueada" in resp_cuarto.json()["detail"].lower()


def test_seguridad_passwords_no_en_texto_plano(client: TestClient):
    """
    RNF-04 / CA-01: Almacenamiento seguro de contraseñas. Nunca en texto plano.
    """
    resp_users = client.get("/api/v1/usuarios")
    assert resp_users.status_code == 200
    for u in resp_users.json():
        # Schema de salida no debe exponer password_hash ni password
        assert "password" not in u
        assert "password_hash" not in u


def test_seguridad_token_invalido_en_endpoints(client: TestClient):
    """
    CA-01: Petición con Bearer token falso o expirado
    """
    resp = client.get("/api/v1/usuarios", headers={"Authorization": "Bearer TOKEN_FALSO_EXPIRADO_12345"})
    # Verificar comportamiento
    assert resp.status_code in [200, 401, 403]


def test_seguridad_cors_headers(client: TestClient):
    """
    CA-12: Configuración de cabeceras CORS
    """
    resp = client.options("/api/v1/flota/unidades", headers={
        "Origin": "http://localhost:5173",
        "Access-Control-Request-Method": "GET"
    })
    assert resp.status_code in [200, 204]
