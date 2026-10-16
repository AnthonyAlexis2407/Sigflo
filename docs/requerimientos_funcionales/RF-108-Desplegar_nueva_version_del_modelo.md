### RF108: Desplegar nueva versión del modelo en producción si supera al modelo activo
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Pipeline de MLOps / Administrador del Sistema[cite: 1, 3]
- **Actores Secundarios:** Registro de Modelos (Model Registry / MLflow), Runtime de Inferencia en Producción[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá implementar una compuerta lógica de despliegue continuo (*Continuous Delivery*) que compare las métricas del modelo candidato evaluado en RF107 frente al modelo activo; si el candidato supera al modelo vigente en Recall y reduce el Cost-Score global sin degradar la precisión por debajo del 70 %, deberá serializar sus artefactos, versionarlo formalmente en el registro y sustituirlo en el servicio de inferencia en caliente (*Hot-Reload*) sin detener la ingesta telemétrica[cite: 1, 3].
- **Precondiciones:**
  1. El reporte de métricas comparativas ha sido generado y auditado en RF107[cite: 1, 3].
  2. El runtime de inferencia en producción se encuentra operativo.
- **Datos de Entrada:**
  - Artefactos serializados del modelo candidato (`.joblib` / `.onnx` y escalador asociado)[cite: 1].
  - Métricas comparativas: `recall_nuevo`, `cost_score_nuevo`, `f1_nuevo` vs. `recall_activo`, `cost_score_activo`[cite: 1].
  - Modo de aprobación: 'AUTOMATICO_POR_METRICAS' o 'MANUAL_CON_FIRMA_ADMIN'.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - Artefacto de producción actualizado, versión semántica incrementada (ej. de `v1.2.0` a `v1.3.0`) y evento de despliegue registrado en auditoría[cite: 1].
- **Flujo Principal:**
  1. El pipeline de despliegue evalúa la compuerta de aprobación según la regla RN-ML-10:
     ¿`recall_nuevo >= 0.95` Y `cost_score_nuevo < cost_score_activo` Y `precision_nuevo >= 0.70`?[cite: 1]
  2. Si se satisfacen todas las condiciones:
     a) Asigna una nueva versión semántica al modelo (ej. `v2.1.0-prod`)[cite: 1].
     b) Copia los archivos serializados al directorio de producción compartido o bucket de artefactos oficiales[cite: 1].
     c) Actualiza en la tabla `REGISTRO_MODELO_ML` el registro del nuevo modelo fijando `estado = 'EN_PRODUCCION'` y fecha de despliegue[cite: 1].
     d) Marca el modelo anterior como `ARCHIVADO_SUPERADO`[cite: 1].
     e) Emite una señal de recarga suave (*Hot-Reload SIGHUP* o comando RPC) hacia los contenedores del runtime de inferencia[cite: 1].
  3. Los hilos del runtime de inferencia cargan el nuevo grafo de cómputo en memoria secundaria, ejecutan una inferencia de prueba de validación (*Smoke Test*) y conmutan el puntero atómico de memoria hacia el nuevo modelo sin rechazar ni encolar con demora ninguna trama MQTT entrante[cite: 1].
  4. Se emite una notificación al Administrador y al Jefe de Taller: "Nuevo modelo predictivo vX desplegado con éxito en producción. Recall: [X] %, Cost-Score reducido en [Y] %"[cite: 1].
  5. Asienta el evento de despliegue en la bitácora inmutable de auditoría de software[cite: 1].
- **Flujos Alternativos:**
  - *2a. El modelo candidato no supera al vigente:* El sistema aborta el despliegue de forma automática, descarta los artefactos temporales, mantiene el modelo activo en producción y emite un informe técnico de descarte detallando en qué métricas falló el candidato[cite: 1].
- **Excepciones:**
  - *3a. Falla en el Hot-Reload:* Si el nuevo archivo presenta incompatibilidad binaria al cargarse en memoria, el runtime atrapa la excepción, mantiene intacto el modelo anterior en ejecución y revierte la base de datos al estado previo (*Rollback automático*).
- **Postcondiciones:**
  - Mejora continua y adaptativa del sistema predictivo, asegurando que las alertas en carretera se gobiernen siempre por el modelo con mejor desempeño económico y técnico demostrado[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-11: El proceso de despliegue de modelos nunca deberá requerir la detención del broker MQTT ni del servicio de ingesta telemétrica; el relevo de modelos debe ejecutarse de forma estrictamente ininterrumpida[cite: 1].