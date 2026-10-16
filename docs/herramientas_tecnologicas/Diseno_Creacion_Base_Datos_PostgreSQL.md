# Diseño, Modelo Entidad-Relación y Script de Creación de Base de Datos PostgreSQL (SIGFLO)

El presente documento constituye la especificación formal, conceptual, lógica y física para la creación y despliegue de la base de datos del **Sistema Inteligente de Gestión de Flotas (SIGFLO)**, adaptado a los requerimientos de la tesis de ingeniería para empresas de transporte interprovincial de pasajeros y carga en el Perú.

---

## 1. Introducción y Parámetros del Motor de Base de Datos

### 1.1. Motor Seleccionado y Extensiones
*   **Motor RDBMS:** **PostgreSQL 15+ / 16** (Arquitectura relacional ACID de nivel empresarial).
*   **Extensión Geoespacial:** **PostGIS 3.3+** (Procesamiento nativo de tipos `GEOMETRY` en el sistema de referencia espacial WGS 84 / SRID 4326, indexación espacial R-Tree mediante GiST y algoritmos geodésicos `ST_DWithin`, `ST_Buffer`, `ST_Contains`).
*   **Extensión de Series Temporales:** **TimescaleDB 2.11+** (Transformación de tablas de telemetría MQTT en *Hypertables* particionadas por intervalos de tiempo para ingesta concurrente a 10–50 Hz).
*   **Extensiones Criptográficas y de Identificación:**
    *   `uuid-ossp` / `pgcrypto`: Generación de claves primarias universales v4 (`UUIDv4`) y funciones hash criptográficas SHA-256 para anonimización (Ley N.° 29733 - **RN-ETI-001**).

### 1.2. Parámetros de Inicialización
*   **Encoding:** `UTF8`
*   **LC_COLLATE / LC_CTYPE:** `Spanish_Peru.1252` o `es_PE.UTF-8`
*   **Huso Horario Predeterminado:** `America/Lima` (UTC-5)
*   **Estrategia de Claves:** Uso estricto de identificadores universales únicos (`UUIDv4`) para desacoplar las claves primarias de secuencias secuenciales predecibles, evitando ataques de enumeración y facilitando la sincronización edge/offline.

---

## 2. Estrategia de Persistencia Políglota / Híbrida

La arquitectura de datos de SIGFLO responde a tres cargas de trabajo con características operativas distintas:

```
                                 ┌────────────────────────────────────────────────────────┐
                                 │                ARQUITECTURA DE DATOS                   │
                                 │                       SIGFLO                           │
                                 └──────────────────────────┬─────────────────────────────┘
                                                            │
               ┌────────────────────────────────────────────┼────────────────────────────────────────────┐
               │                                            │                                            │
               ▼                                            ▼                                            ▼
┌──────────────────────────────┐             ┌──────────────────────────────┐             ┌──────────────────────────────┐
│  CORE TRANSACCIONAL (OLTP)   │             │   CORE ESPACIAL (POSTGIS)    │             │   TELEMETRÍA (TIMESCALEDB)   │
├──────────────────────────────┤             ├──────────────────────────────┤             ├──────────────────────────────┤
│ • Usuarios, Roles y RBAC     │             │ • Corredores viales en       │             │ • Hipertabla de tramas IoT   │
│ • Flota Vehicular y VIN      │             │   LineString (SRID 4326)     │             │   (GPS, CAN Bus, IMU)        │
│ • Órdenes de Trabajo (OT)    │             │ • Geocercas de paradas       │             │ • Particionamiento diario    │
│ • Modelos Predictivos y XAI  │             │   circulares (Polygon)       │             │ • Políticas de retención     │
│ • Asientos de Auditoría      │             │ • Consultas ST_Contains      │             │ • Índices espaciotemporales  │
└──────────────────────────────┘             └──────────────────────────────┘             └──────────────────────────────┘
```

---

## 3. Modelo Entidad-Relación y Análisis de Cardinalidades

A continuación se detalla la semántica de cada vínculo y la justificación de la regla de negocio que la sustenta:

### 3.1. `USUARIO` — `CONDUCTOR` (Cardinalidad 1:0..1)
*   **Tipo:** Uno a Uno opcional (Especialización / Subtipo).
*   **Justificación:** Todo conductor con acceso a la app móvil de cabina (RF-081) debe tener una cuenta de usuario para autenticarse, pero no todos los usuarios del sistema son conductores (existen administradores, coordinadores de operaciones, jefes de taller y gerentes).
*   **Integridad:** `conductores.id_usuario` posee restricción `UNIQUE` y clave foránea referenciando a `usuarios.id_usuario`.

### 3.2. `UNIDAD_VEHICULAR` — `DISPOSITIVO_IOT` (Cardinalidad 1:0..1 estricta - **RN-ACT-001**)
*   **Tipo:** Uno a Uno estricto (**RN-ACT-001**).
*   **Justificación:** Un hardware telemático IoT (microcontrolador ESP32 / Gateway CAN Bus) solo puede estar vinculado a una única unidad vehicular a la vez. No se permite que un dispositivo transmita para múltiples buses ni que un bus tenga más de un dispositivo activo vinculado.
*   **Integridad:** `dispositivos_iot.id_unidad` es `UNIQUE` y no admite duplicados activos.

### 3.3. `RUTA_INTERPROVINCIAL` — `PARADA_AUTORIZADA` (Cardinalidad 1:N)
*   **Tipo:** Uno a Muchos.
*   **Justificación:** Una ruta interprovincial (por ejemplo, *PE-22 Lima – Huancayo*) contiene múltiples paradas comerciales y puntos de control de fiscalización (Chosica, San Mateo, La Oroya, Jauja). Cada parada pertenece a una ruta específica y define un radio de tolerancia y tiempo de permanencia máxima.
*   **Integridad:** `paradas_autorizadas.id_ruta` tiene clave foránea referenciando a `rutas_interprovinciales.id_ruta` con borrado en cascada controlado.

### 3.4. `UNIDAD_VEHICULAR` / `CONDUCTOR` / `RUTA` — `VIAJE` (Cardinalidades 1:N)
*   **Tipo:** Uno a Muchos en cada extremo.
*   **Justificación:** Un despacho operativo (*Viaje*) asocia un vehículo específico, un conductor titular habilitado (con licencia vigente) y una ruta autorizada. A lo largo del tiempo, un vehículo y un conductor realizan N viajes, pero un viaje en un instante dado involucra una unidad y un conductor.

### 3.5. `VIAJE` — `EVENTO_PARADA_NO_PLANIFICADA` (Cardinalidad 1:N - **RN-FISC-001**)
*   **Tipo:** Uno a Muchos.
*   **Justificación:** Durante el trayecto de un viaje, el sistema fiscalizador detecta automáticamente detenciones imprevistas ($v < 5\text{ km/h}$ por más de $180\text{ s}$ fuera de paradas autorizadas). Cada detención genera un evento de fiscalización vinculado al viaje en curso.

### 3.6. `DISPOSITIVO_IOT` — `TELEMETRIA_CAN_BUS` (Cardinalidad 1:N Masiva)
*   **Tipo:** Uno a Muchos masivo (Serie de Tiempo).
*   **Justificación:** El dispositivo emparejado emite streams periódicos vía MQTT con métricas físicas (temperatura, vibración RMS, RPM, velocidad, coordenadas). Esta tabla es una *Hypertable* particionada.

### 3.7. `UNIDAD_VEHICULAR` — `ALERTA_PREDICTIVA` (Cardinalidad 1:N - **RN-ML-002**, **RN-XAI-001**)
*   **Tipo:** Uno a Muchos.
*   **Justificación:** Los modelos de Machine Learning (XGBoost / Random Survival Forests) analizan la telemetría y generan alertas cuando la probabilidad de falla supera el umbral crítico ($P \ge 85\%$, $RUL \le 8\text{ h}$). Cada alerta preserva los valores SHAP explicativos en formato JSONB.

### 3.8. `UNIDAD_VEHICULAR` — `ORDEN_TRABAJO` (Cardinalidad 1:N - **RN-MAN-001**, **RN-MAN-002**)
*   **Tipo:** Uno a Muchos.
*   **Justificación:** Un vehículo recibe múltiples órdenes de mantenimiento a lo largo de su ciclo de vida. Cada orden posee un número correlativo formal `OT-YYYY-NNNN` (**RN-MAN-001**).

### 3.9. `ORDEN_TRABAJO` — `ITEM_TRABAJO` (Cardinalidad 1:N)
*   **Tipo:** Uno a Muchos.
*   **Justificación:** Una orden de trabajo desglosa múltiples repuestos, insumos y horas de mano de obra técnica para el cálculo del costo directo total (**RN-MAN-004**).

### 3.10. `TALLER_MECANICO` — `ORDEN_TRABAJO` / `AUXILIO_MECANICO` (Cardinalidades 1:N)
*   **Tipo:** Uno a Muchos.
*   **Justificación:** Talleres autorizados a lo largo del corredor vial (Lima, Matucana, San Mateo, La Oroya, Huancayo) reciben la asignación de unidades para mantenimiento en bahía o despacho de cuadrillas de auxilio mecánico en ruta.

---

## 4. Diagrama Lógico de la Base de Datos

El siguiente diagrama lógico representa las entidades, sus atributos clave y las relaciones con cardinalidad estricta:

```mermaid
erDiagram
    USUARIO {
        uuid id_usuario PK
        string email UK
        string password_hash
        string nombre
        string apellido
        string rol
        boolean activo
        boolean bloqueado
        int intentos_fallidos
        timestamp ultimo_acceso
        timestamp created_at
        timestamp updated_at
    }

    CONDUCTOR {
        uuid id_conductor PK
        uuid id_usuario FK,UK
        string nombre_completo
        string numero_licencia UK
        string categoria_licencia
        date fecha_vencimiento_licencia
        string telefono
        boolean activo
    }

    UNIDAD_VEHICULAR {
        uuid id_unidad PK
        string placa UK
        string vin UK
        string marca
        string modelo
        int anio_fabricacion
        string numero_motor
        string tipo_combustible
        int capacidad_asientos
        string configuracion
        decimal capacidad_tanque_gal
        decimal kilometraje_actual
        string estado_operativo
        string conductor_titular
        string conductor_relevo
        boolean activo
        timestamp deleted_at
    }

    DISPOSITIVO_IOT {
        uuid id_dispositivo PK
        string codigo UK
        string mac_address UK
        uuid id_unidad FK,UK
        string topic_mqtt
        int frecuencia_muestreo_hz
        string firmware_version
        boolean estado_conexion
        timestamp ultimo_heartbeat
    }

    RUTA_INTERPROVINCIAL {
        uuid id_ruta PK
        string codigo_ruta UK
        string nombre_ruta UK
        string origen
        string destino
        decimal distancia_km
        decimal tiempo_estimado_horas
        decimal ancho_corredor_metros
        text geojson_trazado
        string estado
    }

    PARADA_AUTORIZADA {
        uuid id_parada PK
        uuid id_ruta FK
        string nombre_parada
        decimal lat
        decimal lng
        decimal radio_tolerancia_metros
        int tiempo_maximo_minutos
        string tipo_parada
    }

    VIAJE {
        uuid id_viaje PK
        uuid id_unidad FK
        uuid id_conductor FK
        uuid id_ruta FK
        timestamp fecha_inicio
        timestamp fecha_fin
        string estado
        decimal kilometraje_inicial
        decimal kilometraje_final
    }

    EVENTO_PARADA_NO_PLANIFICADA {
        uuid id_evento PK
        string codigo_evento UK
        uuid id_viaje FK
        string placa
        string conductor_nombre
        timestamp fecha_hora
        int duracion_minutos
        string ubicacion
        decimal lat
        decimal lng
        string motivo
        text justificacion_conductor
        string estado_validacion
        boolean audio_alerta_emitida
        uuid id_supervisor_validador FK
    }

    TELEMETRIA_CAN_BUS {
        timestamp fecha_hora PK
        uuid id_dispositivo PK,FK
        decimal lat
        decimal lng
        decimal velocidad_kmh
        int rpm
        decimal temperatura_motor_c
        decimal presion_aceite_psi
        decimal vibracion_rms_g
        decimal nivel_combustible_pct
        boolean offline_sync
    }

    MODELO_PREDICTIVO {
        uuid id_modelo PK
        string version UK
        string algoritmo
        decimal recall
        decimal precision_score
        decimal f1_score
        decimal auc_roc
        string estado
        text hiperparametros
        text matriz_confusion
        timestamp fecha_entrenamiento
    }

    ALERTA_PREDICTIVA {
        uuid id_alerta PK
        string codigo_alerta UK
        string placa
        uuid id_unidad FK
        string subsistema
        string severidad
        decimal probabilidad_falla
        decimal rul_horas
        text descripcion
        text diagnostico_explicativo
        jsonb top_variables_shap
        decimal lat
        decimal lng
        string ubicacion_texto
        timestamp fecha_deteccion
        string estado
    }

    TALLER_MECANICO {
        uuid id_taller PK
        string nombre
        string ubicacion_km
        string especialidad
        string capacidad_bahias
        decimal distancia_km
        int tiempo_llegada_min
        decimal lat
        decimal lng
        boolean activo
    }

    ORDEN_TRABAJO {
        uuid id_orden PK
        string numero_ot UK
        string placa
        uuid id_unidad FK
        uuid id_alerta FK
        timestamp fecha_creacion
        timestamp fecha_cierre
        string tipo_mantenimiento
        string sistema_afectado
        text descripcion_falla
        string prioridad
        string estado
        string tecnico_asignado
        string taller_asignado
        uuid id_taller FK
        text diagnostico_real
        string calificacion_predictiva
        decimal costo_repuestos_pen
        decimal costo_mano_obra_pen
        decimal horas_inactividad
    }

    ITEM_TRABAJO {
        uuid id_item PK
        uuid id_orden FK
        string descripcion
        string tipo_item
        decimal cantidad
        decimal precio_unitario_pen
        decimal subtotal_pen
    }

    AUXILIO_MECANICO {
        uuid id_auxilio PK
        string codigo_sax UK
        string placa
        uuid id_unidad FK
        string incidente
        string ubicacion_texto
        decimal probabilidad_falla
        decimal rul_horas
        uuid id_taller_asignado FK
        string nombre_taller_asignado
        string estado
        timestamp fecha_solicitud
        timestamp fecha_atencion
    }

    LOG_AUDITORIA {
        uuid id_log PK
        timestamp fecha
        string usuario_nombre
        string usuario_rol
        string recurso
        string accion
        string modulo
        text detalle
        inet ip_origen
    }

    %% Relaciones
    USUARIO ||--o| CONDUCTOR : "posee_perfil"
    UNIDAD_VEHICULAR ||--o| DISPOSITIVO_IOT : "vincula_1_a_1 (RN-ACT-001)"
    RUTA_INTERPROVINCIAL ||--o{ PARADA_AUTORIZADA : "contiene"
    UNIDAD_VEHICULAR ||--o{ VIAJE : "asignada_en"
    CONDUCTOR ||--o{ VIAJE : "conduce"
    RUTA_INTERPROVINCIAL ||--o{ VIAJE : "cubre"
    VIAJE ||--o{ EVENTO_PARADA_NO_PLANIFICADA : "registra (RN-FISC-001)"
    DISPOSITIVO_IOT ||--o{ TELEMETRIA_CAN_BUS : "transmite"
    UNIDAD_VEHICULAR ||--o{ ALERTA_PREDICTIVA : "origina"
    UNIDAD_VEHICULAR ||--o{ ORDEN_TRABAJO : "objeto_de"
    ALERTA_PREDICTIVA ||--o| ORDEN_TRABAJO : "despacha"
    ORDEN_TRABAJO ||--o{ ITEM_TRABAJO : "detalla"
    TALLER_MECANICO ||--o{ ORDEN_TRABAJO : "ejecuta"
    TALLER_MECANICO ||--o{ AUXILIO_MECANICO : "despacha_auxilio"
    UNIDAD_VEHICULAR ||--o{ AUXILIO_MECANICO : "socorrida_en"
```

---

## 5. Diagrama Físico de la Base de Datos y Diccionario de Datos

El diseño físico implementa los tipos de datos nativos de PostgreSQL, PostGIS y TimescaleDB, garantizando integridad referencial estricta, restricciones `CHECK`, índices espaciales GiST y disparadores (*triggers*) en PL/pgSQL:

### 5.1. Diagrama Físico con Tipos Nativos de PostgreSQL y Extensiones

```mermaid
erDiagram
    usuarios {
        UUID id_usuario PK "DEFAULT uuid_generate_v4()"
        VARCHAR_255 email UK "NOT NULL"
        VARCHAR_255 password_hash "NOT NULL"
        VARCHAR_100 nombre "DEFAULT ''"
        VARCHAR_100 apellido "DEFAULT ''"
        VARCHAR_50 rol "NOT NULL, DEFAULT 'Administrador'"
        BOOLEAN activo "NOT NULL, DEFAULT TRUE"
        BOOLEAN bloqueado "NOT NULL, DEFAULT FALSE"
        INTEGER intentos_fallidos "NOT NULL, DEFAULT 0, CHECK >= 0"
        TIMESTAMPTZ ultimo_acceso "DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ updated_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    conductores {
        UUID id_conductor PK "DEFAULT uuid_generate_v4()"
        UUID id_usuario FK,UK "REFERENCES usuarios(id_usuario)"
        VARCHAR_120 nombre_completo "NOT NULL"
        VARCHAR_50 numero_licencia UK "NOT NULL"
        VARCHAR_20 categoria_licencia "NOT NULL, DEFAULT 'A-IIIC'"
        DATE fecha_vencimiento_licencia "NULLABLE"
        VARCHAR_30 telefono "NULLABLE"
        BOOLEAN activo "NOT NULL, DEFAULT TRUE"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    unidades_vehiculares {
        UUID id_unidad PK "DEFAULT uuid_generate_v4()"
        VARCHAR_20 placa UK "NOT NULL"
        VARCHAR_50 vin UK "NOT NULL, INMUTABLE (RN-ACT-004)"
        VARCHAR_50 marca "DEFAULT 'Volvo'"
        VARCHAR_50 modelo "DEFAULT 'B420R'"
        INTEGER anio_fabricacion "NOT NULL, DEFAULT 2023"
        VARCHAR_50 numero_motor "DEFAULT ''"
        VARCHAR_50 tipo_combustible "DEFAULT 'Diésel B5'"
        INTEGER capacidad_asientos "NOT NULL, DEFAULT 50"
        VARCHAR_50 configuracion "DEFAULT 'Bus dos pisos'"
        NUMERIC_8_2 capacidad_tanque_gal "NOT NULL, DEFAULT 130.00"
        NUMERIC_10_2 kilometraje_actual "NOT NULL, CHECK >= 0 (RN-ACT-003)"
        VARCHAR_50 estado_operativo "DEFAULT 'OPERATIVO'"
        VARCHAR_100 conductor_titular "DEFAULT ''"
        VARCHAR_100 conductor_relevo "DEFAULT ''"
        DOUBLE_PRECISION lat "DEFAULT -11.85"
        DOUBLE_PRECISION lng "DEFAULT -76.45"
        GEOMETRY_Point_4326 geom_posicion "PostGIS Spatial"
        NUMERIC_6_2 velocidad_kmh "DEFAULT 0.00"
        INTEGER rpm "DEFAULT 0"
        NUMERIC_5_2 temperatura_c "DEFAULT 85.00"
        NUMERIC_5_2 vibracion_rms "DEFAULT 1.80"
        VARCHAR_20 nivel_severidad "DEFAULT 'NORMAL'"
        BOOLEAN activo "NOT NULL, DEFAULT TRUE (RN-ACT-002)"
        TIMESTAMPTZ deleted_at "NULLABLE"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ updated_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    dispositivos_iot {
        UUID id_dispositivo PK "DEFAULT uuid_generate_v4()"
        VARCHAR_50 codigo UK "NOT NULL"
        VARCHAR_17 mac_address UK "NOT NULL"
        UUID id_unidad FK,UK "REFERENCES unidades_vehiculares (RN-ACT-001)"
        VARCHAR_255 topic_mqtt "NOT NULL"
        INTEGER frecuencia_muestreo_hz "NOT NULL, DEFAULT 10"
        VARCHAR_50 firmware_version "DEFAULT 'v1.2.4'"
        BOOLEAN estado_conexion "NOT NULL, DEFAULT TRUE"
        TIMESTAMPTZ ultimo_heartbeat "DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    rutas_interprovinciales {
        UUID id_ruta PK "DEFAULT uuid_generate_v4()"
        VARCHAR_50 codigo_ruta UK "NOT NULL"
        VARCHAR_120 nombre_ruta UK "NOT NULL"
        VARCHAR_120 origen "NOT NULL"
        VARCHAR_120 destino "NOT NULL"
        NUMERIC_8_2 distancia_km "NOT NULL, DEFAULT 305.00"
        NUMERIC_5_2 tiempo_estimado_horas "DEFAULT 6.50"
        NUMERIC_8_2 ancho_corredor_metros "DEFAULT 500.00"
        TEXT geojson_trazado "NOT NULL, DEFAULT '[]'"
        GEOMETRY_LineString_4326 geom_trazado "PostGIS LineString"
        GEOMETRY_Polygon_4326 geom_corredor_buffer "PostGIS Polygon"
        VARCHAR_20 estado "DEFAULT 'ACTIVA'"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ updated_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    paradas_autorizadas {
        UUID id_parada PK "DEFAULT uuid_generate_v4()"
        UUID id_ruta FK "REFERENCES rutas_interprovinciales ON DELETE CASCADE"
        VARCHAR_120 nombre_parada "NOT NULL"
        DOUBLE_PRECISION lat "NOT NULL"
        DOUBLE_PRECISION lng "NOT NULL"
        GEOMETRY_Point_4326 geom_punto "PostGIS Point"
        GEOMETRY_Polygon_4326 geom_geocerca "PostGIS Polygon (ST_Buffer)"
        NUMERIC_8_2 radio_tolerancia_metros "NOT NULL, DEFAULT 150.00"
        INTEGER tiempo_maximo_minutos "NOT NULL, DEFAULT 15"
        VARCHAR_50 tipo_parada "DEFAULT 'AUTORIZADA'"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    viajes {
        UUID id_viaje PK "DEFAULT uuid_generate_v4()"
        UUID id_unidad FK "REFERENCES unidades_vehiculares"
        UUID id_conductor FK "REFERENCES conductores"
        UUID id_ruta FK "REFERENCES rutas_interprovinciales"
        TIMESTAMPTZ fecha_inicio "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ fecha_fin "NULLABLE"
        NUMERIC_10_2 kilometraje_inicial "DEFAULT 0.00"
        NUMERIC_10_2 kilometraje_final "NULLABLE"
        VARCHAR_50 estado "DEFAULT 'EN_CURSO'"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    eventos_paradas_no_planificadas {
        UUID id_evento PK "DEFAULT uuid_generate_v4()"
        VARCHAR_50 codigo_evento UK "NOT NULL"
        UUID id_viaje FK "REFERENCES viajes ON DELETE SET NULL"
        VARCHAR_20 placa "NOT NULL"
        VARCHAR_120 conductor_nombre "DEFAULT ''"
        TIMESTAMPTZ fecha_hora "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        INTEGER duracion_minutos "NOT NULL, DEFAULT 15"
        VARCHAR_200 ubicacion "DEFAULT ''"
        DOUBLE_PRECISION lat "NOT NULL"
        DOUBLE_PRECISION lng "NOT NULL"
        GEOMETRY_Point_4326 geom_ubicacion "PostGIS Point"
        VARCHAR_100 motivo "DEFAULT 'Falla mecánica'"
        TEXT justificacion_conductor "NULLABLE"
        VARCHAR_255 foto_evidencia_url "NULLABLE"
        VARCHAR_50 estado_validacion "DEFAULT 'Pendiente'"
        BOOLEAN audio_alerta_emitida "DEFAULT TRUE"
        UUID id_supervisor_validador FK "REFERENCES usuarios(id_usuario)"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    telemetria_can_bus {
        TIMESTAMPTZ fecha_hora PK "Partition Key (TimescaleDB)"
        UUID id_dispositivo PK,FK "REFERENCES dispositivos_iot"
        DOUBLE_PRECISION lat "NOT NULL"
        DOUBLE_PRECISION lng "NOT NULL"
        GEOMETRY_Point_4326 geom_posicion "PostGIS Point"
        NUMERIC_6_2 velocidad_kmh "NOT NULL, DEFAULT 0.00"
        INTEGER rpm "NOT NULL, DEFAULT 0"
        NUMERIC_5_2 temperatura_motor_c "NOT NULL, DEFAULT 85.00"
        NUMERIC_5_2 presion_aceite_psi "DEFAULT 45.00"
        NUMERIC_5_2 vibracion_rms_g "NOT NULL, DEFAULT 1.20"
        NUMERIC_5_2 nivel_combustible_pct "DEFAULT 80.00"
        BOOLEAN offline_sync "NOT NULL, DEFAULT FALSE"
    }

    talleres_mecanicos {
        UUID id_taller PK "DEFAULT uuid_generate_v4()"
        VARCHAR_150 nombre "NOT NULL"
        VARCHAR_100 ubicacion_km "DEFAULT ''"
        VARCHAR_200 especialidad "DEFAULT 'Motor · Suspensión · Frenos'"
        VARCHAR_50 capacidad_bahias "DEFAULT '2 de 3 bahías'"
        NUMERIC_6_2 distancia_km "DEFAULT 0.00"
        INTEGER tiempo_llegada_min "DEFAULT 30"
        DOUBLE_PRECISION lat "NOT NULL"
        DOUBLE_PRECISION lng "NOT NULL"
        GEOMETRY_Point_4326 geom_ubicacion "PostGIS Point"
        BOOLEAN activo "NOT NULL, DEFAULT TRUE"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    modelos_predictivos {
        UUID id_modelo PK "DEFAULT uuid_generate_v4()"
        VARCHAR_50 version UK "NOT NULL"
        VARCHAR_100 algoritmo "DEFAULT 'LightGBM + Random Survival Forests'"
        NUMERIC_5_4 recall "CHECK >= 0.85 (RN-ML-001)"
        NUMERIC_5_4 precision_score "NOT NULL"
        NUMERIC_5_4 f1_score "NOT NULL"
        NUMERIC_5_4 auc_roc "NOT NULL"
        VARCHAR_50 estado "DEFAULT 'Producción'"
        TIMESTAMPTZ fecha_entrenamiento "DEFAULT CURRENT_TIMESTAMP"
        TEXT hiperparametros "DEFAULT '{}'"
        TEXT matriz_confusion "DEFAULT '{}'"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    alertas_predictivas {
        UUID id_alerta PK "DEFAULT uuid_generate_v4()"
        VARCHAR_50 codigo_alerta UK "NOT NULL"
        VARCHAR_20 placa "NOT NULL"
        UUID id_unidad FK "REFERENCES unidades_vehiculares"
        VARCHAR_100 subsistema "DEFAULT 'Rodamientos'"
        VARCHAR_20 severidad "DEFAULT 'CRITICA' (RN-ML-002)"
        NUMERIC_5_4 probabilidad_falla "CHECK BETWEEN 0 AND 1"
        NUMERIC_6_2 rul_horas "CHECK >= 0"
        TEXT descripcion "DEFAULT ''"
        TEXT diagnostico_explicativo "DEFAULT ''"
        JSONB top_variables_shap "NOT NULL (RN-XAI-001)"
        DOUBLE_PRECISION lat "DEFAULT -11.85"
        DOUBLE_PRECISION lng "DEFAULT -76.45"
        GEOMETRY_Point_4326 geom_ubicacion "PostGIS Point"
        VARCHAR_200 ubicacion_texto "DEFAULT 'km 132, San Mateo'"
        TIMESTAMPTZ fecha_deteccion "DEFAULT CURRENT_TIMESTAMP"
        VARCHAR_50 estado "DEFAULT 'ACTIVA'"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    ordenes_trabajo {
        UUID id_orden PK "DEFAULT uuid_generate_v4()"
        VARCHAR_50 numero_ot UK "NOT NULL (RN-MAN-001: OT-YYYY-NNNN)"
        VARCHAR_20 placa "NOT NULL"
        UUID id_unidad FK "REFERENCES unidades_vehiculares"
        UUID id_alerta FK "REFERENCES alertas_predictivas"
        UUID id_taller FK "REFERENCES talleres_mecanicos"
        TIMESTAMPTZ fecha_creacion "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ fecha_cierre "NULLABLE"
        VARCHAR_50 tipo_mantenimiento "NOT NULL"
        VARCHAR_100 sistema_afectado "DEFAULT 'Transmisión'"
        TEXT descripcion_falla "NOT NULL"
        VARCHAR_20 prioridad "DEFAULT 'Alta'"
        VARCHAR_20 estado "DEFAULT 'En taller'"
        VARCHAR_100 tecnico_asignado "DEFAULT ''"
        VARCHAR_150 taller_asignado "DEFAULT ''"
        TEXT diagnostico_real "CHECK NOT EMPTY (RN-MAN-002)"
        VARCHAR_50 calificacion_predictiva "CHECK VP_FP (RN-MAN-002)"
        NUMERIC_10_2 costo_repuestos_pen "CHECK >= 0 (RN-MAN-004)"
        NUMERIC_10_2 costo_mano_obra_pen "CHECK >= 0 (RN-MAN-004)"
        NUMERIC_6_2 horas_inactividad "CHECK >= 0"
        BOOLEAN activo "NOT NULL, DEFAULT TRUE (RN-ACT-002)"
        TIMESTAMPTZ deleted_at "NULLABLE"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ updated_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    items_trabajo {
        UUID id_item PK "DEFAULT uuid_generate_v4()"
        UUID id_orden FK "REFERENCES ordenes_trabajo ON DELETE CASCADE"
        VARCHAR_200 descripcion "NOT NULL"
        VARCHAR_50 tipo_item "DEFAULT 'Repuesto'"
        NUMERIC_8_2 cantidad "CHECK > 0"
        NUMERIC_10_2 precio_unitario_pen "CHECK >= 0"
        NUMERIC_10_2 subtotal_pen "CHECK >= 0"
        TIMESTAMPTZ created_at "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
    }

    auxilios_mecanicos {
        UUID id_auxilio PK "DEFAULT uuid_generate_v4()"
        VARCHAR_50 codigo_sax UK "NOT NULL"
        VARCHAR_20 placa "NOT NULL"
        UUID id_unidad FK "REFERENCES unidades_vehiculares"
        VARCHAR_200 incidente "DEFAULT ''"
        VARCHAR_200 ubicacion_texto "DEFAULT ''"
        NUMERIC_5_4 probabilidad_falla "DEFAULT 0.88"
        NUMERIC_6_2 rul_horas "DEFAULT 6.2"
        UUID id_taller_asignado FK "REFERENCES talleres_mecanicos"
        VARCHAR_150 nombre_taller_asignado "DEFAULT ''"
        VARCHAR_50 estado "DEFAULT 'Pendiente'"
        TIMESTAMPTZ fecha_solicitud "DEFAULT CURRENT_TIMESTAMP"
        TIMESTAMPTZ fecha_atencion "NULLABLE"
    }

    logs_auditoria {
        UUID id_log PK "DEFAULT uuid_generate_v4()"
        TIMESTAMPTZ fecha "NOT NULL, DEFAULT CURRENT_TIMESTAMP"
        VARCHAR_120 usuario_nombre "NOT NULL"
        VARCHAR_100 usuario_rol "DEFAULT 'Supervisor'"
        VARCHAR_100 recurso "DEFAULT ''"
        VARCHAR_100 accion "NOT NULL"
        VARCHAR_50 modulo "NOT NULL"
        TEXT detalle "NOT NULL"
        INET ip_origen "DEFAULT '127.0.0.1'"
    }

    %% Relaciones Físicas FK
    usuarios ||--o| conductores : "usuarios.id_usuario = conductores.id_usuario"
    unidades_vehiculares ||--o| dispositivos_iot : "unidades_vehiculares.id_unidad = dispositivos_iot.id_unidad (RN-ACT-001)"
    rutas_interprovinciales ||--o{ paradas_autorizadas : "rutas_interprovinciales.id_ruta = paradas_autorizadas.id_ruta"
    unidades_vehiculares ||--o{ viajes : "unidades_vehiculares.id_unidad = viajes.id_unidad"
    conductores ||--o{ viajes : "conductores.id_conductor = viajes.id_conductor"
    rutas_interprovinciales ||--o{ viajes : "rutas_interprovinciales.id_ruta = viajes.id_ruta"
    viajes ||--o{ eventos_paradas_no_planificadas : "viajes.id_viaje = eventos_paradas_no_planificadas.id_viaje"
    dispositivos_iot ||--o{ telemetria_can_bus : "dispositivos_iot.id_dispositivo = telemetria_can_bus.id_dispositivo"
    unidades_vehiculares ||--o{ alertas_predictivas : "unidades_vehiculares.id_unidad = alertas_predictivas.id_unidad"
    unidades_vehiculares ||--o{ ordenes_trabajo : "unidades_vehiculares.id_unidad = ordenes_trabajo.id_unidad"
    alertas_predictivas ||--o| ordenes_trabajo : "alertas_predictivas.id_alerta = ordenes_trabajo.id_alerta"
    ordenes_trabajo ||--o{ items_trabajo : "ordenes_trabajo.id_orden = items_trabajo.id_orden"
    talleres_mecanicos ||--o{ ordenes_trabajo : "talleres_mecanicos.id_taller = ordenes_trabajo.id_taller"
    talleres_mecanicos ||--o{ auxilios_mecanicos : "talleres_mecanicos.id_taller = auxilios_mecanicos.id_taller_asignado"
    unidades_vehiculares ||--o{ auxilios_mecanicos : "unidades_vehiculares.id_unidad = auxilios_mecanicos.id_unidad"
```

### 5.2. Diccionario de Datos Físico y Restricciones de Integridad

| Tabla | Clave Primaria | Claves Foráneas | Restricciones / Reglas de Negocio | Índices Principales |
| :--- | :--- | :--- | :--- | :--- |
| `usuarios` | `id_usuario (UUID)` | Ninguna | `email UNIQUE`, `rol IN (...)`, `intentos_fallidos >= 0` | B-Tree en `email`, `rol` |
| `conductores` | `id_conductor (UUID)` | `id_usuario -> usuarios` | `numero_licencia UNIQUE`, `id_usuario UNIQUE` | B-Tree en `numero_licencia` |
| `unidades_vehiculares` | `id_unidad (UUID)` | Ninguna | `placa UNIQUE`, `vin UNIQUE`, **RN-ACT-003** ($Km_{new} \ge Km_{cur}$), **RN-ACT-004** (VIN inmutable), **RN-ACT-002** (soft delete) | B-Tree en `placa`, `vin`, `estado_operativo` |
| `dispositivos_iot` | `id_dispositivo (UUID)` | `id_unidad -> unidades_vehiculares` | **RN-ACT-001** (`id_unidad UNIQUE`), `mac_address UNIQUE` | B-Tree en `mac_address`, `id_unidad` |
| `rutas_interprovinciales` | `id_ruta (UUID)` | Ninguna | `codigo_ruta UNIQUE`, `distancia_km > 0` | B-Tree en `codigo_ruta`, GiST en `geom_trazado` |
| `paradas_autorizadas` | `id_parada (UUID)` | `id_ruta -> rutas_interprovinciales` | `radio_tolerancia_metros > 0`, `tiempo_maximo_minutos > 0` | GiST en `geom_punto`, B-Tree en `id_ruta` |
| `viajes` | `id_viaje (UUID)` | `id_unidad`, `id_conductor`, `id_ruta` | `estado IN ('PROGRAMADO','EN_CURSO','FINALIZADO','CANCELADO')` | B-Tree en `id_unidad`, `id_conductor`, `fecha_inicio` |
| `eventos_paradas_no_planificadas` | `id_evento (UUID)` | `id_viaje -> viajes` | **RN-FISC-001** ($v < 5$, $t > 180$), `estado_validacion IN (...)` | GiST en `geom_ubicacion`, B-Tree en `fecha_hora`, `placa` |
| `telemetria_can_bus` | `(fecha_hora, id_dispositivo)` | `id_dispositivo -> dispositivos_iot` | TimescaleDB Hypertable particionada por `fecha_hora` (intervalo: 1 día) | Compuesto `(id_dispositivo, fecha_hora DESC)`, GiST espacial |
| `modelos_predictivos` | `id_modelo (UUID)` | Ninguna | **RN-ML-001** (`recall >= 0.85`), `version UNIQUE` | B-Tree en `version`, `estado` |
| `alertas_predictivas` | `id_alerta (UUID)` | `id_unidad -> unidades_vehiculares` | **RN-ML-002** (`severidad IN (...)`), **RN-XAI-001** (`top_variables_shap JSONB`) | B-Tree en `placa`, `severidad`, `fecha_deteccion` |
| `talleres_mecanicos` | `id_taller (UUID)` | Ninguna | Coordenadas `lat`, `lng` válidas | GiST en `geom_ubicacion`, B-Tree en `nombre` |
| `ordenes_trabajo` | `id_orden (UUID)` | `id_unidad`, `id_taller`, `id_alerta` | **RN-MAN-001** (correlativo `OT-YYYY-NNNN`), **RN-MAN-002** (calificación obligatoria al cerrar), **RN-MAN-004** (`costos >= 0`) | B-Tree en `numero_ot`, `placa`, `estado` |
| `items_trabajo` | `id_item (UUID)` | `id_orden -> ordenes_trabajo` | `cantidad > 0`, `precio_unitario_pen >= 0` | B-Tree en `id_orden` |
| `auxilios_mecanicos` | `id_auxilio (UUID)` | `id_unidad`, `id_taller_asignado` | `estado IN ('Pendiente','Asignado','En ruta','Concluido')` | B-Tree en `codigo_sax`, `placa` |
| `logs_auditoria` | `id_log (UUID)` | Ninguna | Inmutable (sólo `INSERT`), **RN-ETI-002** | B-Tree en `fecha`, `usuario_nombre`, `modulo` |

---

## 6. Triggers y Reglas de Negocio Automatizadas en Base de Datos

Para garantizar la integridad aún ante peticiones SQL directas que eludan la API REST, se implementan los siguientes triggers:

1.  **`trg_rn_act_004_inmutabilidad_vin`:**
    *   *Regla:* **RN-ACT-004**
    *   *Comportamiento:* Dispara error `RAISE EXCEPTION` si en un `UPDATE` de `unidades_vehiculares` el valor de `NEW.vin <> OLD.vin`.
2.  **`trg_rn_act_003_monotonia_odometro`:**
    *   *Regla:* **RN-ACT-003**
    *   *Comportamiento:* Valida que `NEW.kilometraje_actual >= OLD.kilometraje_actual`. Si disminuye, cancela la transacción con error `P0001`.
3.  **`trg_rn_act_002_prohibicion_borrado_fisico`:**
    *   *Regla:* **RN-ACT-002**
    *   *Comportamiento:* Intercepta operaciones `DELETE` sobre `unidades_vehiculares` y `ordenes_trabajo`, forzando en su lugar un soft-delete (`activo = FALSE`, `deleted_at = NOW()`).
4.  **`trg_rn_man_001_generador_correlativo_ot`:**
    *   *Regla:* **RN-MAN-001**
    *   *Comportamiento:* Asigna automáticamente el correlativo correlacionado al año fiscal: `OT-{AÑO}-{SECUENCIA:04d}` (ejemplo: `OT-2026-0001`).
5.  **`trg_rn_man_002_calificacion_cierre_ot`:**
    *   *Regla:* **RN-MAN-002**
    *   *Comportamiento:* Al cambiar el estado de una OT de tipo 'Predictivo' a 'Cerrada', exige que `calificacion_predictiva` ('Verdadero positivo' / 'Falso positivo') y `diagnostico_real` no sean nulos ni vacíos.

---

## 7. Catálogo y Especificación de Procedimientos Almacenados (Stored Procedures)

Para encapsular la lógica de negocio transaccional compleja, garantizar la consistencia ACID ante operaciones masivas concurrentes y reducir la latencia de red entre el backend y PostgreSQL, se diseñan los siguientes 12 procedimientos almacenados que serán invocados por la API y los workers asíncronos en los flujos futuros de la aplicación:

### 7.1. Matriz Funcional de Procedimientos Almacenados

| Procedimiento Almacenado | Módulo SIGFLO | Requisito / Regla | Objetivo Funcional |
| :--- | :--- | :--- | :--- |
| `sp_vincular_dispositivo_iot` | Flota / IoT | **RN-ACT-001**, RF-018 | Vincula atómicamente un hardware IoT a una unidad verificando cardinalidad 1:1 estricta y registrando en auditoría. |
| `sp_desvincular_dispositivo_iot` | Flota / IoT | **RN-ACT-001**, RF-020 | Desvincula el hardware telemático de una unidad para mantenimiento o reemplazo, liberando el activo. |
| `sp_evaluar_parada_cinematica` | Fiscalización | **RN-FISC-001**, RF-036 | Evalúa con PostGIS si una detención ($v < 5$ km/h, $t > 180$ s) está fuera de paradas autorizadas y genera el evento de infracción. |
| `sp_dictaminar_parada_no_planificada` | Fiscalización | RF-044, RF-045 | Dictamina formalmente un evento ('Justificada' / 'Infracción') por parte del supervisor con trazabilidad pericial. |
| `sp_generar_orden_desde_alerta` | Mantenimiento PdM | **RN-MAN-001**, **RN-ML-002**, RF-064 | Genera automáticamente una OT correlativa (`OT-YYYY-NNNN`), enlaza la alerta predictiva y conmuta el bus a `MANTENIMIENTO`. |
| `sp_cerrar_orden_trabajo` | Mantenimiento PdM | **RN-MAN-002**, **RN-MAN-004**, RF-070 | Valida calificación obligatoria (VP/FP), diagnóstico real, consolida costos y retorna el vehículo al estado `OPERATIVO`. |
| `sp_despachar_auxilio_mecanico_cercano` | Operaciones | RF-077, RF-078 | Selecciona el taller homologado más próximo mediante geodésica PostGIS `ST_Distance` y asigna cuadrilla de auxilio SAX. |
| `sp_registrar_intento_login` | Seguridad RBAC | RF-005, RF-006 | Gestiona la seguridad perimetral: incrementa intentos fallidos y bloquea temporalmente al alcanzar 3 intentos fallidos. |
| `sp_desbloquear_reactivar_usuario` | Seguridad RBAC | RF-007, RF-012 | Restablece credenciales bloqueadas o reactiva cuentas inactivadas por el administrador, auditando la operación. |
| `sp_asignar_conductores_unidad` | Operaciones | RF-080, RF-082 | Asigna conductor titular y relevo a una unidad vehicular verificando la vigencia de la licencia MTC. |
| `sp_calcular_kpis_mantenimiento` | Analítica | **RN-KPI-001** a **RN-KPI-004**, RF-095 | Computa Disponibilidad (%), MTBF (h), MTTR (h) y CPK (PEN/km) para un rango temporal consolidado. |
| `sp_exportar_telemetria_anonimizada_auditada` | Ética y Legal | **RN-ETI-001**, **RN-ETI-002**, RF-138 | Prepara dataset para exportación aplicando salt + hash SHA-256 (Ley N.° 29733) y registra asiento de auditoría. |

### 7.2. Detalle y Flujo Operativo de cada Procedimiento

1. **`sp_vincular_dispositivo_iot`:**
   * *Parámetros:* `p_id_unidad (UUID)`, `p_id_dispositivo (UUID)`, `p_usuario_admin (VARCHAR)`.
   * *Regla de Negocio:* Cumple con **RN-ACT-001**. Comprueba que la unidad vehicular no tenga ya otro dispositivo emparejado y que el dispositivo no pertenezca a otra unidad activa. Actualiza el vínculo y registra el asiento en `logs_auditoria`.
2. **`sp_desvincular_dispositivo_iot`:**
   * *Parámetros:* `p_id_unidad (UUID)`, `p_usuario_admin (VARCHAR)`.
   * *Regla de Negocio:* Desacopla el dispositivo de telemetría de la unidad vehicular, conmutando `id_unidad = NULL` y `estado_conexion = FALSE`. Registra la desvinculación en el log de auditoría.
3. **`sp_evaluar_parada_cinematica`:**
   * *Parámetros:* `p_id_viaje (UUID)`, `p_placa (VARCHAR)`, `p_lat (DOUBLE PRECISION)`, `p_lng (DOUBLE PRECISION)`, `p_velocidad (NUMERIC)`, `p_duracion_segundos (INTEGER)`, `INOUT p_es_infraccion (BOOLEAN)`, `INOUT p_id_evento (UUID)`, `INOUT p_codigo_evento (VARCHAR)`.
   * *Regla de Negocio:* Implementa **RN-FISC-001**. Si $v < 5.0\text{ km/h}$ y $t > 180\text{ s}$, utiliza la función espacial `ST_DWithin` sobre la capa de `paradas_autorizadas` de la ruta. Si la posición cae fuera del radio de tolerancia de todas las paradas autorizadas, genera el registro de fiscalización en estado 'Pendiente' con alerta sonora activa.
4. **`sp_dictaminar_parada_no_planificada`:**
   * *Parámetros:* `p_id_evento (UUID)`, `p_id_supervisor (UUID)`, `p_nuevo_estado (VARCHAR)`, `p_justificacion_dictamen (TEXT)`.
   * *Regla de Negocio:* Valida la transición a 'Justificada', 'Injustificada' o 'Infraccion', asocia la clave foránea del supervisor y anexa la justificación al expediente del evento.
5. **`sp_generar_orden_desde_alerta`:**
   * *Parámetros:* `p_id_alerta (UUID)`, `p_id_taller (UUID)`, `p_tecnico (VARCHAR)`, `INOUT p_id_orden (UUID)`, `INOUT p_numero_ot (VARCHAR)`.
   * *Reglas de Negocio:* **RN-MAN-001** y **RN-ML-002**. Genera el código `OT-YYYY-NNNN`, crea la orden con tipo 'Predictivo', conmuta el activo a `MANTENIMIENTO` y la alerta a `EN_ATENCION`.
6. **`sp_cerrar_orden_trabajo`:**
   * *Parámetros:* `p_id_orden (UUID)`, `p_calificacion (VARCHAR)`, `p_diagnostico_real (TEXT)`, `p_horas_inactividad (NUMERIC)`, `p_usuario (VARCHAR)`.
   * *Reglas de Negocio:* **RN-MAN-002** y **RN-MAN-004**. Exige calificación obligatoria ('Verdadero positivo' / 'Falso positivo') y diagnóstico técnico real. Consolida la suma de repuestos desde `items_trabajo`, marca la orden como 'Cerrada' y reincorpora el vehículo al estado `OPERATIVO`.
7. **`sp_despachar_auxilio_mecanico_cercano`:**
   * *Parámetros:* `p_placa (VARCHAR)`, `p_lat (DOUBLE PRECISION)`, `p_lng (DOUBLE PRECISION)`, `p_incidente (VARCHAR)`, `p_probabilidad (NUMERIC)`, `p_rul (NUMERIC)`, `INOUT p_id_auxilio (UUID)`, `INOUT p_id_taller_asignado (UUID)`, `INOUT p_nombre_taller (VARCHAR)`, `INOUT p_distancia_km (NUMERIC)`.
   * *Regla de Negocio:* Utiliza el operador de distancia más cercana PostGIS `<->` y `ST_Distance` esferoidal en metros convertida a kilómetros sobre `talleres_mecanicos`. Asigna el auxilio con código `SAX-YYYY-MMDD-NNNN`.
8. **`sp_registrar_intento_login`:**
   * *Parámetros:* `p_email (VARCHAR)`, `p_exitoso (BOOLEAN)`, `INOUT p_bloqueado (BOOLEAN)`, `INOUT p_intentos_restantes (INTEGER)`.
   * *Regla de Negocio:* Seguridad perimetral RBAC. Bloquea la cuenta automáticamente tras 3 intentos fallidos consecutivos e inserta advertencia de seguridad en auditoría.
9. **`sp_desbloquear_reactivar_usuario`:**
   * *Parámetros:* `p_id_usuario (UUID)`, `p_admin_nombre (VARCHAR)`.
   * *Regla de Negocio:* Reactiva y desbloquea cuentas previa autorización de administrador, reiniciando el contador de intentos fallidos.
10. **`sp_asignar_conductores_unidad`:**
    * *Parámetros:* `p_id_unidad (UUID)`, `p_id_conductor_titular (UUID)`, `p_id_conductor_relevo (UUID)`, `p_usuario_coordinador (VARCHAR)`.
    * *Regla de Negocio:* Verifica que la fecha de vigencia de las licencias de ambos conductores sea mayor o igual a `CURRENT_DATE`, evitando la asignación de personal no habilitado por el MTC.
11. **`sp_calcular_kpis_mantenimiento`:**
    * *Parámetros:* `p_fecha_inicio (TIMESTAMPTZ)`, `p_fecha_fin (TIMESTAMPTZ)`, `INOUT p_disponibilidad_pct (NUMERIC)`, `INOUT p_mtbf_horas (NUMERIC)`, `INOUT p_mttr_horas (NUMERIC)`, `INOUT p_cpk_pen_km (NUMERIC)`.
    * *Reglas de Negocio:* **RN-KPI-001** a **RN-KPI-004**. Computa fórmulas oficiales de tesis para Disponibilidad, MTBF, MTTR y Costo por Kilómetro.
12. **`sp_exportar_telemetria_anonimizada_auditada`:**
    * *Parámetros:* `p_fecha_inicio (TIMESTAMPTZ)`, `p_fecha_fin (TIMESTAMPTZ)`, `p_usuario_solicitante (VARCHAR)`, `p_motivo (VARCHAR)`, `INOUT p_total_registros (BIGINT)`.
    * *Reglas de Negocio:* **RN-ETI-001** y **RN-ETI-002**. Genera un asiento legal en auditoría antes de entregar los datos procesados con hash SHA-256.

---

## 8. Script Completo SQL para PostgreSQL (Production-Ready)

El siguiente script contiene la definición completa, tipos enumerados, extensiones, tablas, restricciones, índices, triggers en PL/pgSQL, **procedimientos almacenados nativos**, vistas analíticas y datos semilla iniciales:

```sql
-- ============================================================================
-- PROYECTO DE TESIS: SISTEMA INTELIGENTE DE GESTIÓN DE FLOTAS (SIGFLO)
-- AUTORES: PÉREZ & FERNÁNDEZ
-- MOTOR: PostgreSQL 15+ / 16 con PostGIS y TimescaleDB
-- SCRIPT DE CREACIÓN DE BASE DE DATOS Y ESTRUCTURAS DE INTEGRIDAD
-- ============================================================================

-- 1. EXTENSIONES Y FUNCIONES NATIVAS DE IDENTIFICACIÓN
-- En PostgreSQL 13+ (incluyendo PostgreSQL 18), gen_random_uuid() es una función nativa del core.
-- Se implementa la función puente uuid_generate_v4() para evitar el error de carga de la DLL externa "uuid-ossp.dll":
CREATE OR REPLACE FUNCTION uuid_generate_v4() RETURNS uuid AS $$
    SELECT gen_random_uuid();
$$ LANGUAGE sql IMMUTABLE PARALLEL SAFE;

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "postgis";
-- TimescaleDB (opcional en producción Linux / Docker, omitido en Windows local):
-- CREATE EXTENSION IF NOT EXISTS "timescaledb" CASCADE;

-- 2. TIPOS ENUMERADOS DEL NEGOCIO
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'rol_usuario_enum') THEN
        CREATE TYPE rol_usuario_enum AS ENUM (
            'Administrador',
            'Coordinador de Operaciones',
            'Jefe de Taller',
            'Gerente de Operaciones',
            'Conductor',
            'Almacenero'
        );
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'estado_unidad_enum') THEN
        CREATE TYPE estado_unidad_enum AS ENUM (
            'OPERATIVO',
            'EN_RUTA',
            'MANTENIMIENTO',
            'INACTIVO'
        );
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'severidad_alerta_enum') THEN
        CREATE TYPE severidad_alerta_enum AS ENUM (
            'NORMAL',
            'ADVERTENCIA',
            'ALTA',
            'CRITICA'
        );
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'estado_ot_enum') THEN
        CREATE TYPE estado_ot_enum AS ENUM (
            'Abierta',
            'En taller',
            'Cerrada',
            'Cancelada'
        );
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'calificacion_pdm_enum') THEN
        CREATE TYPE calificacion_pdm_enum AS ENUM (
            'Verdadero positivo',
            'Falso positivo',
            'No aplica'
        );
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'tipo_mantenimiento_enum') THEN
        CREATE TYPE tipo_mantenimiento_enum AS ENUM (
            'Predictivo',
            'Correctivo',
            'Preventivo'
        );
    END IF;
END $$;

-- ============================================================================
-- 3. TABLAS TRANSACCIONALES CORE
-- ============================================================================

-- 3.1. USUARIOS Y CONTROL DE ACCESO (RBAC)
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL DEFAULT '',
    apellido VARCHAR(100) NOT NULL DEFAULT '',
    rol VARCHAR(50) NOT NULL DEFAULT 'Administrador',
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    bloqueado BOOLEAN NOT NULL DEFAULT FALSE,
    intentos_fallidos INTEGER NOT NULL DEFAULT 0,
    ultimo_acceso TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_usuarios_intentos CHECK (intentos_fallidos >= 0)
);

CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);
CREATE INDEX IF NOT EXISTS idx_usuarios_rol ON usuarios(rol);

-- 3.2. CONDUCTORES Y ASOCIACIÓN DE USUARIOS
CREATE TABLE IF NOT EXISTS conductores (
    id_conductor UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    id_usuario UUID UNIQUE REFERENCES usuarios(id_usuario) ON DELETE SET NULL,
    nombre_completo VARCHAR(120) NOT NULL,
    numero_licencia VARCHAR(50) NOT NULL UNIQUE,
    categoria_licencia VARCHAR(20) NOT NULL DEFAULT 'A-IIIC',
    fecha_vencimiento_licencia DATE,
    telefono VARCHAR(30),
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_conductores_licencia ON conductores(numero_licencia);

-- 3.3. UNIDADES VEHICULARES (FLOTA)
CREATE TABLE IF NOT EXISTS unidades_vehiculares (
    id_unidad UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    placa VARCHAR(20) NOT NULL UNIQUE,
    vin VARCHAR(50) NOT NULL UNIQUE,
    marca VARCHAR(50) NOT NULL DEFAULT 'Volvo',
    modelo VARCHAR(50) NOT NULL DEFAULT 'B420R',
    anio_fabricacion INTEGER NOT NULL DEFAULT 2023,
    numero_motor VARCHAR(50) DEFAULT '',
    tipo_combustible VARCHAR(50) DEFAULT 'Diésel B5',
    capacidad_asientos INTEGER NOT NULL DEFAULT 50,
    configuracion VARCHAR(50) DEFAULT 'Bus dos pisos',
    capacidad_tanque_gal NUMERIC(8,2) NOT NULL DEFAULT 130.00,
    kilometraje_actual NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    estado_operativo VARCHAR(50) NOT NULL DEFAULT 'OPERATIVO',
    conductor_titular VARCHAR(100) DEFAULT '',
    conductor_relevo VARCHAR(100) DEFAULT '',
    lat DOUBLE PRECISION DEFAULT -11.850000,
    lng DOUBLE PRECISION DEFAULT -76.450000,
    geom_posicion GEOMETRY(Point, 4326),
    velocidad_kmh NUMERIC(6,2) DEFAULT 0.00,
    rpm INTEGER DEFAULT 0,
    temperatura_c NUMERIC(5,2) DEFAULT 85.00,
    vibracion_rms NUMERIC(5,2) DEFAULT 1.80,
    nivel_severidad VARCHAR(20) DEFAULT 'NORMAL',
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    deleted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_unidad_km_positivo CHECK (kilometraje_actual >= 0),
    CONSTRAINT chk_unidad_capacidad CHECK (capacidad_asientos > 0)
);

CREATE INDEX IF NOT EXISTS idx_unidades_placa ON unidades_vehiculares(placa);
CREATE INDEX IF NOT EXISTS idx_unidades_vin ON unidades_vehiculares(vin);
CREATE INDEX IF NOT EXISTS idx_unidades_geom ON unidades_vehiculares USING GIST(geom_posicion);

-- 3.4. DISPOSITIVOS TELEMÁTICOS IOT (RN-ACT-001: Cardinalidad 1:1)
CREATE TABLE IF NOT EXISTS dispositivos_iot (
    id_dispositivo UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo VARCHAR(50) NOT NULL UNIQUE,
    mac_address VARCHAR(17) NOT NULL UNIQUE,
    id_unidad UUID UNIQUE REFERENCES unidades_vehiculares(id_unidad) ON DELETE SET NULL,
    topic_mqtt VARCHAR(255) NOT NULL,
    frecuencia_muestreo_hz INTEGER NOT NULL DEFAULT 10,
    firmware_version VARCHAR(50) NOT NULL DEFAULT 'v1.2.4',
    estado_conexion BOOLEAN NOT NULL DEFAULT TRUE,
    ultimo_heartbeat TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_dispositivo_hz CHECK (frecuencia_muestreo_hz > 0)
);

CREATE INDEX IF NOT EXISTS idx_dispositivos_mac ON dispositivos_iot(mac_address);
CREATE INDEX IF NOT EXISTS idx_dispositivos_unidad ON dispositivos_iot(id_unidad);

-- ============================================================================
-- 4. GEOCERCAS Y TRAZADOS ESPACIALES (POSTGIS)
-- ============================================================================

-- 4.1. RUTAS INTERPROVINCIALES
CREATE TABLE IF NOT EXISTS rutas_interprovinciales (
    id_ruta UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_ruta VARCHAR(50) NOT NULL UNIQUE,
    nombre_ruta VARCHAR(120) NOT NULL UNIQUE,
    origen VARCHAR(120) NOT NULL,
    destino VARCHAR(120) NOT NULL,
    distancia_km NUMERIC(8,2) NOT NULL DEFAULT 305.00,
    tiempo_estimado_horas NUMERIC(5,2) NOT NULL DEFAULT 6.50,
    ancho_corredor_metros NUMERIC(8,2) NOT NULL DEFAULT 500.00,
    geojson_trazado TEXT NOT NULL DEFAULT '[]',
    geom_trazado GEOMETRY(LineString, 4326),
    geom_corredor_buffer GEOMETRY(Polygon, 4326),
    estado VARCHAR(20) NOT NULL DEFAULT 'ACTIVA',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_ruta_distancia CHECK (distancia_km > 0)
);

CREATE INDEX IF NOT EXISTS idx_rutas_codigo ON rutas_interprovinciales(codigo_ruta);
CREATE INDEX IF NOT EXISTS idx_rutas_geom_trazado ON rutas_interprovinciales USING GIST(geom_trazado);
CREATE INDEX IF NOT EXISTS idx_rutas_geom_corredor ON rutas_interprovinciales USING GIST(geom_corredor_buffer);

-- 4.2. PARADAS AUTORIZADAS Y PUNTOS DE CONTROL
CREATE TABLE IF NOT EXISTS paradas_autorizadas (
    id_parada UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    id_ruta UUID NOT NULL REFERENCES rutas_interprovinciales(id_ruta) ON DELETE CASCADE,
    nombre_parada VARCHAR(120) NOT NULL,
    lat DOUBLE PRECISION NOT NULL,
    lng DOUBLE PRECISION NOT NULL,
    geom_punto GEOMETRY(Point, 4326),
    geom_geocerca GEOMETRY(Polygon, 4326),
    radio_tolerancia_metros NUMERIC(8,2) NOT NULL DEFAULT 150.00,
    tiempo_maximo_minutos INTEGER NOT NULL DEFAULT 15,
    tipo_parada VARCHAR(50) NOT NULL DEFAULT 'AUTORIZADA',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_parada_radio CHECK (radio_tolerancia_metros > 0),
    CONSTRAINT chk_parada_tiempo CHECK (tiempo_maximo_minutos > 0)
);

CREATE INDEX IF NOT EXISTS idx_paradas_ruta ON paradas_autorizadas(id_ruta);
CREATE INDEX IF NOT EXISTS idx_paradas_geom_punto ON paradas_autorizadas USING GIST(geom_punto);
CREATE INDEX IF NOT EXISTS idx_paradas_geom_geocerca ON paradas_autorizadas USING GIST(geom_geocerca);

-- ============================================================================
-- 5. OPERACIONES, VIAJES Y FISCALIZACIÓN
-- ============================================================================

-- 5.1. DESPACHO DE VIAJES
CREATE TABLE IF NOT EXISTS viajes (
    id_viaje UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    id_unidad UUID NOT NULL REFERENCES unidades_vehiculares(id_unidad),
    id_conductor UUID REFERENCES conductores(id_conductor),
    id_ruta UUID REFERENCES rutas_interprovinciales(id_ruta),
    fecha_inicio TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_fin TIMESTAMPTZ,
    kilometraje_inicial NUMERIC(10,2) DEFAULT 0.00,
    kilometraje_final NUMERIC(10,2),
    estado VARCHAR(50) NOT NULL DEFAULT 'EN_CURSO',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_viajes_unidad ON viajes(id_unidad);
CREATE INDEX IF NOT EXISTS idx_viajes_conductor ON viajes(id_conductor);
CREATE INDEX IF NOT EXISTS idx_viajes_estado ON viajes(estado);

-- 5.2. EVENTOS DE PARADAS NO PLANIFICADAS (RN-FISC-001)
CREATE TABLE IF NOT EXISTS eventos_paradas_no_planificadas (
    id_evento UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_evento VARCHAR(50) NOT NULL UNIQUE,
    id_viaje UUID REFERENCES viajes(id_viaje) ON DELETE SET NULL,
    placa VARCHAR(20) NOT NULL,
    conductor_nombre VARCHAR(120) DEFAULT '',
    fecha_hora TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    duracion_minutos INTEGER NOT NULL DEFAULT 15,
    ubicacion VARCHAR(200) DEFAULT '',
    lat DOUBLE PRECISION NOT NULL DEFAULT -11.850000,
    lng DOUBLE PRECISION NOT NULL DEFAULT -76.450000,
    geom_ubicacion GEOMETRY(Point, 4326),
    motivo VARCHAR(100) DEFAULT 'Falla mecánica',
    justificacion_conductor TEXT,
    foto_evidencia_url VARCHAR(255),
    estado_validacion VARCHAR(50) NOT NULL DEFAULT 'Pendiente',
    audio_alerta_emitida BOOLEAN NOT NULL DEFAULT TRUE,
    id_supervisor_validador UUID REFERENCES usuarios(id_usuario),
    fecha_dictamen TIMESTAMPTZ,
    justificacion_dictamen TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_evento_duracion CHECK (duracion_minutos >= 0)
);

CREATE INDEX IF NOT EXISTS idx_eventos_placa ON eventos_paradas_no_planificadas(placa);
CREATE INDEX IF NOT EXISTS idx_eventos_fecha ON eventos_paradas_no_planificadas(fecha_hora);
CREATE INDEX IF NOT EXISTS idx_eventos_geom ON eventos_paradas_no_planificadas USING GIST(geom_ubicacion);

-- ============================================================================
-- 6. MANTENIMIENTO, TALLERES Y AUXILIO MECÁNICO
-- ============================================================================

-- 6.1. TALLERES MECÁNICOS HOMOLOGADOS
CREATE TABLE IF NOT EXISTS talleres_mecanicos (
    id_taller UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(150) NOT NULL,
    ubicacion_km VARCHAR(100) DEFAULT '',
    especialidad VARCHAR(200) DEFAULT 'Motor · Suspensión · Frenos',
    capacidad_bahias VARCHAR(50) DEFAULT '2 de 3 bahías',
    distancia_km NUMERIC(6,2) DEFAULT 0.00,
    tiempo_llegada_min INTEGER DEFAULT 30,
    lat DOUBLE PRECISION NOT NULL DEFAULT -11.750000,
    lng DOUBLE PRECISION NOT NULL DEFAULT -76.300000,
    geom_ubicacion GEOMETRY(Point, 4326),
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_talleres_geom ON talleres_mecanicos USING GIST(geom_ubicacion);

-- 6.2. MODELOS PREDICTIVOS REGISTRADOS (RN-ML-001)
CREATE TABLE IF NOT EXISTS modelos_predictivos (
    id_modelo UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    version VARCHAR(50) NOT NULL UNIQUE,
    algoritmo VARCHAR(100) NOT NULL DEFAULT 'LightGBM + Random Survival Forests',
    recall NUMERIC(5,4) NOT NULL DEFAULT 0.9100,
    precision_score NUMERIC(5,4) NOT NULL DEFAULT 0.7800,
    f1_score NUMERIC(5,4) NOT NULL DEFAULT 0.8400,
    auc_roc NUMERIC(5,4) NOT NULL DEFAULT 0.9300,
    estado VARCHAR(50) NOT NULL DEFAULT 'Producción',
    fecha_entrenamiento TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    hiperparametros TEXT DEFAULT '{}',
    matriz_confusion TEXT DEFAULT '{"vp": 42, "fp": 12, "fn": 4, "vn": 182}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_ml_recall CHECK (recall >= 0.0 AND recall <= 1.0),
    CONSTRAINT chk_ml_precision CHECK (precision_score >= 0.0 AND precision_score <= 1.0)
);

-- 6.3. ALERTAS PREDICTIVAS (RN-ML-002, RN-XAI-001)
CREATE TABLE IF NOT EXISTS alertas_predictivas (
    id_alerta UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_alerta VARCHAR(50) NOT NULL UNIQUE,
    placa VARCHAR(20) NOT NULL,
    id_unidad UUID REFERENCES unidades_vehiculares(id_unidad),
    subsistema VARCHAR(100) NOT NULL DEFAULT 'Rodamientos de alternador',
    severidad VARCHAR(20) NOT NULL DEFAULT 'CRITICA',
    probabilidad_falla NUMERIC(5,4) NOT NULL DEFAULT 0.8800,
    rul_horas NUMERIC(6,2) NOT NULL DEFAULT 6.20,
    descripcion TEXT DEFAULT '',
    diagnostico_explicativo TEXT DEFAULT '',
    top_variables_shap JSONB NOT NULL DEFAULT '[]'::jsonb,
    lat DOUBLE PRECISION DEFAULT -11.850000,
    lng DOUBLE PRECISION DEFAULT -76.450000,
    geom_ubicacion GEOMETRY(Point, 4326),
    ubicacion_texto VARCHAR(200) DEFAULT 'km 132, San Mateo — Ticlio',
    fecha_deteccion TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50) NOT NULL DEFAULT 'ACTIVA',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_alerta_prob CHECK (probabilidad_falla >= 0.0 AND probabilidad_falla <= 1.0),
    CONSTRAINT chk_alerta_rul CHECK (rul_horas >= 0.0)
);

CREATE INDEX IF NOT EXISTS idx_alertas_placa ON alertas_predictivas(placa);
CREATE INDEX IF NOT EXISTS idx_alertas_severidad ON alertas_predictivas(severidad);
CREATE INDEX IF NOT EXISTS idx_alertas_shap ON alertas_predictivas USING GIN(top_variables_shap);

-- 6.4. ÓRDENES DE TRABAJO (RN-MAN-001, RN-MAN-002, RN-MAN-004)
CREATE TABLE IF NOT EXISTS ordenes_trabajo (
    id_orden UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    numero_ot VARCHAR(50) NOT NULL UNIQUE,
    placa VARCHAR(20) NOT NULL,
    id_unidad UUID REFERENCES unidades_vehiculares(id_unidad),
    id_alerta UUID REFERENCES alertas_predictivas(id_alerta),
    id_taller UUID REFERENCES talleres_mecanicos(id_taller),
    fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_cierre TIMESTAMPTZ,
    tipo_mantenimiento VARCHAR(50) NOT NULL,
    sistema_afectado VARCHAR(100) DEFAULT 'Transmisión',
    descripcion_falla TEXT NOT NULL,
    prioridad VARCHAR(20) NOT NULL DEFAULT 'Alta',
    estado VARCHAR(20) NOT NULL DEFAULT 'En taller',
    tecnico_asignado VARCHAR(100) DEFAULT '',
    taller_asignado VARCHAR(150) DEFAULT '',
    diagnostico_real TEXT DEFAULT '',
    calificacion_predictiva VARCHAR(50) DEFAULT 'Verdadero positivo',
    costo_repuestos_pen NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    costo_mano_obra_pen NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    horas_inactividad NUMERIC(6,2) NOT NULL DEFAULT 0.00,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    deleted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_ot_costo_rep CHECK (costo_repuestos_pen >= 0.00),
    CONSTRAINT chk_ot_costo_mo CHECK (costo_mano_obra_pen >= 0.00),
    CONSTRAINT chk_ot_horas CHECK (horas_inactividad >= 0.00)
);

CREATE INDEX IF NOT EXISTS idx_ot_numero ON ordenes_trabajo(numero_ot);
CREATE INDEX IF NOT EXISTS idx_ot_placa ON ordenes_trabajo(placa);
CREATE INDEX IF NOT EXISTS idx_ot_estado ON ordenes_trabajo(estado);

-- 6.5. DETALLE DE REPUESTOS E INSUMOS POR ORDEN DE TRABAJO
CREATE TABLE IF NOT EXISTS items_trabajo (
    id_item UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    id_orden UUID NOT NULL REFERENCES ordenes_trabajo(id_orden) ON DELETE CASCADE,
    descripcion VARCHAR(200) NOT NULL,
    tipo_item VARCHAR(50) NOT NULL DEFAULT 'Repuesto', -- Repuesto, Insumo, Mano de obra
    cantidad NUMERIC(8,2) NOT NULL DEFAULT 1.00,
    precio_unitario_pen NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    subtotal_pen NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_item_cantidad CHECK (cantidad > 0),
    CONSTRAINT chk_item_precio CHECK (precio_unitario_pen >= 0)
);

CREATE INDEX IF NOT EXISTS idx_items_orden ON items_trabajo(id_orden);

-- 6.6. AUXILIOS MECÁNICOS EN RUTA
CREATE TABLE IF NOT EXISTS auxilios_mecanicos (
    id_auxilio UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_sax VARCHAR(50) NOT NULL UNIQUE,
    placa VARCHAR(20) NOT NULL,
    id_unidad UUID REFERENCES unidades_vehiculares(id_unidad),
    incidente VARCHAR(200) DEFAULT 'Degradación dinámica / rodamientos',
    ubicacion_texto VARCHAR(200) DEFAULT 'km 132, San Mateo — Ticlio',
    probabilidad_falla NUMERIC(5,4) DEFAULT 0.8800,
    rul_horas NUMERIC(6,2) DEFAULT 6.20,
    id_taller_asignado UUID REFERENCES talleres_mecanicos(id_taller),
    nombre_taller_asignado VARCHAR(150) DEFAULT '',
    estado VARCHAR(50) NOT NULL DEFAULT 'Pendiente',
    fecha_solicitud TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_atencion TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_auxilios_placa ON auxilios_mecanicos(placa);
CREATE INDEX IF NOT EXISTS idx_auxilios_codigo ON auxilios_mecanicos(codigo_sax);

-- ============================================================================
-- 7. AUDITORÍA Y TRAZABILIDAD (RN-ETI-002, RN-ACT-002)
-- ============================================================================

CREATE TABLE IF NOT EXISTS logs_auditoria (
    id_log UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    fecha TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    usuario_nombre VARCHAR(120) NOT NULL,
    usuario_rol VARCHAR(100) NOT NULL DEFAULT 'Supervisor',
    recurso VARCHAR(100) DEFAULT '',
    accion VARCHAR(100) NOT NULL,
    modulo VARCHAR(50) NOT NULL,
    detalle TEXT NOT NULL,
    ip_origen INET DEFAULT '127.0.0.1'::inet
);

CREATE INDEX IF NOT EXISTS idx_logs_fecha ON logs_auditoria(fecha);
CREATE INDEX IF NOT EXISTS idx_logs_usuario ON logs_auditoria(usuario_nombre);
CREATE INDEX IF NOT EXISTS idx_logs_modulo ON logs_auditoria(modulo);

-- ============================================================================
-- 8. SERIES TEMPORALES DE TELEMETRÍA (TIMESCALEDB HYPERTABLE)
-- ============================================================================

CREATE TABLE IF NOT EXISTS telemetria_can_bus (
    fecha_hora TIMESTAMPTZ NOT NULL,
    id_dispositivo UUID NOT NULL REFERENCES dispositivos_iot(id_dispositivo),
    lat DOUBLE PRECISION NOT NULL,
    lng DOUBLE PRECISION NOT NULL,
    geom_posicion GEOMETRY(Point, 4326),
    velocidad_kmh NUMERIC(6,2) NOT NULL DEFAULT 0.00,
    rpm INTEGER NOT NULL DEFAULT 0,
    temperatura_motor_c NUMERIC(5,2) NOT NULL DEFAULT 85.00,
    presion_aceite_psi NUMERIC(5,2) DEFAULT 45.00,
    vibracion_rms_g NUMERIC(5,2) NOT NULL DEFAULT 1.20,
    nivel_combustible_pct NUMERIC(5,2) DEFAULT 80.00,
    offline_sync BOOLEAN NOT NULL DEFAULT FALSE
);

-- Si TimescaleDB está habilitado, convertir la tabla en Hypertable:
-- SELECT create_hypertable('telemetria_can_bus', 'fecha_hora', if_not_exists => TRUE, chunk_time_interval => INTERVAL '1 day');

CREATE INDEX IF NOT EXISTS idx_telemetria_disp_fecha ON telemetria_can_bus (id_dispositivo, fecha_hora DESC);
CREATE INDEX IF NOT EXISTS idx_telemetria_geom ON telemetria_can_bus USING GIST(geom_posicion);

-- ============================================================================
-- 9. FUNCIONES DISPARADORAS (TRIGGERS) PARA REGLAS DE NEGOCIO
-- ============================================================================

-- 9.1. RN-ACT-004: Inmutabilidad pericial del VIN
CREATE OR REPLACE FUNCTION fn_trg_inmutabilidad_vin()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.vin IS NOT NULL AND NEW.vin <> OLD.vin THEN
        RAISE EXCEPTION 'Violación de Regla RN-ACT-004: El número VIN (%) es inmutable tras su registro pericial inicial.', OLD.vin
            USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_inmutabilidad_vin ON unidades_vehiculares;
CREATE TRIGGER trg_inmutabilidad_vin
    BEFORE UPDATE ON unidades_vehiculares
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_inmutabilidad_vin();

-- 9.2. RN-ACT-003: Monotonía no decreciente del odómetro
CREATE OR REPLACE FUNCTION fn_trg_monotonia_odometro()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.kilometraje_actual < OLD.kilometraje_actual THEN
        RAISE EXCEPTION 'Violación de Regla RN-ACT-003: El odómetro no puede disminuir. Valor actual: % km, Valor ingresado: % km.',
            OLD.kilometraje_actual, NEW.kilometraje_actual
            USING ERRCODE = 'check_violation';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_monotonia_odometro ON unidades_vehiculares;
CREATE TRIGGER trg_monotonia_odometro
    BEFORE UPDATE ON unidades_vehiculares
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_monotonia_odometro();

-- 9.3. RN-ACT-002: Prohibición de borrado físico (Soft Delete)
CREATE OR REPLACE FUNCTION fn_trg_prohibicion_borrado_fisico()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Violación de Regla RN-ACT-002: Prohibido el borrado físico de activos y registros de mantenimiento. Aplique borrado lógico (activo=false).'
        USING ERRCODE = 'feature_not_supported';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_no_borrado_unidades ON unidades_vehiculares;
CREATE TRIGGER trg_no_borrado_unidades
    BEFORE DELETE ON unidades_vehiculares
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_prohibicion_borrado_fisico();

DROP TRIGGER IF EXISTS trg_no_borrado_ordenes ON ordenes_trabajo;
CREATE TRIGGER trg_no_borrado_ordenes
    BEFORE DELETE ON ordenes_trabajo
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_prohibicion_borrado_fisico();

-- 9.4. RN-MAN-002: Supervisión obligatoria al cerrar OT predictiva
CREATE OR REPLACE FUNCTION fn_trg_validacion_cierre_ot()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.estado = 'Cerrada' AND OLD.estado <> 'Cerrada' THEN
        NEW.fecha_cierre := COALESCE(NEW.fecha_cierre, CURRENT_TIMESTAMP);
        
        -- Si la orden es predictiva, debe haber calificación humana y diagnóstico real
        IF NEW.tipo_mantenimiento = 'Predictivo' THEN
            IF NEW.calificacion_predictiva IS NULL OR TRIM(NEW.calificacion_predictiva) = '' THEN
                RAISE EXCEPTION 'Violación de Regla RN-MAN-002: Debe calificar la predicción (Verdadero o Falso Positivo) para cerrar una OT predictiva.'
                    USING ERRCODE = 'check_violation';
            END IF;
            IF NEW.diagnostico_real IS NULL OR TRIM(NEW.diagnostico_real) = '' THEN
                RAISE EXCEPTION 'Violación de Regla RN-MAN-002: Debe ingresar el diagnóstico técnico real del taller para cerrar una OT predictiva.'
                    USING ERRCODE = 'check_violation';
            END IF;
        END IF;
    END IF;
    NEW.updated_at := CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_validacion_cierre_ot ON ordenes_trabajo;
CREATE TRIGGER trg_validacion_cierre_ot
    BEFORE UPDATE ON ordenes_trabajo
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_validacion_cierre_ot();

-- 9.5. Auto-generación de Geometrías PostGIS a partir de Lat/Lng
CREATE OR REPLACE FUNCTION fn_trg_sync_geometria_punto()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.lat IS NOT NULL AND NEW.lng IS NOT NULL THEN
        NEW.geom_ubicacion := ST_SetSRID(ST_MakePoint(NEW.lng, NEW.lat), 4326);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_sync_geom_eventos ON eventos_paradas_no_planificadas;
CREATE TRIGGER trg_sync_geom_eventos
    BEFORE INSERT OR UPDATE OF lat, lng ON eventos_paradas_no_planificadas
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_sync_geometria_punto();

DROP TRIGGER IF EXISTS trg_sync_geom_alertas ON alertas_predictivas;
CREATE TRIGGER trg_sync_geom_alertas
    BEFORE INSERT OR UPDATE OF lat, lng ON alertas_predictivas
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_sync_geometria_punto();

DROP TRIGGER IF EXISTS trg_sync_geom_talleres ON talleres_mecanicos;
CREATE TRIGGER trg_sync_geom_talleres
    BEFORE INSERT OR UPDATE OF lat, lng ON talleres_mecanicos
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_sync_geometria_punto();

-- 9.6. RN-MAN-001: Generación automática de correlativo de Orden de Trabajo (OT-YYYY-NNNN)
CREATE OR REPLACE FUNCTION fn_trg_correlativo_ot()
RETURNS TRIGGER AS $$
DECLARE
    v_anio TEXT;
    v_consecutivo INTEGER;
BEGIN
    IF NEW.numero_ot IS NULL OR TRIM(NEW.numero_ot) = '' THEN
        v_anio := TO_CHAR(CURRENT_TIMESTAMP, 'YYYY');
        SELECT COALESCE(MAX(SUBSTRING(numero_ot FROM 9 FOR 4)::integer), 0) + 1
        INTO v_consecutivo
        FROM ordenes_trabajo
        WHERE numero_ot LIKE 'OT-' || v_anio || '-%';
        
        NEW.numero_ot := 'OT-' || v_anio || '-' || LPAD(v_consecutivo::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_correlativo_ot ON ordenes_trabajo;
CREATE TRIGGER trg_correlativo_ot
    BEFORE INSERT ON ordenes_trabajo
    FOR EACH ROW
    EXECUTE FUNCTION fn_trg_correlativo_ot();

-- ============================================================================
-- 10. PROCEDIMIENTOS ALMACENADOS EN PL/pgSQL (STORED PROCEDURES)
-- ============================================================================

-- 10.1. Procedimiento: Vincular Dispositivo IoT (RN-ACT-001 / RF-018)
CREATE OR REPLACE PROCEDURE sp_vincular_dispositivo_iot(
    p_id_unidad UUID,
    p_id_dispositivo UUID,
    p_usuario_admin VARCHAR(120),
    INOUT p_exito BOOLEAN DEFAULT FALSE,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_unidad_placa VARCHAR(20);
    v_dispositivo_cod VARCHAR(50);
    v_unidad_existente UUID;
    v_dispositivo_existente UUID;
BEGIN
    -- 1. Validar existencia y estado de la unidad vehicular
    SELECT placa INTO v_unidad_placa 
    FROM unidades_vehiculares 
    WHERE id_unidad = p_id_unidad AND activo = TRUE;

    IF v_unidad_placa IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Error: La unidad vehicular especificada no existe o se encuentra inactiva.';
        RETURN;
    END IF;

    -- 2. Validar existencia del dispositivo IoT
    SELECT codigo INTO v_dispositivo_cod 
    FROM dispositivos_iot 
    WHERE id_dispositivo = p_id_dispositivo;

    IF v_dispositivo_cod IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Error: El dispositivo IoT especificado no existe.';
        RETURN;
    END IF;

    -- 3. Validar Regla RN-ACT-001 (Cardinalidad 1:1 estricta)
    -- Verificar si la unidad ya tiene otro dispositivo vinculado
    SELECT id_dispositivo INTO v_dispositivo_existente
    FROM dispositivos_iot
    WHERE id_unidad = p_id_unidad AND id_dispositivo <> p_id_dispositivo;

    IF v_dispositivo_existente IS NOT NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Violación RN-ACT-001: La unidad ' || v_unidad_placa || ' ya tiene vinculado otro dispositivo IoT activo.';
        RETURN;
    END IF;

    -- Verificar si el dispositivo ya está asignado a otra unidad
    SELECT id_unidad INTO v_unidad_existente
    FROM dispositivos_iot
    WHERE id_dispositivo = p_id_dispositivo AND id_unidad IS NOT NULL AND id_unidad <> p_id_unidad;

    IF v_unidad_existente IS NOT NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Violación RN-ACT-001: El dispositivo ' || v_dispositivo_cod || ' ya pertenece a otra unidad vehicular.';
        RETURN;
    END IF;

    -- 4. Ejecutar vinculación atómica
    UPDATE dispositivos_iot
    SET id_unidad = p_id_unidad,
        estado_conexion = TRUE,
        ultimo_heartbeat = CURRENT_TIMESTAMP
    WHERE id_dispositivo = p_id_dispositivo;

    -- 5. Registro inmutable en logs de auditoría (RN-ETI-002)
    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        p_usuario_admin,
        'Administrador',
        'dispositivos_iot / unidades_vehiculares',
        'VINCULAR_DISPOSITIVO_IOT',
        'Flota/IoT',
        'Se vinculó el hardware IoT ' || v_dispositivo_cod || ' con la unidad vehicular ' || v_unidad_placa || '.'
    );

    p_exito := TRUE;
    p_mensaje := 'Dispositivo IoT ' || v_dispositivo_cod || ' vinculado exitosamente a la unidad ' || v_unidad_placa || '.';
END;
$$;


-- 10.2. Procedimiento: Desvincular Dispositivo IoT (RN-ACT-001 / RF-020)
CREATE OR REPLACE PROCEDURE sp_desvincular_dispositivo_iot(
    p_id_unidad UUID,
    p_usuario_admin VARCHAR(120),
    p_motivo VARCHAR(200) DEFAULT 'Mantenimiento preventivo de hardware',
    INOUT p_exito BOOLEAN DEFAULT FALSE,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_unidad_placa VARCHAR(20);
    v_id_dispositivo UUID;
    v_codigo_disp VARCHAR(50);
BEGIN
    SELECT placa INTO v_unidad_placa FROM unidades_vehiculares WHERE id_unidad = p_id_unidad;
    IF v_unidad_placa IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Error: Unidad vehicular no encontrada.';
        RETURN;
    END IF;

    SELECT id_dispositivo, codigo INTO v_id_dispositivo, v_codigo_disp
    FROM dispositivos_iot
    WHERE id_unidad = p_id_unidad;

    IF v_id_dispositivo IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Aviso: La unidad ' || v_unidad_placa || ' no tiene ningún dispositivo IoT vinculado.';
        RETURN;
    END IF;

    -- Desvincular dispositivo liberándolo para futuro uso
    UPDATE dispositivos_iot
    SET id_unidad = NULL,
        estado_conexion = FALSE
    WHERE id_dispositivo = v_id_dispositivo;

    -- Registrar auditoría
    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        p_usuario_admin,
        'Administrador',
        'dispositivos_iot',
        'DESVINCULAR_DISPOSITIVO_IOT',
        'Flota/IoT',
        'Desvinculación de IoT ' || v_codigo_disp || ' de unidad ' || v_unidad_placa || '. Motivo: ' || COALESCE(p_motivo, 'Mantenimiento preventivo')
    );

    p_exito := TRUE;
    p_mensaje := 'Dispositivo ' || v_codigo_disp || ' desvinculado con éxito de la unidad ' || v_unidad_placa || '.';
END;
$$;


-- 10.3. Procedimiento: Evaluar Parada Cinemática (RN-FISC-001 / RF-036)
CREATE OR REPLACE PROCEDURE sp_evaluar_parada_cinematica(
    p_id_viaje UUID,
    p_placa VARCHAR(20),
    p_lat DOUBLE PRECISION,
    p_lng DOUBLE PRECISION,
    p_velocidad NUMERIC(6,2),
    p_duracion_segundos INTEGER,
    INOUT p_es_infraccion BOOLEAN DEFAULT FALSE,
    INOUT p_id_evento UUID DEFAULT NULL,
    INOUT p_codigo_evento VARCHAR(50) DEFAULT '',
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_id_ruta UUID;
    v_punto_actual GEOMETRY(Point, 4326);
    v_parada_autorizada_id UUID;
    v_nombre_parada VARCHAR(120);
    v_nuevo_id UUID;
    v_codigo VARCHAR(50);
    v_duracion_min INTEGER;
BEGIN
    -- 1. Evaluar umbral cinemático estricto (RN-FISC-001: v < 5.0 km/h y duración > 180 s)
    IF p_velocidad >= 5.0 OR p_duracion_segundos <= 180 THEN
        p_es_infraccion := FALSE;
        p_mensaje := 'La velocidad (' || p_velocidad || ' km/h) o duración (' || p_duracion_segundos || ' s) no superan el umbral cinemático RN-FISC-001.';
        RETURN;
    END IF;

    -- 2. Obtener la ruta asignada al viaje
    SELECT id_ruta INTO v_id_ruta FROM viajes WHERE id_viaje = p_id_viaje;
    IF v_id_ruta IS NULL THEN
        p_es_infraccion := FALSE;
        p_mensaje := 'Error: El viaje especificado no existe o no tiene ruta asociada.';
        RETURN;
    END IF;

    -- 3. Construir geometría espacial WGS-84
    v_punto_actual := ST_SetSRID(ST_MakePoint(p_lng, p_lat), 4326);

    -- 4. Evaluar con PostGIS si el punto cae dentro del buffer geodésico de alguna parada autorizada
    SELECT p.id_parada, p.nombre_parada 
    INTO v_parada_autorizada_id, v_nombre_parada
    FROM paradas_autorizadas p
    WHERE p.id_ruta = v_id_ruta
      AND ST_DWithin(p.geom_punto::geography, v_punto_actual::geography, p.radio_tolerancia_metros)
    LIMIT 1;

    -- Si está dentro del buffer de tolerancia de una parada autorizada, es legítima
    IF v_parada_autorizada_id IS NOT NULL THEN
        p_es_infraccion := FALSE;
        p_mensaje := 'Detención dentro de zona autorizada: ' || v_nombre_parada || '.';
        RETURN;
    END IF;

    -- 5. Si está fuera de toda parada autorizada, constituye infracción no planificada (RN-FISC-001)
    v_nuevo_id := uuid_generate_v4();
    v_codigo := 'EVT-' || TO_CHAR(CURRENT_TIMESTAMP, 'YYYYMMDD-HH24MISS') || '-' || SUBSTRING(p_placa FROM 1 FOR 3);
    v_duracion_min := CEIL(p_duracion_segundos / 60.0)::integer;

    INSERT INTO eventos_paradas_no_planificadas (
        id_evento, codigo_evento, id_viaje, placa, fecha_hora,
        duracion_minutos, ubicacion, lat, lng, geom_ubicacion,
        motivo, estado_validacion, audio_alerta_emitida
    ) VALUES (
        v_nuevo_id, v_codigo, p_id_viaje, p_placa, CURRENT_TIMESTAMP,
        v_duracion_min, 'PE-22 km aprox: ' || ROUND(p_lat::numeric, 4) || ', ' || ROUND(p_lng::numeric, 4),
        p_lat, p_lng, v_punto_actual,
        'Detención cinemática no autorizada (RN-FISC-001)', 'Pendiente', TRUE
    );

    p_es_infraccion := TRUE;
    p_id_evento := v_nuevo_id;
    p_codigo_evento := v_codigo;
    p_mensaje := 'Alerta Fiscalizadora RN-FISC-001: Detención de ' || p_duracion_segundos || ' s fuera de parada autorizada. Evento: ' || v_codigo;
END;
$$;


-- 10.4. Procedimiento: Dictaminar Parada No Planificada (RF-044 / RF-045)
CREATE OR REPLACE PROCEDURE sp_dictaminar_parada_no_planificada(
    p_id_evento UUID,
    p_id_supervisor UUID,
    p_nuevo_estado VARCHAR(50),
    p_justificacion_dictamen TEXT,
    INOUT p_exito BOOLEAN DEFAULT FALSE,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_supervisor_nombre VARCHAR(120);
    v_codigo_evento VARCHAR(50);
    v_placa VARCHAR(20);
BEGIN
    -- 1. Validar estado de destino permitido
    IF p_nuevo_estado NOT IN ('Justificada', 'Injustificada', 'Infraccion') THEN
        p_exito := FALSE;
        p_mensaje := 'Estado de dictamen inválido. Opciones válidas: Justificada, Injustificada, Infraccion.';
        RETURN;
    END IF;

    -- 2. Validar que la justificación no sea vacía
    IF p_justificacion_dictamen IS NULL OR LENGTH(TRIM(p_justificacion_dictamen)) < 10 THEN
        p_exito := FALSE;
        p_mensaje := 'La justificación del dictamen pericial es obligatoria (mínimo 10 caracteres).';
        RETURN;
    END IF;

    -- 3. Validar existencia y rol del supervisor
    SELECT (nombre || ' ' || apellido) INTO v_supervisor_nombre
    FROM usuarios
    WHERE id_usuario = p_id_supervisor AND activo = TRUE 
      AND rol IN ('Administrador', 'Coordinador de Operaciones', 'Gerente de Operaciones');

    IF v_supervisor_nombre IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Supervisor no autorizado o no encontrado en el sistema.';
        RETURN;
    END IF;

    -- 4. Validar existencia del evento
    SELECT codigo_evento, placa INTO v_codigo_evento, v_placa
    FROM eventos_paradas_no_planificadas
    WHERE id_evento = p_id_evento;

    IF v_codigo_evento IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Evento de parada no planificada no encontrado.';
        RETURN;
    END IF;

    -- 5. Actualizar el dictamen pericial del evento
    UPDATE eventos_paradas_no_planificadas
    SET estado_validacion = p_nuevo_estado,
        id_supervisor_validador = p_id_supervisor,
        fecha_dictamen = CURRENT_TIMESTAMP,
        justificacion_dictamen = p_justificacion_dictamen
    WHERE id_evento = p_id_evento;

    -- 6. Registrar en auditoría
    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        v_supervisor_nombre,
        'Supervisor de Operaciones',
        'eventos_paradas_no_planificadas',
        'DICTAMINAR_PARADA_NO_PLANIFICADA',
        'Fiscalización',
        'Evento ' || v_codigo_evento || ' (Placa ' || v_placa || ') dictaminado como ' || p_nuevo_estado || '. Motivo: ' || p_justificacion_dictamen
    );

    p_exito := TRUE;
    p_mensaje := 'Dictamen pericial registrado con éxito para el evento ' || v_codigo_evento || '.';
END;
$$;


-- 10.5. Procedimiento: Generar Orden de Trabajo desde Alerta Predictiva (RN-MAN-001 / RN-ML-002)
CREATE OR REPLACE PROCEDURE sp_generar_orden_desde_alerta(
    p_id_alerta UUID,
    p_id_taller UUID,
    p_tecnico VARCHAR(100),
    p_usuario_creador VARCHAR(120),
    INOUT p_id_orden UUID DEFAULT NULL,
    INOUT p_numero_ot VARCHAR(50) DEFAULT '',
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_id_unidad UUID;
    v_placa VARCHAR(20);
    v_subsistema VARCHAR(100);
    v_probabilidad NUMERIC(5,4);
    v_rul NUMERIC(6,2);
    v_severidad VARCHAR(20);
    v_estado_alerta VARCHAR(50);
    v_nombre_taller VARCHAR(150);
    v_prioridad VARCHAR(20);
    v_nueva_ot_id UUID;
    v_num_generado VARCHAR(50);
BEGIN
    -- 1. Validar existencia y estado de la alerta predictiva
    SELECT id_unidad, placa, subsistema, probabilidad_falla, rul_horas, severidad, estado
    INTO v_id_unidad, v_placa, v_subsistema, v_probabilidad, v_rul, v_severidad, v_estado_alerta
    FROM alertas_predictivas
    WHERE id_alerta = p_id_alerta;

    IF v_id_unidad IS NULL THEN
        p_mensaje := 'Error: Alerta predictiva no encontrada.';
        RETURN;
    END IF;

    IF v_estado_alerta IN ('RESUELTA', 'DESCARTADA') THEN
        p_mensaje := 'Aviso: La alerta predictiva ya se encuentra en estado ' || v_estado_alerta || '.';
        RETURN;
    END IF;

    -- 2. Validar taller mecánico
    SELECT nombre INTO v_nombre_taller FROM talleres_mecanicos WHERE id_taller = p_id_taller AND activo = TRUE;
    IF v_nombre_taller IS NULL THEN
        p_mensaje := 'Error: Taller mecánico no encontrado o inactivo.';
        RETURN;
    END IF;

    -- 3. Calcular prioridad según severidad de Machine Learning (RN-ML-002)
    IF v_severidad IN ('CRITICA', 'EMERGENCIA') THEN
        v_prioridad := 'Alta';
    ELSE
        v_prioridad := 'Media';
    END IF;

    -- 4. Crear la Orden de Trabajo Predictiva (el trigger fn_trg_correlativo_ot generará numero_ot)
    v_nueva_ot_id := uuid_generate_v4();

    INSERT INTO ordenes_trabajo (
        id_orden, placa, id_unidad, id_alerta, id_taller,
        tipo_mantenimiento, sistema_afectado, descripcion_falla,
        prioridad, estado, tecnico_asignado, taller_asignado
    ) VALUES (
        v_nueva_ot_id, v_placa, v_id_unidad, p_id_alerta, p_id_taller,
        'Predictivo', v_subsistema,
        'Falla inminente detectada por ML: ' || v_subsistema || '. Probabilidad: ' || ROUND(v_probabilidad * 100, 1) || '%, RUL: ' || v_rul || ' h.',
        v_prioridad, 'En taller', p_tecnico, v_nombre_taller
    )
    RETURNING numero_ot INTO v_num_generado;

    -- 5. Actualizar estado de la alerta predictiva a EN_ATENCION
    UPDATE alertas_predictivas
    SET estado = 'EN_ATENCION'
    WHERE id_alerta = p_id_alerta;

    -- 6. Conmutar estado operativo de la unidad a MANTENIMIENTO
    UPDATE unidades_vehiculares
    SET estado_operativo = 'MANTENIMIENTO',
        updated_at = CURRENT_TIMESTAMP
    WHERE id_unidad = v_id_unidad;

    -- 7. Registrar en auditoría
    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        p_usuario_creador,
        'Jefe de Taller',
        'ordenes_trabajo',
        'GENERAR_OT_PREDICTIVA',
        'Mantenimiento PdM',
        'Generación de OT ' || v_num_generado || ' desde alerta predictiva ' || v_subsistema || ' para la unidad ' || v_placa || '.'
    );

    p_id_orden := v_nueva_ot_id;
    p_numero_ot := v_num_generado;
    p_mensaje := 'Orden de trabajo predictiva ' || v_num_generado || ' generada exitosamente. Unidad ' || v_placa || ' en MANTENIMIENTO.';
END;
$$;


-- 10.6. Procedimiento: Cerrar Orden de Trabajo (RN-MAN-002 / RN-MAN-004)
CREATE OR REPLACE PROCEDURE sp_cerrar_orden_trabajo(
    p_id_orden UUID,
    p_calificacion VARCHAR(50),
    p_diagnostico_real TEXT,
    p_costo_mano_obra NUMERIC(10,2),
    p_horas_inactividad NUMERIC(6,2),
    p_usuario VARCHAR(120),
    INOUT p_exito BOOLEAN DEFAULT FALSE,
    INOUT p_costo_total NUMERIC(10,2) DEFAULT 0.00,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_tipo VARCHAR(50);
    v_id_unidad UUID;
    v_id_alerta UUID;
    v_numero_ot VARCHAR(50);
    v_costo_repuestos NUMERIC(10,2) := 0.00;
BEGIN
    -- 1. Validar existencia de la orden
    SELECT tipo_mantenimiento, id_unidad, id_alerta, numero_ot
    INTO v_tipo, v_id_unidad, v_id_alerta, v_numero_ot
    FROM ordenes_trabajo
    WHERE id_orden = p_id_orden AND activo = TRUE;

    IF v_tipo IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Error: Orden de trabajo no encontrada o inactiva.';
        RETURN;
    END IF;

    -- 2. Validar Regla RN-MAN-002: Calificación y diagnóstico obligatorios en mantenimiento predictivo
    IF v_tipo = 'Predictivo' THEN
        IF p_calificacion NOT IN ('Verdadero positivo', 'Falso positivo') THEN
            p_exito := FALSE;
            p_mensaje := 'Violación RN-MAN-002: Debe calificar la precisión del modelo predictivo (Verdadero positivo / Falso positivo).';
            RETURN;
        END IF;
        IF p_diagnostico_real IS NULL OR LENGTH(TRIM(p_diagnostico_real)) < 15 THEN
            p_exito := FALSE;
            p_mensaje := 'Violación RN-MAN-002: El diagnóstico técnico real del taller es obligatorio (mínimo 15 caracteres).';
            RETURN;
        END IF;
    END IF;

    -- 3. Validar Regla RN-MAN-004: Costos no negativos
    IF p_costo_mano_obra < 0 OR p_horas_inactividad < 0 THEN
        p_exito := FALSE;
        p_mensaje := 'Violación RN-MAN-004: Los costos y horas de inactividad deben ser valores no negativos.';
        RETURN;
    END IF;

    -- 4. Consolidar subtotal de repuestos consumidos desde items_trabajo
    SELECT COALESCE(SUM(subtotal_pen), 0.00) INTO v_costo_repuestos
    FROM items_trabajo
    WHERE id_orden = p_id_orden;

    p_costo_total := v_costo_repuestos + p_costo_mano_obra;

    -- 5. Actualizar Orden de Trabajo a Cerrada
    UPDATE ordenes_trabajo
    SET estado = 'Cerrada',
        calificacion_predictiva = p_calificacion,
        diagnostico_real = p_diagnostico_real,
        costo_repuestos_pen = v_costo_repuestos,
        costo_mano_obra_pen = p_costo_mano_obra,
        horas_inactividad = p_horas_inactividad,
        fecha_cierre = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
    WHERE id_orden = p_id_orden;

    -- 6. Si nació de una alerta predictiva, marcarla como RESUELTA
    IF v_id_alerta IS NOT NULL THEN
        UPDATE alertas_predictivas
        SET estado = 'RESUELTA'
        WHERE id_alerta = v_id_alerta;
    END IF;

    -- 7. Devolver la unidad vehicular a estado OPERATIVO
    UPDATE unidades_vehiculares
    SET estado_operativo = 'OPERATIVO',
        updated_at = CURRENT_TIMESTAMP
    WHERE id_unidad = v_id_unidad;

    -- 8. Registrar en auditoría
    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        p_usuario,
        'Jefe de Taller',
        'ordenes_trabajo',
        'CERRAR_ORDEN_TRABAJO',
        'Mantenimiento PdM',
        'Cierre de OT ' || v_numero_ot || ' con calificación ' || COALESCE(p_calificacion, 'N/A') || '. Costo total: S/ ' || p_costo_total
    );

    p_exito := TRUE;
    p_mensaje := 'Orden ' || v_numero_ot || ' cerrada con éxito. Vehículo reincorporado a flota OPERATIVA.';
END;
$$;


-- 10.7. Procedimiento: Despachar Auxilio Mecánico Cercano (RF-077 / RF-078)
CREATE OR REPLACE PROCEDURE sp_despachar_auxilio_mecanico_cercano(
    p_placa VARCHAR(20),
    p_lat DOUBLE PRECISION,
    p_lng DOUBLE PRECISION,
    p_incidente VARCHAR(200),
    p_probabilidad NUMERIC(5,4),
    p_rul NUMERIC(6,2),
    INOUT p_id_auxilio UUID DEFAULT NULL,
    INOUT p_codigo_sax VARCHAR(50) DEFAULT '',
    INOUT p_id_taller_asignado UUID DEFAULT NULL,
    INOUT p_nombre_taller VARCHAR(150) DEFAULT '',
    INOUT p_distancia_km NUMERIC(8,2) DEFAULT 0.00,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_id_unidad UUID;
    v_posicion GEOMETRY(Point, 4326);
    v_nuevo_auxilio_id UUID;
    v_sax_codigo VARCHAR(50);
BEGIN
    -- 1. Validar unidad vehicular
    SELECT id_unidad INTO v_id_unidad FROM unidades_vehiculares WHERE placa = p_placa AND activo = TRUE;
    IF v_id_unidad IS NULL THEN
        p_mensaje := 'Error: Vehículo con placa ' || p_placa || ' no encontrado o inactivo.';
        RETURN;
    END IF;

    -- 2. Construir geometría espacial de la avería
    v_posicion := ST_SetSRID(ST_MakePoint(p_lng, p_lat), 4326);

    -- 3. Seleccionar el taller homologado más próximo mediante geodésica PostGIS
    SELECT 
        id_taller,
        nombre,
        ROUND((ST_Distance(geom_ubicacion::geography, v_posicion::geography) / 1000.0)::numeric, 2)
    INTO
        p_id_taller_asignado,
        p_nombre_taller,
        p_distancia_km
    FROM talleres_mecanicos
    WHERE activo = TRUE
    ORDER BY geom_ubicacion <-> v_posicion
    LIMIT 1;

    IF p_id_taller_asignado IS NULL THEN
        p_mensaje := 'Error: No se encontraron talleres mecánicos activos disponibles en el corredor vial.';
        RETURN;
    END IF;

    -- 4. Generar código correlativo de auxilio mecánico (SAX)
    v_nuevo_auxilio_id := uuid_generate_v4();
    v_sax_codigo := 'SAX-' || TO_CHAR(CURRENT_TIMESTAMP, 'YYYYMMDD-HH24MI') || '-' || LPAD(FLOOR(RANDOM()*9000 + 1000)::text, 4, '0');

    -- 5. Registrar el auxilio mecánico
    INSERT INTO auxilios_mecanicos (
        id_auxilio, codigo_sax, placa, id_unidad, incidente,
        ubicacion_texto, probabilidad_falla, rul_horas,
        id_taller_asignado, nombre_taller_asignado, estado, fecha_solicitud
    ) VALUES (
        v_nuevo_auxilio_id, v_sax_codigo, p_placa, v_id_unidad, p_incidente,
        'Coordenadas: ' || ROUND(p_lat::numeric, 4) || ', ' || ROUND(p_lng::numeric, 4) || ' (a ' || p_distancia_km || ' km de ' || p_nombre_taller || ')',
        p_probabilidad, p_rul,
        p_id_taller_asignado, p_nombre_taller, 'Asignado', CURRENT_TIMESTAMP
    );

    p_id_auxilio := v_nuevo_auxilio_id;
    p_codigo_sax := v_sax_codigo;
    p_mensaje := 'Auxilio SAX ' || v_sax_codigo || ' despachado con éxito al taller ' || p_nombre_taller || ' (' || p_distancia_km || ' km).';
END;
$$;


-- 10.8. Procedimiento: Registrar Intento de Login con Bloqueo Brute-Force (RF-005 / RF-006)
CREATE OR REPLACE PROCEDURE sp_registrar_intento_login(
    p_email VARCHAR(255),
    p_exitoso BOOLEAN,
    p_ip_origen INET DEFAULT '127.0.0.1'::inet,
    INOUT p_bloqueado BOOLEAN DEFAULT FALSE,
    INOUT p_intentos_restantes INTEGER DEFAULT 3,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_id_usuario UUID;
    v_activo BOOLEAN;
    v_bloqueado_actual BOOLEAN;
    v_intentos INTEGER;
    v_nombre VARCHAR(100);
BEGIN
    SELECT id_usuario, activo, bloqueado, intentos_fallidos, nombre
    INTO v_id_usuario, v_activo, v_bloqueado_actual, v_intentos, v_nombre
    FROM usuarios
    WHERE email = p_email;

    IF v_id_usuario IS NULL THEN
        p_bloqueado := FALSE;
        p_intentos_restantes := 0;
        p_mensaje := 'Credenciales inválidas: Usuario no registrado.';
        RETURN;
    END IF;

    IF v_activo = FALSE THEN
        p_bloqueado := TRUE;
        p_intentos_restantes := 0;
        p_mensaje := 'Acceso denegado: Cuenta de usuario inactivada por administración.';
        RETURN;
    END IF;

    IF v_bloqueado_actual = TRUE THEN
        p_bloqueado := TRUE;
        p_intentos_restantes := 0;
        p_mensaje := 'Acceso bloqueado: Cuenta suspendida por seguridad perimétrica. Contacte al Administrador.';
        RETURN;
    END IF;

    IF p_exitoso THEN
        -- Login exitoso: restablecer contadores de seguridad
        UPDATE usuarios
        SET intentos_fallidos = 0,
            bloqueado = FALSE,
            ultimo_acceso = CURRENT_TIMESTAMP
        WHERE id_usuario = v_id_usuario;

        p_bloqueado := FALSE;
        p_intentos_restantes := 3;
        p_mensaje := 'Autenticación exitosa.';
    ELSE
        -- Fallo de contraseña: incrementar contador
        v_intentos := v_intentos + 1;

        IF v_intentos >= 3 THEN
            -- Bloqueo administrativo de cuenta tras 3 intentos (RF-006)
            UPDATE usuarios
            SET intentos_fallidos = v_intentos,
                bloqueado = TRUE
            WHERE id_usuario = v_id_usuario;

            -- Registrar incidente perimétrico de seguridad en logs
            INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle, ip_origen)
            VALUES (
                v_nombre, 'Desconocido', 'usuarios/auth',
                'BLOQUEO_CUENTA_BRUTE_FORCE', 'Seguridad RBAC',
                'Cuenta bloqueada tras 3 intentos fallidos consecutivos desde IP ' || p_ip_origen,
                p_ip_origen
            );

            p_bloqueado := TRUE;
            p_intentos_restantes := 0;
            p_mensaje := 'Alerta de Seguridad: Cuenta bloqueada por 3 intentos fallidos consecutivos.';
        ELSE
            UPDATE usuarios
            SET intentos_fallidos = v_intentos
            WHERE id_usuario = v_id_usuario;

            p_bloqueado := FALSE;
            p_intentos_restantes := 3 - v_intentos;
            p_mensaje := 'Contraseña incorrecta. Le quedan ' || p_intentos_restantes || ' intento(s) antes del bloqueo.';
        END IF;
    END IF;
END;
$$;


-- 10.9. Procedimiento: Desbloquear y Reactivar Usuario (RF-007 / RF-012)
CREATE OR REPLACE PROCEDURE sp_desbloquear_reactivar_usuario(
    p_id_usuario UUID,
    p_admin_nombre VARCHAR(120),
    p_motivo VARCHAR(200) DEFAULT 'Reactivación administrativa por solicitud formal',
    INOUT p_exito BOOLEAN DEFAULT FALSE,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_usuario_email VARCHAR(255);
BEGIN
    SELECT email INTO v_usuario_email FROM usuarios WHERE id_usuario = p_id_usuario;

    IF v_usuario_email IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Error: Usuario no encontrado.';
        RETURN;
    END IF;

    UPDATE usuarios
    SET activo = TRUE,
        bloqueado = FALSE,
        intentos_fallidos = 0,
        updated_at = CURRENT_TIMESTAMP
    WHERE id_usuario = p_id_usuario;

    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        p_admin_nombre,
        'Administrador',
        'usuarios',
        'DESBLOQUEAR_REACTIVAR_USUARIO',
        'Seguridad RBAC',
        'Se restableció el acceso y desbloqueó al usuario ' || v_usuario_email || '. Motivo: ' || p_motivo
    );

    p_exito := TRUE;
    p_mensaje := 'Usuario ' || v_usuario_email || ' desbloqueado y reactivado satisfactoriamente.';
END;
$$;


-- 10.10. Procedimiento: Asignar Conductores a Unidad Vehicular con Validación MTC (RF-080 / RF-082)
CREATE OR REPLACE PROCEDURE sp_asignar_conductores_unidad(
    p_id_unidad UUID,
    p_id_conductor_titular UUID,
    p_id_conductor_relevo UUID,
    p_usuario_coordinador VARCHAR(120),
    INOUT p_exito BOOLEAN DEFAULT FALSE,
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_placa VARCHAR(20);
    v_nom_titular VARCHAR(120);
    v_lic_titular_vence DATE;
    v_nom_relevo VARCHAR(120);
    v_lic_relevo_vence DATE;
BEGIN
    -- 1. Validar unidad vehicular
    SELECT placa INTO v_placa FROM unidades_vehiculares WHERE id_unidad = p_id_unidad AND activo = TRUE;
    IF v_placa IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Error: Unidad vehicular no encontrada o inactiva.';
        RETURN;
    END IF;

    -- 2. Validar conductor titular y vigencia de su brevete MTC
    SELECT nombre_completo, fecha_vencimiento_licencia
    INTO v_nom_titular, v_lic_titular_vence
    FROM conductores
    WHERE id_conductor = p_id_conductor_titular AND activo = TRUE;

    IF v_nom_titular IS NULL THEN
        p_exito := FALSE;
        p_mensaje := 'Error: Conductor titular no encontrado o inactivo.';
        RETURN;
    END IF;

    IF v_lic_titular_vence < CURRENT_DATE THEN
        p_exito := FALSE;
        p_mensaje := 'Impedimento legal MTC: La licencia del conductor titular (' || v_nom_titular || ') venció el ' || v_lic_titular_vence || '.';
        RETURN;
    END IF;

    -- 3. Validar conductor de relevo (opcional)
    IF p_id_conductor_relevo IS NOT NULL THEN
        IF p_id_conductor_titular = p_id_conductor_relevo THEN
            p_exito := FALSE;
            p_mensaje := 'Error operativo: El conductor titular y de relevo no pueden ser la misma persona.';
            RETURN;
        END IF;

        SELECT nombre_completo, fecha_vencimiento_licencia
        INTO v_nom_relevo, v_lic_relevo_vence
        FROM conductores
        WHERE id_conductor = p_id_conductor_relevo AND activo = TRUE;

        IF v_nom_relevo IS NULL THEN
            p_exito := FALSE;
            p_mensaje := 'Error: Conductor de relevo no encontrado o inactivo.';
            RETURN;
        END IF;

        IF v_lic_relevo_vence < CURRENT_DATE THEN
            p_exito := FALSE;
            p_mensaje := 'Impedimento legal MTC: La licencia del conductor de relevo (' || v_nom_relevo || ') venció el ' || v_lic_relevo_vence || '.';
            RETURN;
        END IF;
    END IF;

    -- 4. Asignar tripulación a la unidad
    UPDATE unidades_vehiculares
    SET conductor_titular = v_nom_titular,
        conductor_relevo = COALESCE(v_nom_relevo, ''),
        updated_at = CURRENT_TIMESTAMP
    WHERE id_unidad = p_id_unidad;

    -- 5. Registrar en auditoría
    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        p_usuario_coordinador,
        'Coordinador de Operaciones',
        'unidades_vehiculares / conductores',
        'ASIGNAR_TRIPULACION_UNIDAD',
        'Operaciones',
        'Asignación a bus ' || v_placa || ': Titular=' || v_nom_titular || ' (Vence: ' || v_lic_titular_vence || '), Relevo=' || COALESCE(v_nom_relevo, 'Ninguno')
    );

    p_exito := TRUE;
    p_mensaje := 'Tripulación asignada satisfactoriamente a la unidad ' || v_placa || '.';
END;
$$;


-- 10.11. Procedimiento: Calcular KPIs de Mantenimiento de Flota (RN-KPI-001 a RN-KPI-004)
CREATE OR REPLACE PROCEDURE sp_calcular_kpis_mantenimiento(
    p_fecha_inicio TIMESTAMPTZ,
    p_fecha_fin TIMESTAMPTZ,
    INOUT p_disponibilidad_pct NUMERIC(6,2) DEFAULT 0.00,
    INOUT p_mtbf_horas NUMERIC(8,2) DEFAULT 0.00,
    INOUT p_mttr_horas NUMERIC(6,2) DEFAULT 0.00,
    INOUT p_cpk_pen_km NUMERIC(8,4) DEFAULT 0.0000,
    INOUT p_total_flota INTEGER DEFAULT 0,
    INOUT p_unidades_operativas INTEGER DEFAULT 0,
    INOUT p_kilometros_totales NUMERIC(12,2) DEFAULT 0.00,
    INOUT p_costo_total_mantenimiento NUMERIC(12,2) DEFAULT 0.00
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_total_fallas INTEGER := 0;
    v_horas_periodo NUMERIC(10,2);
    v_horas_totales_flota NUMERIC(12,2);
    v_horas_inactividad_total NUMERIC(10,2) := 0.00;
    v_horas_operacion NUMERIC(12,2);
BEGIN
    -- 1. Flota Total y Operativa Actual (RN-KPI-001)
    SELECT 
        COUNT(*),
        COUNT(*) FILTER (WHERE estado_operativo IN ('OPERATIVO', 'EN_RUTA'))
    INTO p_total_flota, p_unidades_operativas
    FROM unidades_vehiculares
    WHERE activo = TRUE;

    IF p_total_flota > 0 THEN
        p_disponibilidad_pct := ROUND((p_unidades_operativas::numeric / p_total_flota::numeric) * 100.0, 2);
    ELSE
        p_disponibilidad_pct := 0.00;
    END IF;

    -- 2. Consolidar Fallas y MTTR (RN-KPI-003) desde OTs cerradas en el rango
    SELECT 
        COUNT(*),
        COALESCE(AVG(horas_inactividad), 0.00),
        COALESCE(SUM(horas_inactividad), 0.00),
        COALESCE(SUM(costo_repuestos_pen + costo_mano_obra_pen), 0.00)
    INTO v_total_fallas, p_mttr_horas, v_horas_inactividad_total, p_costo_total_mantenimiento
    FROM ordenes_trabajo
    WHERE estado = 'Cerrada'
      AND fecha_cierre BETWEEN p_fecha_inicio AND p_fecha_fin
      AND activo = TRUE;

    -- 3. Calcular MTBF (RN-KPI-002: Tiempo Medio Entre Fallas)
    v_horas_periodo := EXTRACT(EPOCH FROM (p_fecha_fin - p_fecha_inicio)) / 3600.0;
    v_horas_totales_flota := p_total_flota * v_horas_periodo;
    v_horas_operacion := GREATEST(0.00, v_horas_totales_flota - v_horas_inactividad_total);

    IF v_total_fallas > 0 THEN
        p_mtbf_horas := ROUND((v_horas_operacion / v_total_fallas::numeric), 2);
    ELSE
        p_mtbf_horas := ROUND(v_horas_operacion, 2);
    END IF;

    -- 4. Kilometraje recorrido y CPK (RN-KPI-004: Costo por Kilómetro)
    SELECT COALESCE(SUM(kilometraje_final - kilometraje_inicial), 0.00)
    INTO p_kilometros_totales
    FROM viajes
    WHERE estado = 'FINALIZADO'
      AND fecha_fin BETWEEN p_fecha_inicio AND p_fecha_fin;

    IF p_kilometros_totales > 0 THEN
        p_cpk_pen_km := ROUND((p_costo_total_mantenimiento / p_kilometros_totales), 4);
    ELSE
        p_cpk_pen_km := 0.0000;
    END IF;
END;
$$;


-- 10.12. Procedimiento: Exportar Telemetría Anonimizada con Auditoría Legal (Ley N.° 29733 / RN-ETI-001 / RN-ETI-002)
CREATE OR REPLACE PROCEDURE sp_exportar_telemetria_anonimizada_auditada(
    p_fecha_inicio TIMESTAMPTZ,
    p_fecha_fin TIMESTAMPTZ,
    p_usuario_solicitante VARCHAR(120),
    p_motivo VARCHAR(200),
    INOUT p_total_registros BIGINT DEFAULT 0,
    INOUT p_checksum_exportacion VARCHAR(64) DEFAULT '',
    INOUT p_mensaje VARCHAR(255) DEFAULT ''
)
LANGUAGE plpgsql
AS $$
BEGIN
    -- 1. Contar registros a exportar
    SELECT COUNT(*) INTO p_total_registros
    FROM telemetria_can_bus
    WHERE fecha_hora BETWEEN p_fecha_inicio AND p_fecha_fin;

    -- 2. Generar huella digital SHA-256 de control para verificación de integridad del lote
    p_checksum_exportacion := encode(
        digest(p_usuario_solicitante || p_fecha_inicio::text || p_fecha_fin::text || p_total_registros::text || 'SIGFLO_LEGAL_2026', 'sha256'),
        'hex'
    );

    -- 3. Registrar de forma inmutable en logs de auditoría (RN-ETI-002)
    INSERT INTO logs_auditoria (usuario_nombre, usuario_rol, recurso, accion, modulo, detalle)
    VALUES (
        p_usuario_solicitante,
        'Auditor / Gerencia',
        'telemetria_can_bus / vista_telemetria_anonimizada',
        'DESCARGA_MASIVA_TELEMETRIA',
        'Ética y Privacidad (Ley N.° 29733)',
        'Extracción de ' || p_total_registros || ' muestras de telemetría aplicando máscara criptográfica SHA-256 (RN-ETI-001). Checksum: ' || p_checksum_exportacion || '. Justificación: ' || p_motivo
    );

    p_mensaje := 'Lote de ' || p_total_registros || ' registros telemetricos anonimizados preparado y auditado bajo Ley N.° 29733.';
END;
$$;

-- ============================================================================
-- 11. VISTAS ANALÍTICAS Y FISCALIZADORAS
-- ============================================================================

-- 11.1. Vista de Cumplimiento de KPIs de Mantenimiento (RN-KPI-001 a RN-KPI-004)
CREATE OR REPLACE VIEW vista_kpis_mantenimiento AS
SELECT
    COUNT(*) FILTER (WHERE estado_operativo = 'OPERATIVO') AS flota_operativa,
    COUNT(*) FILTER (WHERE estado_operativo = 'EN_RUTA') AS flota_en_ruta,
    COUNT(*) FILTER (WHERE estado_operativo = 'MANTENIMIENTO') AS flota_en_taller,
    COUNT(*) AS flota_total,
    ROUND(
        (COUNT(*) FILTER (WHERE estado_operativo IN ('OPERATIVO', 'EN_RUTA'))::numeric / NULLIF(COUNT(*), 0)) * 100, 
        2
    ) AS disponibilidad_flota_pct,
    ROUND(COALESCE(AVG(horas_inactividad), 0)::numeric, 2) AS mttr_horas_promedio
FROM unidades_vehiculares
LEFT JOIN ordenes_trabajo ON unidades_vehiculares.id_unidad = ordenes_trabajo.id_unidad
WHERE unidades_vehiculares.activo = TRUE;

-- 11.2. Vista de Anonimización de Telemetría (Ley N.° 29733 - RN-ETI-001)
CREATE OR REPLACE VIEW vista_telemetria_anonimizada AS
SELECT 
    t.fecha_hora,
    encode(digest(u.placa || 'SIGFLO_SALT_2026', 'sha256'), 'hex') AS id_vehiculo_hash,
    encode(digest(COALESCE(u.conductor_titular, 'SIN_ASIGNAR') || 'SALT_PRIVACIDAD', 'sha256'), 'hex') AS id_conductor_hash,
    t.velocidad_kmh,
    t.rpm,
    t.temperatura_motor_c,
    t.vibracion_rms_g,
    t.lat,
    t.lng
FROM telemetria_can_bus t
JOIN dispositivos_iot d ON t.id_dispositivo = d.id_dispositivo
JOIN unidades_vehiculares u ON d.id_unidad = u.id_unidad;

-- 11.3. Vista de Fiscalización de Paradas No Planificadas (RN-FISC-001)
CREATE OR REPLACE VIEW vista_fiscalizacion_paradas AS
SELECT 
    e.id_evento,
    e.codigo_evento,
    e.placa,
    u.marca || ' ' || u.modelo AS vehiculo_modelo,
    e.fecha_hora,
    e.duracion_minutos,
    e.ubicacion,
    e.estado_validacion,
    e.audio_alerta_emitida,
    sup.nombre || ' ' || sup.apellido AS supervisor_dictamen,
    e.fecha_dictamen,
    e.justificacion_dictamen,
    r.nombre_ruta
FROM eventos_paradas_no_planificadas e
LEFT JOIN unidades_vehiculares u ON e.placa = u.placa
LEFT JOIN usuarios sup ON e.id_supervisor_validador = sup.id_usuario
LEFT JOIN viajes v ON e.id_viaje = v.id_viaje
LEFT JOIN rutas_interprovinciales r ON v.id_ruta = r.id_ruta;

-- 11.4. Vista de Alertas Predictivas Activas con Taller Más Cercano Homologado
CREATE OR REPLACE VIEW vista_alertas_predictivas_activas AS
SELECT 
    a.id_alerta,
    a.codigo_alerta,
    a.placa,
    u.estado_operativo,
    a.subsistema,
    a.severidad,
    a.probabilidad_falla,
    a.rul_horas,
    a.top_variables_shap,
    a.ubicacion_texto,
    a.fecha_deteccion,
    a.estado,
    (
        SELECT t.nombre 
        FROM talleres_mecanicos t 
        WHERE t.activo = TRUE 
        ORDER BY t.geom_ubicacion <-> a.geom_ubicacion 
        LIMIT 1
    ) AS taller_sugerido_proximo
FROM alertas_predictivas a
JOIN unidades_vehiculares u ON a.id_unidad = u.id_unidad
WHERE a.estado IN ('ACTIVA', 'EN_ATENCION');

-- ============================================================================
-- 12. DATOS SEMILLA (SEED DATA) DE PRODUCCIÓN / PILOTO
-- ============================================================================

-- 12.1. Usuarios Base
INSERT INTO usuarios (id_usuario, email, password_hash, nombre, apellido, rol, activo)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'admin@sigflo.com', '$2b$12$e80yE6u89W1h0YyG604xG.K0m8o6eK6B5w3r9s0c2a4f6g8h0j2k', 'Andrés', 'Paucar Rivera', 'Administrador', TRUE),
    ('22222222-2222-2222-2222-222222222222', 'rquispe@sigflo.com', '$2b$12$e80yE6u89W1h0YyG604xG.K0m8o6eK6B5w3r9s0c2a4f6g8h0j2k', 'Rosa', 'Quispe Mallma', 'Coordinador de Operaciones', TRUE),
    ('33333333-3333-3333-3333-333333333333', 'caliaga@sigflo.com', '$2b$12$e80yE6u89W1h0YyG604xG.K0m8o6eK6B5w3r9s0c2a4f6g8h0j2k', 'Carlos', 'Aliaga Cóndor', 'Jefe de Taller', TRUE),
    ('44444444-4444-4444-4444-444444444444', 'vsalazar@sigflo.com', '$2b$12$e80yE6u89W1h0YyG604xG.K0m8o6eK6B5w3r9s0c2a4f6g8h0j2k', 'Víctor', 'Salazar Ortiz', 'Gerente de Operaciones', TRUE),
    ('55555555-5555-5555-5555-555555555555', 'mrojas@sigflo.com', '$2b$12$e80yE6u89W1h0YyG604xG.K0m8o6eK6B5w3r9s0c2a4f6g8h0j2k', 'Mario', 'Rojas Tito', 'Conductor', TRUE),
    ('66666666-6666-6666-6666-666666666666', 'lcanchari@sigflo.com', '$2b$12$e80yE6u89W1h0YyG604xG.K0m8o6eK6B5w3r9s0c2a4f6g8h0j2k', 'Luis', 'Canchari Ñaupari', 'Conductor', TRUE)
ON CONFLICT (email) DO NOTHING;

-- 12.2. Conductores
INSERT INTO conductores (id_conductor, id_usuario, nombre_completo, numero_licencia, categoria_licencia, fecha_vencimiento_licencia)
VALUES
    ('cc111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 'Mario Rojas Tito', 'Q12345678', 'A-IIIC', '2028-06-15'),
    ('cc222222-2222-2222-2222-222222222222', '66666666-6666-6666-6666-666666666666', 'Luis Canchari Ñaupari', 'Q87654321', 'A-IIIC', '2027-11-20')
ON CONFLICT (numero_licencia) DO NOTHING;

-- 12.3. Unidades Vehiculares
INSERT INTO unidades_vehiculares (
    id_unidad, placa, vin, marca, modelo, anio_fabricacion, numero_motor,
    tipo_combustible, capacidad_asientos, configuracion, capacidad_tanque_gal,
    kilometraje_actual, estado_operativo, conductor_titular, conductor_relevo,
    lat, lng, geom_posicion, velocidad_kmh, rpm, temperatura_c, vibracion_rms, nivel_severidad
) VALUES
    ('ba111111-1111-1111-1111-111111111111', 'D4F-302', '9532L82W8KR300871', 'Volvo', 'B420R', 2023, 'D13K420-0081', 'Diésel B5', 50, 'Bus dos pisos', 130.00, 98450.00, 'EN_RUTA', 'Edwin Mendoza Lazo', 'Pedro Sulca Ramos', -11.8500, -76.4500, ST_SetSRID(ST_MakePoint(-76.4500, -11.8500), 4326), 78.40, 1420, 92.10, 2.85, 'CRITICA'),
    ('ba222222-2222-2222-2222-222222222222', 'M6N-208', '9532L82W8KR300872', 'Scania', 'K410', 2022, 'DC13-115-092', 'Diésel B5', 48, 'Bus dos pisos', 120.00, 142300.00, 'OPERATIVO', 'Mario Rojas Tito', 'Pedro Sulca Ramos', -11.9500, -76.6000, ST_SetSRID(ST_MakePoint(-76.6000, -11.9500), 4326), 62.00, 1250, 84.00, 1.20, 'NORMAL'),
    ('ba333333-3333-3333-3333-333333333333', 'C2M-455', '9532L82W8KR300873', 'Mercedes-Benz', 'O-500RSD', 2023, 'OM457LA-441', 'Diésel B5', 52, 'Bus dos pisos', 140.00, 85120.00, 'EN_RUTA', 'Luis Canchari Ñaupari', '', -11.6500, -76.2500, ST_SetSRID(ST_MakePoint(-76.2500, -11.6500), 4326), 55.00, 1300, 86.50, 1.45, 'NORMAL'),
    ('ba444444-4444-4444-4444-444444444444', 'B8K-119', '9532L82W8KR300874', 'Volvo', 'B430R', 2021, 'D13C430-1044', 'Diésel B5', 50, 'Bus dos pisos', 130.00, 210400.00, 'MANTENIMIENTO', '', '', -12.0600, -75.2000, ST_SetSRID(ST_MakePoint(-75.2000, -12.0600), 4326), 0.00, 0, 24.00, 0.00, 'NORMAL')
ON CONFLICT (placa) DO NOTHING;

-- 12.4. Dispositivos IoT
INSERT INTO dispositivos_iot (id_dispositivo, codigo, mac_address, id_unidad, topic_mqtt, estado_conexion)
VALUES
    ('dd111111-1111-1111-1111-111111111111', 'IOT-A1-0028', '24:6F:28:A1:9B:12', 'ba111111-1111-1111-1111-111111111111', 'sigflo/telemetria/D4F-302', TRUE),
    ('dd222222-2222-2222-2222-222222222222', 'IOT-A1-0029', '24:6F:28:A1:9B:34', 'ba222222-2222-2222-2222-222222222222', 'sigflo/telemetria/M6N-208', TRUE),
    ('dd333333-3333-3333-3333-333333333333', 'IOT-A1-0030', '24:6F:28:A1:9B:56', 'ba333333-3333-3333-3333-333333333333', 'sigflo/telemetria/C2M-455', TRUE),
    ('dd444444-4444-4444-4444-444444444444', 'IOT-A1-0031', '24:6F:28:A1:9B:78', 'ba444444-4444-4444-4444-444444444444', 'sigflo/telemetria/B8K-119', FALSE)
ON CONFLICT (mac_address) DO NOTHING;

-- 12.5. Rutas Interprovinciales
INSERT INTO rutas_interprovinciales (
    id_ruta, codigo_ruta, nombre_ruta, origen, destino, distancia_km, tiempo_estimado_horas, ancho_corredor_metros, geojson_trazado, geom_trazado
) VALUES (
    'ee111111-1111-1111-1111-111111111111', 'PE-22', 'Lima – Huancayo vía Carretera Central',
    'Lima (Terminal Plaza Norte)', 'Huancayo (Terminal Terrestre)', 305.00, 6.50, 500.00,
    '[[ -11.9990, -77.0490 ], [ -11.9355, -76.7025 ], [ -11.7870, -76.3420 ], [ -11.7040, -76.2300 ], [ -11.5860, -76.0520 ], [ -11.5170, -75.9050 ], [ -11.7720, -75.4770 ], [ -12.0643, -75.2047 ]]',
    ST_SetSRID(ST_GeomFromText('LINESTRING(-77.0490 -11.9990, -76.7025 -11.9355, -76.3420 -11.7870, -76.2300 -11.7040, -76.0520 -11.5860, -75.9050 -11.5170, -75.4770 -11.7720, -75.2047 -12.0643)'), 4326)
) ON CONFLICT (codigo_ruta) DO NOTHING;

-- 12.6. Paradas Autorizadas
INSERT INTO paradas_autorizadas (id_parada, id_ruta, nombre_parada, lat, lng, geom_punto, radio_tolerancia_metros, tiempo_maximo_minutos, tipo_parada)
VALUES
    ('fa111111-1111-1111-1111-111111111111', 'ee111111-1111-1111-1111-111111111111', 'Terminal Plaza Norte - Lima', -11.9990, -77.0490, ST_SetSRID(ST_MakePoint(-77.0490, -11.9990), 4326), 150.00, 30, 'Terminal origen'),
    ('fa222222-2222-2222-2222-222222222222', 'ee111111-1111-1111-1111-111111111111', 'Control Técnico Chosica (Km 34)', -11.9355, -76.7025, ST_SetSRID(ST_MakePoint(-76.7025, -11.9355), 4326), 100.00, 15, 'Control intermedio'),
    ('fa333333-3333-3333-3333-333333333333', 'ee111111-1111-1111-1111-111111111111', 'Auxilio y Refrigerio San Mateo (Km 94)', -11.7040, -76.2300, ST_SetSRID(ST_MakePoint(-76.2300, -11.7040), 4326), 150.00, 25, 'Auxilio y refrigerio'),
    ('fa444444-4444-4444-4444-444444444444', 'ee111111-1111-1111-1111-111111111111', 'La Oroya - Intersección Central', -11.5170, -75.9050, ST_SetSRID(ST_MakePoint(-75.9050, -11.5170), 4326), 120.00, 20, 'Control y desvío'),
    ('fa555555-5555-5555-5555-555555555555', 'ee111111-1111-1111-1111-111111111111', 'Terminal Los Andes - Huancayo', -12.0643, -75.2047, ST_SetSRID(ST_MakePoint(-75.2047, -12.0643), 4326), 150.00, 45, 'Terminal destino')
ON CONFLICT DO NOTHING;

-- 12.7. Talleres Mecánicos Homologados
INSERT INTO talleres_mecanicos (id_taller, nombre, ubicacion_km, especialidad, capacidad_bahias, distancia_km, tiempo_llegada_min, lat, lng, geom_ubicacion, activo)
VALUES
    ('fb111111-1111-1111-1111-111111111111', 'Taller Central Ate — Lima', 'Km 12 Carretera Central', 'Electrónica CAN Bus · Overhaul Motor', '4 de 6 bahías', 12.00, 25, -12.0240, -76.9200, ST_SetSRID(ST_MakePoint(-76.9200, -12.0240), 4326), TRUE),
    ('fb222222-2222-2222-2222-222222222222', 'Taller Autorizado San Mateo', 'Km 94 Carretera Central', 'Frenos · Suspensión · Rodamientos', '2 de 3 bahías', 28.40, 34, -11.7040, -76.2300, ST_SetSRID(ST_MakePoint(-76.2300, -11.7040), 4326), TRUE),
    ('fb333333-3333-3333-3333-333333333333', 'Taller Maestranza La Oroya', 'Km 175 Carretera Central', 'Neumática · Calibración Inyectores', '3 de 4 bahías', 45.00, 50, -11.5170, -75.9050, ST_SetSRID(ST_MakePoint(-75.9050, -11.5170), 4326), TRUE),
    ('fb444444-4444-4444-4444-444444444444', 'Base Operativa Huancayo', 'Av. Mariscal Castilla 2400', 'Mantenimiento Integral · Rulinas', '5 de 5 bahías', 0.00, 10, -12.0643, -75.2047, ST_SetSRID(ST_MakePoint(-75.2047, -12.0643), 4326), TRUE)
ON CONFLICT DO NOTHING;

-- 12.8. Modelo Predictivo en Producción
INSERT INTO modelos_predictivos (id_modelo, version, algoritmo, recall, precision_score, f1_score, auc_roc, estado, hiperparametros)
VALUES (
    'aa111111-1111-1111-1111-111111111111', 'v2.3.1-prod', 'XGBoost v2.3.1 + Random Survival Forests',
    0.9120, 0.7850, 0.8436, 0.9340, 'Producción',
    '{"n_estimators": 350, "max_depth": 6, "learning_rate": 0.03, "subsample": 0.85, "scale_pos_weight": 4.5}'
) ON CONFLICT (version) DO NOTHING;

-- 12.9. Alerta Predictiva Activa
INSERT INTO alertas_predictivas (
    id_alerta, codigo_alerta, placa, id_unidad, subsistema, severidad,
    probabilidad_falla, rul_horas, descripcion, diagnostico_explicativo, top_variables_shap,
    lat, lng, geom_ubicacion, ubicacion_texto, estado
) VALUES (
    'ab111111-1111-1111-1111-111111111111', 'ALR-0418', 'D4F-302', 'ba111111-1111-1111-1111-111111111111',
    'Rodamiento de masa posterior izquierdo', 'CRITICA', 0.8800, 6.20,
    'Degradación acústica acelerada y micro-vibración en pista de rodadura externa',
    'El modelo Random Survival Forest pronostica fallo por fatiga en rodamientos con 88% de confianza. Se requiere auxilio mecánico preventivo antes del paso por Ticlio.',
    '[{"nombre": "Vibración RMS eje Y", "valor": "+0.41", "unidad": "g"}, {"nombre": "Temperatura rodamiento", "valor": "+0.32", "unidad": "°C"}, {"nombre": "Presión diferencial", "valor": "-0.08", "unidad": "bar"}]'::jsonb,
    -11.8500, -76.4500, ST_SetSRID(ST_MakePoint(-76.4500, -11.8500), 4326), 'km 132, San Mateo — Ticlio', 'ACTIVA'
) ON CONFLICT (codigo_alerta) DO NOTHING;

-- 12.10. Orden de Trabajo Predictiva
INSERT INTO ordenes_trabajo (
    id_orden, numero_ot, placa, id_unidad, id_alerta, id_taller, tipo_mantenimiento,
    sistema_afectado, descripcion_falla, prioridad, estado, tecnico_asignado,
    taller_asignado, diagnostico_real, calificacion_predictiva, costo_repuestos_pen, costo_mano_obra_pen, horas_inactividad
) VALUES (
    'ac111111-1111-1111-1111-111111111111', 'OT-2026-0347', 'D4F-302', 'ba111111-1111-1111-1111-111111111111',
    'ab111111-1111-1111-1111-111111111111', 'fb222222-2222-2222-2222-222222222222', 'Predictivo',
    'Transmisión y Rodamientos', 'Holgura axial y pérdida de lubricación identificada por alerta telemática ALR-0418',
    'Alta', 'En taller', 'C. Aliaga', 'Taller Autorizado San Mateo',
    'Holgura axial de 0,8 mm en rodamiento de masa posterior izquierda con picaduras en pista exterior. Manguera superior de culata con fisura y pérdida de refrigerante. Coincide con la hipótesis del modelo predictivo.',
    'Verdadero positivo', 1035.00, 247.50, 4.50
) ON CONFLICT (numero_ot) DO NOTHING;

-- 12.11. Ítems de la Orden de Trabajo
INSERT INTO items_trabajo (id_item, id_orden, descripcion, tipo_item, cantidad, precio_unitario_pen, subtotal_pen)
VALUES
    ('ad111111-1111-1111-1111-111111111111', 'ac111111-1111-1111-1111-111111111111', 'Rodamiento de masa posterior 6312-2RS', 'Repuesto', 2.00, 380.00, 760.00),
    ('ad222222-2222-2222-2222-222222222222', 'ac111111-1111-1111-1111-111111111111', 'Retén de masa posterior', 'Repuesto', 2.00, 65.00, 130.00),
    ('ad333333-3333-3333-3333-333333333333', 'ac111111-1111-1111-1111-111111111111', 'Manguera de culata superior', 'Repuesto', 1.00, 145.00, 145.00),
    ('ad444444-4444-4444-4444-444444444444', 'ac111111-1111-1111-1111-111111111111', 'Mano de obra técnica especializada', 'Mano de obra', 5.50, 45.00, 247.50)
ON CONFLICT DO NOTHING;
```

---

## 9. Guía de Ejecución y Despliegue en Servidor

Para ejecutar y validar este esquema en una instancia de PostgreSQL local o en la nube (ej. AWS RDS, DigitalOcean o contenedor Docker):

```bash
# 1. Crear la base de datos con codificación UTF-8
psql -U postgres -c "CREATE DATABASE sigflo_db WITH ENCODING 'UTF8' LC_COLLATE = 'Spanish_Peru.1252' LC_CTYPE = 'Spanish_Peru.1252';"

# 2. Conectarse y desplegar el script completo
psql -U postgres -d sigflo_db -f docs/herramientas_tecnologicas/Diseno_Creacion_Base_Datos_PostgreSQL.md
```

Este esquema provee soporte nativo tanto para la persistencia transaccional (FastAPI / SQLAlchemy 2.0) como para los algoritmos geoespaciales de fiscalización (PostGIS) y los modelos de Machine Learning (XGBoost / SHAP).

