# Arquitectura Tecnológica y Diseño de Base de Datos (SIGFLO)

El siguiente documento define el stack tecnológico definitivo y el diseño de la base de datos para la implementación del **Sistema Inteligente de Gestión de Flotas (SIGFLO)**. La selección de estas herramientas responde directamente a las exigencias de alta concurrencia, procesamiento asíncrono, baja latencia (WebSockets) y el ecosistema de Machine Learning definidos en los Requerimientos No Funcionales (RNF).

---

## 1. Stack Tecnológico Seleccionado

### 1.1. Backend y APIs (Lógica de Negocio e Inteligencia Artificial)
*   **Framework Principal:** **FastAPI (Python 3.10+)**
    *   *Justificación:* FastAPI es nativamente asíncrono (`asyncio`), lo que resulta vital para manejar miles de conexiones I/O simultáneas (telemetría entrante). Además, al estar basado en Python, permite una integración nativa y sin fricción con el ecosistema de Machine Learning (Scikit-Learn, XGBoost, SHAP) sin necesidad de microservicios puente complejos.
*   **ORM y Validaciones:** **SQLAlchemy 2.0** y **Pydantic V2**.
    *   *Justificación:* Pydantic asegura la validación estricta de las tramas JSON entrantes desde el IoT (RNF051).

### 1.2. Frontend (Centro de Control Web)
*   **Framework:** **React.js** (o Next.js en modo SPA) con **TypeScript**.
    *   *Justificación:* Permite un renderizado virtual del DOM hiper-rápido, necesario para animar 100+ vehículos en el mapa sin congelar la pantalla a 50 FPS (RNF001).
*   **Motor Cartográfico:** **Mapbox GL JS** o **Leaflet** interactuando con teselas de **OpenStreetMap**.
    *   *Justificación:* Soportan renderizado WebGL acelerado por hardware para dibujar polígonos de rutas masivos y puntos dinámicos fluidos.
*   **Comunicación en Tiempo Real:** **Socket.io** o **WebSockets Nativos**.

### 1.3. Aplicación Móvil (Cabina del Conductor)
*   **Framework:**  **Flutter**.
    *   *Justificación:* Se requiere acceso de bajo nivel a los servicios en segundo plano, control exhaustivo del GPS local y SQLite (Edge Storage) para el guardado off-line de justificaciones fotográficas cuando no hay señal (RNF053, Compatibilidad Android 9.0+ RNF048).

### 1.4. Capa IoT y Mensajería (Stream Processing)
*   **Protocolo M2M:** **MQTT v5.0** con Calidad de Servicio (QoS 1: At least once).
*   **Broker IoT:** **EMQX** o **Eclipse Mosquitto** (Configurados en clúster).
    *   *Justificación:* Diseñados específicamente para mantener millones de conexiones TCP concurrentes ligeras. Permiten el uso de "Shared Subscriptions" (`$share/grupo_ingesta/`) para balancear la carga telemétrica entre múltiples instancias del backend FastAPI (RF049).
*   **Mensajería en Memoria / Caché:** **Redis** (Pub/Sub).
    *   *Justificación:* Sirve como bus rápido interno para que la telemetría que ingresa al backend dispare eventos WebSocket de forma inmediata hacia el Frontend, sin tocar la base de datos de disco.

---

## 2. Estrategia y Selección de Bases de Datos

Para SIGFLO, el enfoque óptimo no es una única base de datos monolítica tradicional, sino una arquitectura de **Persistencia Híbrida / Políglota** anclada fuertemente al ecosistema PostgreSQL:

1.  **PostgreSQL (Core Relacional):** Para los datos transaccionales, de integridad referencial estricta y perfiles de usuarios (Personal, Flotas, Órdenes de Trabajo).
2.  **PostGIS (Motor Espacial):** Extensión obligatoria de PostgreSQL. Permite procesar de manera nativa geometrías (Rutas en `LineString`, Paradas en `Polygon`, ubicaciones en `Point`). Habilita las consultas `ST_Contains` y `ST_Buffer` cruciales para la fiscalización espacial.
3.  **TimescaleDB (Series de Tiempo para Telemetría):** Es otra extensión sobre PostgreSQL optimizada exclusivamente para ingestar decenas de miles de registros por segundo particionados automáticamente por tiempo (`Hypertables`). Evita los cuellos de botella clásicos de un `INSERT` masivo continuo.

---

## 3. Diseño de la Base de Datos Completamente Adecuada (Modelo ER)

A continuación, se presenta un diagrama Entidad-Relación (ER) diseñado para cubrir los flujos analizados (Flota, IoT, Rutas, Viajes, Telemetría, Paradas Anómalas y Auxilio):

```mermaid
erDiagram
    USUARIO {
        uuid id_usuario PK
        string email UK
        string password_hash
        string rol "ADMIN, SUPERVISOR, CONDUCTOR"
        boolean activo
    }

    CONDUCTOR {
        uuid id_conductor PK
        uuid id_usuario FK
        string numero_licencia UK
        date fecha_vencimiento_licencia
    }

    UNIDAD_VEHICULAR {
        uuid id_unidad PK
        string placa UK
        string vin UK
        float kilometraje_actual
        string estado_operativo "DISPONIBLE, EN_RUTA, EN_TALLER, INACTIVO"
    }

    DISPOSITIVO_IOT {
        uuid id_dispositivo PK
        string mac_address UK
        uuid id_unidad FK "Relación 1:1"
        string topic_mqtt
        boolean estado_conexion
    }

    RUTA_INTERPROVINCIAL {
        uuid id_ruta PK
        string codigo_ruta UK
        string nombre_comercial
        geometry trazado_lineal "PostGIS LineString"
        geometry poligono_corredor "PostGIS Polygon (ST_Buffer)"
    }

    PARADA_AUTORIZADA {
        uuid id_parada PK
        uuid id_ruta FK
        string nombre
        geometry geocerca_circular "PostGIS Polygon"
        int tiempo_maximo_minutos
    }

    VIAJE_OPERATIVO {
        uuid id_viaje PK
        uuid id_unidad FK
        uuid id_conductor FK
        uuid id_ruta FK
        timestamp hora_salida
        timestamp hora_llegada_estimada
        string estado "EN_CURSO, FINALIZADO"
    }

    EVENTO_PARADA_NO_PLANIFICADA {
        uuid id_evento PK
        uuid id_viaje FK
        geometry ubicacion "PostGIS Point"
        timestamp hora_inicio
        int duracion_segundos
        string motivo_conductor
        string foto_evidencia_url
        string estado_validacion "PENDIENTE, JUSTIFICADA, INFRACCION"
        uuid id_supervisor_validador FK
    }

    TELEMETRIA_TIMESCALE_HT {
        timestamp time PK "Partition Key (Hypertable)"
        uuid id_dispositivo PK "Index"
        float latitud
        float longitud
        float velocidad
        int rpm_motor
        float temp_refrigerante
        float rms_vibracion_x
        float rms_vibracion_y
        float rms_vibracion_z
        boolean sincronizado_offline
    }

    ORDEN_TRABAJO {
        uuid id_ot PK
        uuid id_unidad FK
        timestamp fecha_creacion
        string diagnostico_ml_predictivo "RUL y Top SHAP"
        string componentes_averiados
        float costo_estimado
        string estado "ABIERTA, EN_PROGRESO, CERRADA"
    }

    %% Relaciones
    USUARIO ||--o| CONDUCTOR : "es"
    CONDUCTOR ||--o{ VIAJE_OPERATIVO : "asigna"
    UNIDAD_VEHICULAR ||--o| DISPOSITIVO_IOT : "posee (1:1)"
    UNIDAD_VEHICULAR ||--o{ VIAJE_OPERATIVO : "despachada en"
    RUTA_INTERPROVINCIAL ||--o{ PARADA_AUTORIZADA : "contiene"
    RUTA_INTERPROVINCIAL ||--o{ VIAJE_OPERATIVO : "cubre"
    VIAJE_OPERATIVO ||--o{ EVENTO_PARADA_NO_PLANIFICADA : "registra"
    DISPOSITIVO_IOT ||--o{ TELEMETRIA_TIMESCALE_HT : "emite"
    UNIDAD_VEHICULAR ||--o{ ORDEN_TRABAJO : "recibe"
```

### 3.1. Justificación del Modelo de Datos
1.  **Hipertabla de Telemetría (`TELEMETRIA_TIMESCALE_HT`):** Esta no es una tabla tradicional. En TimescaleDB se declaran `Hypertables` que particionan los datos en discos ocultos (`chunks`) por intervalos de tiempo. Esto permite que las lecturas de los algoritmos de Machine Learning por "ventana móvil" sean increíblemente rápidas.
2.  **Abstracción Geométrica (`geometry`):** Al alojar el trazado poligonal en `RUTA_INTERPROVINCIAL`, la validación de si un GPS está dentro o fuera de ruta se reduce a una simple query: `SELECT ST_Contains(r.poligono_corredor, t.ubicacion)`.
3.  **Auditoría y Desacople:** El `EVENTO_PARADA_NO_PLANIFICADA` mantiene un flujo claro para la fiscalización desde su creación automática (vía backend espacial) hasta la subida asíncrona de la evidencia fotográfica por parte del conductor y su dictamen final.
4.  **Despacho Predictivo:** La `ORDEN_TRABAJO` captura de manera inmutable el `diagnostico_ml_predictivo`, preservando la explicabilidad (XAI / SHAP values) calculada al momento de la anomalía vibracional o térmica.
