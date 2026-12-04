### RF097: Normalizar vector de características telemétricas de entrada

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Pipeline de Inferencia de Machine Learning (Backend)[cite: 1, 3]
- **Actores Secundarios:** Almacén de Modelos y Artefactos Serializados (.joblib / .onnx / .pkl)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá transformar los atributos numéricos continuos del vector de características extraído en RF096 aplicando de manera estricta los parámetros de escala, medias ($\mu_i$) y desviaciones estándar ($\sigma_i$) (o mínimos y máximos precalculados durante el ciclo de entrenamiento histórico mediante `StandardScaler` o `RobustScaler`), centrando y normalizando las variables a un rango uniforme de escala matemática para evitar que magnitudes con escalas dispares (ej. RPM de 0 a 3000 vs. vibraciones de 0 a 10) distorsionen el cálculo de distancias y funciones de pérdida de los modelos predictivos[cite: 1, 3].
- **Precondiciones:**
  1. Se ha generado el vector de características físicas $F \in \mathbb{R}^{K}$ (RF096)[cite: 1, 3].
  2. El artefacto serializado del escalador del modelo en producción (`scaler_model_vX.joblib`) se encuentra cargado en la memoria del runtime analítico[cite: 1, 3].
- **Datos de Entrada:**
  - Vector unidimensional de características en escala física real: $F = [f_1, f_2, \dots, f_K]$[cite: 1, 3].
- **Datos de Salida:**
  - Vector de características estandarizado y adimensional: $Z = [z_1, z_2, \dots, z_K]$ donde típicamente $z_i \sim \mathcal{N}(0, 1)$[cite: 1, 3].
- **Flujo Principal:**
  1. El módulo de inferencia recupera el vector de atributos crudos $F$[cite: 1, 3].
  2. Carga en memoria el vector precalculado de medias poblacionales $\mu = [\mu_1, \dots, \mu_K]$ y desviaciones $\sigma = [\sigma_1, \dots, \sigma_K]$ fijadas durante el entrenamiento formal de la tesis[cite: 1, 3].
  3. Ejecuta la transformación de tipificación estandarizada para cada componente escalar:
     $z_i = \frac{f_i - \mu_i}{\sigma_i}$[cite: 1, 3].
  4. Comprueba que el vector transformado no contenga valores infinitos (`inf`), valores indefinidos (`NaN`) ni números complejos.
  5. Empaqueta el vector normalizado $Z$ en un tensor NumPy o formato de entrada para el runtime de ejecución (ONNX Runtime / Scikit-Learn)[cite: 1, 3].
  6. Transfiere el vector normalizado directamente al algoritmo clasificador de inferencia (RF098)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Escalado robusto ante valores atípicos (RobustScaler):* Si el subsistema mecánico bajo análisis presenta alta presencia de transitorios bruscos (ej. aceleraciones por baches en carretera), el sistema utiliza la mediana y el rango intercuartílico (IQR) para el escalado:
    $z_i = \frac{f_i - \text{mediana}_i}{\text{IQR}_i}$.
- **Excepciones:**
  - *3a. Varianza cero ($\sigma_i == 0$):* Si un atributo presenta desviación estándar cero en el artefacto de escalado (variable estática sin dispersión), el sistema fija $z_i = 0.0$ para evitar la división entre cero.
  - *4a. Desajuste dimensional:* Si el vector $F$ entrante tiene una cantidad de atributos distinta a la esperada por el modelo serializado (ej. $K = 18$ cuando el modelo espera 20), el backend aborta la inferencia, emite un error de discrepancia dimensional en log y no despacha la predicción.
- **Postcondiciones:**
  - Vector matemático perfectamente acondicionado para evaluación por algoritmos de Machine Learning y Deep Learning[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-03: Queda terminantemente prohibido reajustar (*fit*) el escalador con datos procedentes de tramas en tiempo real individuales de producción; el escalador debe operar exclusivamente en modo de solo transformación (*transform*) con los parámetros fijos congelados durante el entrenamiento.