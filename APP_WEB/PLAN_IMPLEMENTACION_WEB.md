# Plan Técnico de Implementación: Aplicación WEB (SIGFLO)

Este documento traza la ruta técnica para desarrollar la **Aplicación Web** del Sistema Inteligente de Gestión de Flotas (SIGFLO), abarcando tanto el **Backend** como el **Frontend**. El alcance excluye temporalmente el desarrollo móvil, focalizándose en el Centro de Control y la API de negocio.

## 1. Arquitectura y Stack Tecnológico

El desarrollo estará rígidamente alojado en los directorios `/APP_WEB/BACKEND` y `/APP_WEB/FRONTEND`.

### BACKEND (`/APP_WEB/BACKEND`)
*   **Framework:** FastAPI (Python 3.10+). Nativamente asíncrono, ideal para telemetría y ML.
*   **Gestor de Dependencias:** `pip` y entorno virtual (`venv` o `Pipenv`).
*   **ORM y Base de Datos:** SQLAlchemy 2.0 (Models), Pydantic V2 (Schemas), AsyncPG, GeoAlchemy2 (PostGIS). Base de datos PostgreSQL.
*   **Autenticación:** JWT (JSON Web Tokens) con passlib (Bcrypt).
*   **WebSockets:** Manejo nativo con FastAPI WebSockets.

**Estructura de Directorios (Backend):**
```text
/BACKEND
  /app
    /api        # Enrutadores (Endpoints agrupados por dominio)
    /core       # Configuraciones, seguridad, variables de entorno
    /crud       # Lógica de persistencia (Create, Read, Update, Delete)
    /db         # Sesiones de base de datos y migraciones (Alembic)
    /models     # Entidades de SQLAlchemy (PostgreSQL/PostGIS)
    /schemas    # Modelos de Pydantic (Validación DTOs)
    /services   # Lógica de negocio compleja (MQTT, ML, Geoespacial)
    main.py     # Punto de entrada de FastAPI
  requirements.txt
```

### FRONTEND (`/APP_WEB/FRONTEND`)
*   **Framework:** React.js (Vite) con TypeScript.
*   **Estilos:** Tailwind CSS o CSS Modules Vanilla (enfocado en alto rendimiento y diseño fluido).
*   **Mapas:** Leaflet o Mapbox GL JS (para soporte nativo de GeoJSON).
*   **Estado y Fetching:** Context API, Axios, SWR / React Query.

**Estructura de Directorios (Frontend):**
```text
/FRONTEND
  /src
    /assets      # Imágenes, iconos
    /components  # Componentes reutilizables (Botones, Modales, Inputs)
    /context     # Estado global (AuthContext, SocketContext)
    /hooks       # Custom hooks
    /pages       # Vistas principales (Login, Dashboard, Flota, Rutas)
    /services    # Clientes API (Axios)
    /utils       # Helpers y formateadores
    App.tsx
    main.tsx
```

---

## 2. Fases de Desarrollo

El desarrollo se ejecutará de forma iterativa y vertical. Cada fase completará flujos desde la base de datos hasta la interfaz de usuario.

### Fase 1: Cimientos y Seguridad (Iteración 1)
*   **Backend:** Configuración de la conexión PostgreSQL. Modelos de `Usuario`. Endpoints de Login y validación de tokens (JWT).
*   **Frontend:** Estructura base de React (Vite). Rutas protegidas (`react-router-dom`). Pantalla de Login y layout principal (Sidebar, Header).
*   **Entregable:** Sistema con sesión iniciada y navegación segura básica.

### Fase 2: Catálogos Maestros (Iteraciones 1 y 2)
*   **Backend:** Modelos, Schemas, CRUD y Endpoints para `UnidadVehicular`, `Conductor` y `DispositivoIoT`.
*   **Frontend:** Pantallas de listado (Tablas con filtros) y formularios (Crear/Editar) para Vehículos, Conductores e IoT.
*   **Entregable:** Módulos administrativos operativos y capaces de poblar la base de datos central.

### Fase 3: Core Geoespacial y Rutas (Iteración 2)
*   **Backend:** Modelos PostGIS para `RutaInterprovincial` (`LineString` y `Polygon`) y `ParadaAutorizada` (`Point`). Endpoints para subir y procesar GeoJSON.
*   **Frontend:** Pantalla de configuración de rutas con mapa estático, formularios para definir anchos de corredor y tiempos de parada.
*   **Entregable:** Visualización estática de vías y geocercas en el entorno web.

### Fase 4: Centro de Control Reactivo (Iteración 3)
*   **Backend:** [COMPLETADO] Implementado en `app/api/endpoints/telemetria.py` con `fastapi.websockets`. ConnectionManager funcional.
*   **Frontend:** [COMPLETADO] Desarrollado `useTelemetrySocket.ts` y dashboard `CentroControl.tsx` reactivo con UI premium y alertas dinámicas de velocidad/RPM.
*   **Entregable:** Dashboard cartográfico vivo y reactivo integrado.

### Fase 5: Operativa y Mantenimiento Predictivo (Iteraciones 4, 5 y 6)
*   **Backend:** [COMPLETADO] Modelos creados (`Viaje`, `EventoParadaNoPlanificada`, `OrdenTrabajo`, `ModeloPredictivo`, `AlertaPredictiva`, `AuxilioMecanicoRuta`, `LogAuditoria`). Endpoints REST desarrollados en `operaciones.py` y `analitica.py`.
*   **Frontend:** [COMPLETADO] Implementadas TODAS las vistas solicitadas en mockups:
    - `AlertasPredictivas.tsx`
    - `AuxilioMecanico.tsx`
    - `DispositivosIoT.tsx`
    - `RutasGeocercas.tsx`
    - `ModelosPredictivos.tsx`
    - `UsuariosRoles.tsx`
    - `Auditoria.tsx`
    - `ParadasNoPlanificadas.tsx`
    - `OrdenesTrabajo.tsx`
    - `KPIs.tsx`
*   **Entregable:** Sistema web 100% completo, con navegación integral (`react-router-dom`) y diseño corporativo premium.

---

## 3. Estado de Avance
Todas las fases de desarrollo (1 a 5) de la Aplicación Web han sido **COMPLETADAS**. El sistema cuenta con 12 pantallas desarrolladas, enrutamiento, conexión a base de datos (modelos Pydantic/SQLAlchemy) y soporte para WebSockets.
2.  **Siguiente paso técnico:** Crearé el esqueleto de directorios en `/APP_WEB/BACKEND`. Inicializaré FastAPI, configuraré la conexión de base de datos SQLAlchemy y codificaré el módulo de Autenticación JWT (Login/Registro/Verificación).
3.  **Verificación:** Configuraremos el primer despliegue local para probar el backend antes de escribir el frontend de Login.
