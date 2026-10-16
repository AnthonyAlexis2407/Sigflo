### RF109: Consultar histórico y registro de versiones de modelos de Machine Learning
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Administrador del Sistema / Científico de Datos / Tesista[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá exponer una consola administrativa de auditoría de MLOps donde se liste de forma cronológica el historial de todas las versiones de modelos predictivos que hayan sido entrenadas, evaluadas o puestas en producción, permitiendo consultar los hiperparámetros utilizados, la fecha de despliegue, el volumen de datos de entrenamiento empleados y las métricas estadísticas obtenidas en su validación[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de administración analítica (`mlops:consultar`).
- **Datos de Entrada:**
  - Parámetros de consulta en URL: `page`, `limit`, `algoritmo` ('XGBOOST', 'RANDOM_FOREST', 'BILSTM', opcional)[cite: 1], `solo_produccion` (booleano).
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo de versiones conteniendo:
    - `id_modelo`: UUIDv4[cite: 1].
    - `version_semantica`: String (ej. 'v1.0.0', 'v1.1.0')[cite: 1].
    - `algoritmo_tipo`: String ('XGBoost Classifier', 'BiLSTM Network')[cite: 1].
    - `fecha_entrenamiento`: Timestamp ISO 8601[cite: 1].
    - `muestras_entrenamiento`: Entero con la cantidad de ventanas de telemetría utilizadas[cite: 1].
    - `metricas_validacion`: Objeto con Accuracy, Recall, Precision, F1-Score, AUC-ROC y Cost-Score[cite: 1].
    - `hiperparametros`: JSON con la configuración óptima seleccionada[cite: 1].
    - `estado`: String ('EN_PRODUCCION', 'ARCHIVADO_SUPERADO', 'DESCARTADO_EN_EVALUACION')[cite: 1].
    - `archivo_artefacto_url`: Ruta interna segura de descarga del binario[cite: 1].
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El Administrador o Tesista hace clic en la sección "Modelos de Machine Learning" en la consola analítica[cite: 1].
  2. El frontend despacha una solicitud HTTP GET a `/api/v1/analitica/modelos`[cite: 1].
  3. El backend consulta la tabla `REGISTRO_MODELO_ML` uniendo con `HISTORICO_METRICAS_MODELO`[cite: 1].
  4. Ordena las filas descendentemente por fecha de creación (`fecha_entrenamiento DESC`)[cite: 1].
  5. Retorna la colección en formato JSON estructurado con código HTTP 200 OK.
  6. La interfaz web renderiza una tabla técnica con distintivos visuales (Verde destacado para el modelo actualmente en producción, Gris para versiones archivadas)[cite: 1].
  7. Al pulsar "Ver Detalles de Hiperparámetros", abre un panel lateral con la configuración exacta de Scikit-Learn / XGBoost y la gráfica de la curva ROC del modelo[cite: 1].
- **Flujos Alternativos:**
  - *7a. Reversión manual a modelo histórico (Rollback Manual):* Si por alguna contingencia no detectada el Administrador requiere restituir un modelo previo archivado, puede pulsar "Restaurar a Producción", lo cual reactiva los artefactos de dicha versión previa previa justificación de auditoría[cite: 1].
- **Excepciones:**
  - *2a. Acceso no autorizado:* Si un usuario con rol distinto a Administrador o Técnico Analista intenta consultar el catálogo de modelos, se rechaza la solicitud con HTTP 403 Forbidden.
- **Postcondiciones:**
  - Transparencia y reproducibilidad científica absoluta sobre la evolución algorítmica del sistema predictivo[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-12: Los registros históricos de versiones de modelos y sus métricas de evaluación son estrictamente inmutables; no podrán ser eliminados ni modificados retrospectivamente para salvaguardar la integridad de la investigación académica[cite: 1].