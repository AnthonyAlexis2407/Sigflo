# Plan Maestro de Iteraciones (SIGFLO) - Análisis Detallado

## 1. Visión General y Metodología
El desarrollo del **Sistema Inteligente de Gestión de Flotas (SIGFLO)** se estructura con el **ciclo de vida de desarrollo impulsado por IA (AI-DLC)** —fases de Concepción, Construcción y Operación— y su construcción se agrupa en **6 iteraciones incrementales** que contienen las ocho unidades de trabajo (U1 a U8) de la tesis; cada unidad se ejecuta en *bolts* de uno a tres días, con validación humana de todo artefacto generado por IA (ver [metodología](../metodologia_desarrollo_ia/README.md)). Esta planificación surge de un profundo análisis transversal que cruza:
- **140 Requerimientos Funcionales (RFs)** segmentados lógicamente en 11 módulos.
- **60 Requerimientos No Funcionales (RNFs)** basados en la norma ISO/IEC 25010 (Eficiencia, Seguridad, Compatibilidad).
- **12 Matrices de Criterios de Aceptación (CA)**, que dictan el "Dado, Cuando, Entonces" para QA y pruebas de extremo a extremo.
- **Reglas de Negocio Estrictas**, que evitan fallas lógicas (ej. unicidad de MACs, cálculos espaciales de geocercas, restricciones de inferencia ML).
- **15 Artículos de Estado del Arte (Papers 2023-2026)**, que sustentan científicamente la adopción de algoritmos de Machine Learning para mantenimiento predictivo (ej. XGBoost, RUL), redes vehiculares (VANETs, MQTT), y ruteo inteligente mediante IA.

## 2. Estrategia de Entrega de Valor
El ciclo de vida del desarrollo está diseñado para mitigar riesgos técnicos de manera temprana (Risk-Driven Development):
1. Se cimentan primero las bases relacionales y la seguridad (Iteración 1).
2. Se resuelve el desafío geoespacial y de aprovisionamiento de hardware IoT (Iteración 2).
3. Se aborda el mayor riesgo técnico: la ingesta masiva de datos en tiempo real mediante MQTT y TimescaleDB (Iteración 3).
4. Se cierra el ciclo humano integrando la interfaz móvil para los conductores (Iteración 4).
5. Se aplica la capa de Inteligencia Artificial y Machine Learning sobre el histórico de datos (Iteración 5).
6. Se consolida el análisis gerencial y el reporte automatizado (Iteración 6).

## 3. Resumen Detallado de Iteraciones

| Iteración | Fase del Ciclo de Vida | Módulos (RFs) | Foco Arquitectónico y Científico |
|:---:|:---|:---|:---|
| **Iteración 1** | Fundación Arquitectónica | M01, M02 (RF001-RF024) | Backend Relacional (PostgreSQL), Seguridad JWT Asimétrica, Catálogos Maestros (CRUD). |
| **Iteración 2** | Ecosistema IoT y Mapeo Espacial | M03, M04 (RF025-RF048) | Aprovisionamiento IoT (Direcciones MAC), Motor Geoespacial (PostGIS, GeoJSON, ST_Buffer), Geofencing. |
| **Iteración 3** | Ingesta Telemétrica Masiva | M05, M06 (RF049-RF068) | Broker MQTT (Eclipse Mosquitto), Stream Processing (Redis Pub/Sub), TSDB (TimescaleDB), WebSockets Reactivos. |
| **Iteración 4** | Control de Contingencias Móviles | M07, M08 (RF069-RF095) | Detección Algorítmica de Desvíos, Edge Storage (SQLite en Android), Interfaz Distraction-Free. |
| **Iteración 5** | IA y Mantenimiento Predictivo | M09, M10 (RF096-RF126) | Inferencia ML (XGBoost/Random Forest), eXplainable AI (Valores SHAP), Estimación RUL, Despacho por Proximidad. |
| **Iteración 6** | Inteligencia de Negocios y Auditoría | M11 (RF127-RF140) | Analítica Prescriptiva (MTBF, MTTR), Data Masking (Privacidad), Vistas Materializadas para Reportes. |

Consulte los documentos individuales (`IT-01` a `IT-06`) para el desglose a nivel de tareas, métricas de éxito, reglas de negocio exactas y justificación académica de cada iteración.

## 4. Correspondencia con el ciclo AI-DLC de la tesis

| Iteración | Unidades de trabajo (tesis) | Fase AI-DLC |
|:---:|:---|:---|
| IT-01 | U1 · Seguridad, control de acceso y gestión de flota | Construcción |
| IT-02 | U2 · Fuentes de datos de la empresa · U3 · Rutas y geocercas | Construcción |
| IT-03 | U2 · Procesamiento por viaje · U3 · Monitoreo cartográfico | Construcción |
| IT-04 | U4 · Aplicación móvil del conductor · U5 · Fiscalización de paradas y desvíos | Construcción |
| IT-05 | U6 · Analítica predictiva y Machine Learning · U7 · Auxilio mecánico y órdenes de trabajo | Construcción |
| IT-06 | U8 · Reportes, KPIs y exportación | Construcción y Operación |

La fase de **Concepción** (semanas 1 a 5) produjo los 140 RF, los 60 RNF, los criterios de aceptación y las unidades de trabajo; la fase de **Operación** (semanas 26 a 32) comprende el despliegue, la operación piloto con 200 viajes y la observabilidad.

> **Alcance en la tesis.** Los elementos de hardware IoT propio, MQTT y telemetría CAN Bus de las iteraciones 2 y 3 se conservan como módulo opcional para una etapa futura de instrumentación. En la versión evaluada, la fuente de datos son los registros operativos que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo).
