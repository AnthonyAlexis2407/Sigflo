# Iteración 5: Mantenimiento Predictivo Inteligente (XAI) y Auxilio [COMPLETADO (API y Frontend)]

**Estado Actual:** La estructura base de Modelos, Endpoints REST y Dashboards Web interactivos para *Alertas Predictivas*, *Órdenes de Trabajo* y *Auxilio Mecánico* han sido implementados exitosamente en la Aplicación Web. Los módulos predictivos (ML) simulados están preparados en los modelos `analitica.py` y `operaciones.py`.
## 1. Objetivo Estratégico y Técnico
Implementar la capa analítica de alto valor: el Mantenimiento Predictivo. Utilizando Machine Learning, el sistema procesará ventanas estadísticas de vibración y temperaturas para estimar fallos antes de que ocurran, despachar auxilio mecánico automático a la ruta y proporcionar interpretabilidad causal a los técnicos.

## 2. Alcance y Desglose de Tareas
**Módulos Cubiertos:** M09 (Analítica Predictiva y ML), M10 (Auxilio Mecánico y OT).
- **Épica 1: Motor Predictivo:** Normalización de vectores de telemetría (X, Y, Z vibración), inferencia de modelos ML, cálculo de Vida Útil Remanente (RUL) y extracción de Valores SHAP (RF096-RF109).
- **Épica 2: Gestión de Fallas y Auxilio:** Algoritmo de cercanía a talleres mecánicos (Cálculo de Distancia Haversine/Enrutamiento), notificaciones, y creación de Órdenes de Trabajo (RF110-RF126).
- **Tareas Técnicas:** 
  - Despliegue de modelo ML exportado en formato estándar (ONNX Runtime o Pickle).
  - Cálculo intensivo matricial (Numpy/Pandas).
  - Algoritmos geoespaciales de ruteo y asignación (`ST_DistanceSphere`).

## 3. Requerimientos No Funcionales Clave y Métricas de Éxito
- **Eficiencia de Inferencia (RNF003):** El pipeline predictivo (incluyendo extracción SHAP) debe completarse en < 150 ms por unidad.
- **Explicabilidad (RNF036):** Mandatorio implementar eXplainable AI (XAI) para revelar el Top-3 de variables responsables del diagnóstico.
- **Tolerancia a Fallos ML (RNF023):** Si el servidor de ML colapsa, la telemetría debe seguir persistiendo y mostrando alarmas absolutas (por umbral), sin detener el sistema.

## 4. Reglas de Negocio Estrictas
- **RN-PRED:** Prohibido procesar vectores no estandarizados (requiere *MinMax Scaler* preentrenado). Las predicciones no pueden sobrescribirse y deben ser evaluadas por el mecánico en la Orden de Trabajo.
- **RN-AUX:** Una unidad con Orden de Trabajo (OT) abierta conmuta automáticamente a estado 'EN_TALLER' impidiendo su despacho comercial (RF048).

## 5. Entregables y Criterios de Aceptación
- Cumplimiento de **CA-09-Analitica_Predictiva_y_Machine_Learning.md**
- Cumplimiento de **CA-10-Auxilio_Mecanico_y_Ordenes_de_Trabajo.md**

## 6. Fundamentación Científica (Estado del Arte)
Múltiples papers evaluados (ej. *Machine learning-based vehicle fault prediction algorithm* y *A Machine Learning Implementation to Predictive Maintenance*) comprueban la eficacia de algoritmos como Random Forest y Redes LSTM para predecir RUL en sistemas electromecánicos. El mayor obstáculo en la industria es la "Caja Negra" de la IA; SIGFLO resuelve esto integrando técnicas *XAI* (Shapley Additive exPlanations) directamente en la interfaz, traduciendo coeficientes matemáticos en diagnósticos legibles ("Alta vibración en Eje Z combinada con picos térmicos") para empoderar al jefe de mantenimiento.

## 7. Riesgos Técnicos y Mitigación
- **Riesgo:** Alto consumo de CPU que degrade el procesamiento de telemetría regular por culpa del cálculo intensivo de matrices SHAP.
- **Mitigación:** Aislamiento del módulo predictivo en microservicios independientes o procesos *Worker* separados físicamente del hilo de Ingesta (Arquitectura Event-Driven).
