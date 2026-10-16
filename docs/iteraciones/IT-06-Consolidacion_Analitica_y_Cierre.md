# Iteración 6: Consolidación Analítica, KPIs y Cierre [COMPLETADO (API y Frontend)]

**Estado Actual:** La aplicación ha consolidado sus endpoints de analítica (`analitica.py`) que sirven la información para los cuadros de mandos gerenciales (Disponibilidad de Flota, MTBF, Efectividad). También se estructuró el esquema de LogAuditoria con soporte para trazabilidad, cumpliendo con los dashboards de Reportes (KPIs) y la exportación.
## 1. Objetivo Estratégico y Técnico
Coronar el sistema transformando terabytes de datos históricos en inteligencia de negocios accionable. En esta iteración de cierre, se generarán tableros ejecutivos, reportes comparativos de rendimiento de vehículos e intervenciones de mantenimiento, y se sellará la seguridad y privacidad del ecosistema final.

## 2. Alcance y Desglose de Tareas
**Módulos Cubiertos:** M11 (Reportes, KPIs y Exportación).
- **Épica 1: Motor de Reporting y BI:** Cálculo de Tiempo Medio Entre Fallas (MTBF), Tiempo Medio de Reparación (MTTR), Porcentaje de Inactividad y Costos Operativos (RF127-RF135).
- **Épica 2: Exportación y Auditoría:** Descarga de series temporales masivas, enmascaramiento de datos sensibles (Data Masking) y consulta de bitácoras inmutables (RF136-RF140).
- **Tareas Técnicas:** 
  - Implementación de Vistas Materializadas en PostgreSQL para reportes pesados.
  - Generadores de archivos CSV y Excel de alto rendimiento (Streams).
  - Módulos criptográficos de enmascaramiento.

## 3. Requerimientos No Funcionales Clave y Métricas de Éxito
- **Performance Analítico (RNF008):** Generación de KPIs complejos anuales en < 15.0 segundos.
- **Privacidad PII (RNF019):** Todo dato exportado por usuarios sin privilegios `admin:global` debe anonimizar campos sensibles (DNI, Nombres) sustituyéndolos por `***`.
- **Auditoría (RNF017):** Trazabilidad inmutable impidiendo `DELETE` directo en tablas históricas.

## 4. Reglas de Negocio Estrictas
- **RN-REP:** El cálculo de disponibilidad de la flota y MTBF debe seguir estrictamente las fórmulas estandarizadas de gestión de activos físicos para permitir auditorías ISO. El tiempo inactivo por fallas reportado debe cuadrar matemáticamente con los registros del Módulo de Auxilio (M10).

## 5. Entregables y Criterios de Aceptación
- Cumplimiento de **CA-11-Reportes_KPIs_y_Exportacion.md**
- Verificación global de **CA-12-Requerimientos_No_Funcionales.md** en entorno productivo o de simulación pre-producción.

## 6. Fundamentación Científica (Estado del Arte)
Los marcos teóricos de sistemas IoT industriales aseveran que el ciclo de vida de un proyecto concluye cuando los datos alimentan la retroalimentación prescriptiva. Al medir el impacto del Mantenimiento Predictivo mediante KPIs tangibles (reducción del MTTR, incremento del MTBF y ahorro económico por kilometraje), SIGFLO demuestra fácticamente su Rentabilidad y Retorno de Inversión (ROI), validando económicamente la investigación original propuesta en la literatura base (*Cost-Optimised Machine Learning Model Comparison for Predictive Maintenance*).

## 7. Riesgos Técnicos y Mitigación
- **Riesgo:** Colapso de memoria de la aplicación de servidor al intentar exportar archivos Excel de series de tiempo con millones de registros.
- **Mitigación:** Sustitución de generadores en memoria por `Streaming` de datos chunk-by-chunk hacia formato CSV abierto (RNF053), limitando la saturación de RAM a unos pocos Megabytes, sin importar el tamaño del archivo final.
