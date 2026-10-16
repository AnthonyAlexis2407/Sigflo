# Plan Maestro de Iteraciones (SIGFLO) - Análisis Detallado

## 1. Visión General y Metodología
El desarrollo del **Sistema Inteligente de Gestión de Flotas (SIGFLO)** se estructura mediante un enfoque de desarrollo ágil e iterativo compuesto por **6 Iteraciones (Sprints) Incrementales**. Esta planificación surge de un profundo análisis transversal que cruza:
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
| **Sprint 1** | Fundación Arquitectónica | M01, M02 (RF001-RF024) | Backend Relacional (PostgreSQL), Seguridad JWT Asimétrica, Catálogos Maestros (CRUD). |
| **Sprint 2** | Ecosistema IoT y Mapeo Espacial | M03, M04 (RF025-RF048) | Aprovisionamiento IoT (Direcciones MAC), Motor Geoespacial (PostGIS, GeoJSON, ST_Buffer), Geofencing. |
| **Sprint 3** | Ingesta Telemétrica Masiva | M05, M06 (RF049-RF068) | Broker MQTT (Eclipse Mosquitto), Stream Processing (Redis Pub/Sub), TSDB (TimescaleDB), WebSockets Reactivos. |
| **Sprint 4** | Control de Contingencias Móviles | M07, M08 (RF069-RF095) | Detección Algorítmica de Desvíos, Edge Storage (SQLite en Android), Interfaz Distraction-Free. |
| **Sprint 5** | IA y Mantenimiento Predictivo | M09, M10 (RF096-RF126) | Inferencia ML (XGBoost/Random Forest), eXplainable AI (Valores SHAP), Estimación RUL, Despacho por Proximidad. |
| **Sprint 6** | Inteligencia de Negocios y Auditoría | M11 (RF127-RF140) | Analítica Prescriptiva (MTBF, MTTR), Data Masking (Privacidad), Vistas Materializadas para Reportes. |

Consulte los documentos individuales (`IT-01` a `IT-06`) para el desglose a nivel de tareas, métricas de éxito, reglas de negocio exactas y justificación académica de cada iteración.
