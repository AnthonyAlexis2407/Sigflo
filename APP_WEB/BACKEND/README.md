# SIGFLO – Backend (API REST)

API del Sistema Integrado de Gestión de Flotas y Mantenimiento Predictivo. Expone la gestión de flota, rutas y geocercas, la fiscalización de paradas, las órdenes de trabajo, el auxilio mecánico, los KPIs y el modelo predictivo de fallas.

## Tecnología

FastAPI · SQLAlchemy 2 (asíncrono) · PostgreSQL + PostGIS (GeoAlchemy2) · Pydantic v2 · JWT (python-jose, passlib/bcrypt) · Scikit-Learn · SHAP · pytest

## Estructura

```text
app/
  api/endpoints/   auth, usuarios, flota, geo, operaciones, analitica, telemetria
  core/            configuración y seguridad (JWT, RBAC)
  crud/            persistencia por dominio
  db/              sesión, init_db (crea tablas al iniciar) y seed_db (datos demo)
  ml/              features, entrenamiento y predictor en línea
  ml/por_viaje/    modelo por viaje de la tesis (dataset de 200 viajes y métricas)
  models/          entidades SQLAlchemy
  schemas/         DTO Pydantic
scripts/           simulador de telemetría (módulo opcional, ver nota)
tests/             pruebas de API, reglas de negocio, RBAC y ML
```

## Ejecución

```bash
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                                  # completar SECRET_KEY y credenciales
uvicorn app.main:app --reload                         # documentación interactiva en /docs
python -m app.db.seed_db                              # opcional: datos de demostración
pytest                                                # pruebas
```

Con `USE_SQLITE_DEV=true` el backend usa SQLite local, sin necesidad de PostgreSQL.

## Endpoints principales (`/api/v1`)

| Prefijo | Funciones |
|---|---|
| `/auth` | Inicio de sesión (web y conductor), token, perfil y recuperación de contraseña |
| `/usuarios` | Alta, edición, activación, bloqueo e inactivación de usuarios por rol |
| `/flota` | Unidades vehiculares, conductores y asignaciones |
| `/geo` | Rutas interprovinciales, geocercas y paradas autorizadas |
| `/operaciones` | Paradas no planificadas (justificación y dictamen) y órdenes de trabajo |
| `/analitica` | Modelos, alertas predictivas, talleres, auxilios, KPIs, auditoría y exportación |
| `/telemetria` | Posiciones y resumen en tiempo real (WebSocket `/ws`) |

## Modelo predictivo de la tesis

```bash
python -m app.ml.por_viaje.entrenar_por_viaje
```

Regresión logística con pesos balanceados, validación cruzada agrupada por unidad y umbral 0.16 sobre 200 viajes. Resultado: sensibilidad 1.000, precisión 0.481, AUC 0.685, matriz VN 38 · FP 84 · FN 0 · VP 78 (`app/ml/por_viaje/metricas_por_viaje.json`).

> **Nota.** El endpoint `/telemetria/ingesta`, la entidad `DispositivoIoT` y `scripts/simulador_sensores_iot.py` provienen del diseño inicial con hardware IoT. En la tesis se conservan como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje. Ver [CONSISTENCIA_TESIS_REPOSITORIO.md](../../docs/CONSISTENCIA_TESIS_REPOSITORIO.md).
