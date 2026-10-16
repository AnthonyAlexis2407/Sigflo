# Matriz de Riesgos Técnicos y Arquitectónicos (SIGFLO)

Este documento identifica los riesgos tecnológicos, de infraestructura y de datos detectados durante la auditoría integral del software, detallando su probabilidad, impacto y estrategias de mitigación recomendadas para el pase a producción y sustentación de tesis.

---

## 1. Riesgos Identificados

| ID Riesgo | Categoría | Descripción del Riesgo | Probabilidad | Impacto | Estrategia de Mitigación / Estado |
|---|---|---|---|---|---|
| **RSK-001** | Base de Datos | **Divergencia entre SQLite (Desarrollo) y PostgreSQL/TimescaleDB/PostGIS (Producción):** Actualmente el entorno local opera con SQLite (`USE_SQLITE_DEV=True`). Aunque permite un desarrollo ágil y testing rápido, no soporta de forma nativa las funciones geoespaciales avanzadas (`ST_Contains`, `ST_Buffer`) ni las `Hypertables` particionadas de telemetría descritas en el documento de arquitectura. | Media | Alto | Mantener el flag `USE_SQLITE_DEV` para desarrollo y pruebas locales ligeras, y configurar un contenedor Docker de PostgreSQL + PostGIS + TimescaleDB para la validación final de rendimiento a 10,000 req/s. |
| **RSK-002** | Seguridad | **Endpoint `/api/v1/auth/me` no valida estrictamente el token JWT:** El endpoint `/me` retornaba el primer usuario activo en lugar de decodificar el `sub` del `Bearer Token` desde la cabecera `Authorization`. | Alta | Medio | Implementar la inyección de dependencias `get_current_user` con `oauth2_scheme` para decodificar y validar la firma criptográfica del JWT en cada petición autenticada. |
| **RSK-003** | Mensajería IoT | **Simulación de Broker MQTT en Entornos de Demostración:** El Centro de Control y la API de telemetría cuentan con WebSockets nativos (`/api/v1/telemetria/ws`) y base de datos relacional para el estado de los buses, pero en ausencia de un broker Mosquitto o EMQX activo en el host local, la ingesta masiva depende de eventos simulados. | Baja | Medio | Documentar en la tesis que para la fase experimental de laboratorio se utilizó el simulador telemétrico local integrado con WebSockets, y que en carretera real los microcontroladores apuntan al broker EMQX en la nube. |
| **RSK-004** | Datos | **Pérdida de datos en SQLite si se elimina el archivo `sigflo.db`:** Al ser una base de datos local en archivo, un borrado accidental reinicia el estado a los datos semilla. | Baja | Bajo | Realizar backups periódicos de `sigflo.db` o versionar scripts de migración completos con Alembic (`alembic upgrade head`). |
| **RSK-005** | Frontend / UX | **Caché local en `localStorage` ante cambios de rol:** Si un usuario cambia de rol en la base de datos pero mantiene su token en el navegador, el `AuthContext` del frontend puede conservar permisos cacheados hasta que cierre sesión. | Media | Bajo | Forzar refresco de sesión o validación periódica del token con el backend al recargar la página. |

---

## 2. Recomendaciones de Buenas Prácticas

1. **Despliegue Asistido por Docker Compose:** Disponer de un archivo `docker-compose.yml` que orqueste:
   - Contenedor Backend (FastAPI + Uvicorn)
   - Contenedor BD (PostgreSQL 16 + PostGIS 3.4 + TimescaleDB)
   - Contenedor MQTT (Eclipse Mosquitto o EMQX)
   - Contenedor Frontend (Nginx sirviendo el build de Vite)
2. **Pruebas de Carga Asíncronas (Locust / k6):** Planificar una prueba de estrés telemétrico con 1,000 conexiones concurrentes simulando tramas GPS a 1 Hz para certificar la meta RNF001 de la tesis.
