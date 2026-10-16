### RF098: Ejecutar modelo predictivo para estimar probabilidad de falla
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Runtime de Inferencia de Machine Learning (Backend / Algoritmo Optimizado)[cite: 1, 3]
- **Actores Secundarios:** Framework de Inferencia (XGBoost / LightGBM / ONNX Runtime / PyTorch)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá ejecutar el modelo predictivo de aprendizaje supervisado previamente entrenado y optimizado bajo función de costo asimétrica (*Cost-Score*), alimentándolo con el vector de características normalizadas (RF097) para inferir y estimar en tiempo real la probabilidad cuantitativa $P(\text{Falla}) \in [0.00, 1.00]$ de que la unidad vehicular presente una degradación mecánica severa inminente en sus subsistemas supervisados (motor, circuito de lubricación, refrigeración o rodamientos de transmisión)[cite: 1, 3].
- **Precondiciones:**
  1. El vector de características estandarizado $Z$ se encuentra construido (RF097)[cite: 1, 3].
  2. El modelo serializado seleccionado para producción (`modelo_pdm_flota_vX.onnx` o `.joblib`) se encuentra cargado en la memoria RAM del servidor de inferencia[cite: 1, 3].
- **Datos de Entrada:**
  - Vector normalizado $Z \in \mathbb{R}^{K}$ (RF097)[cite: 1, 3].
  - Identificador de la unidad vehicular y marca de tiempo asociada[cite: 1, 3].
- **Datos de Salida:**
  - `probabilidad_falla`: Número decimal de coma flotante en el rango cerrado $[0.0000, 1.0000]$[cite: 1, 3].
  - `clase_predicha`: Entero binario ($0$: Operación Normal, $1$: Condición Anómala / Fallo Potencial)[cite: 1, 3].
  - `tiempo_inferencia_ms`: Decimal con los milisegundos consumidos por la rutina de cómputo del modelo.
- **Flujo Principal:**
  1. El runtime analítico invoca el método de inferencia probabilística del modelo (ej. `model.predict_proba(Z)` en XGBoost o sesión de inferencia en ONNX Runtime)[cite: 1, 3].
  2. El modelo procesa internamente la combinación no lineal de los árboles de gradiente (*Gradient Boosting Decision Trees*) o las capas recurrentes BiLSTM evaluando los pesos entrenados[cite: 1, 3].
  3. Computa y retorna la distribución de probabilidad a posteriori de las clases:
     - $P(\text{Clase 0: Conforme}) = 1.0 - P(\text{Falla})$
     - $P(\text{Clase 1: Falla}) = p$ (donde $p \in [0.0, 1.0]$)[cite: 1, 3].
  4. Extrae el valor de $P(\text{Clase 1})$ como la probabilidad formal de avería inminente[cite: 1, 3].
  5. Asocia el valor computado junto con la unidad vehicular y el timestamp correspondiente[cite: 1, 3].
  6. Remite el resultado probabilístico al estimador de Vida Útil Remanente (RF099) y al clasificador de severidad de riesgo (RF100)[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Modelo multiclase por subsistema:* Si el modelo en producción está entrenado para diagnóstico multietiqueta/multiclase, retorna una probabilidad específica para cada subsistema automotriz: $P(\text{Falla\_Refrigeración})$, $P(\text{Falla\_Rodamiento})$, $P(\text{Falla\_Lubricación})$[cite: 1, 3].
- **Excepciones:**
  - *1b. Fallo de convergencia o corrupción de memoria en runtime:* Si el motor de inferencia arroja una excepción de memoria o violación de segmento, el proceso padre captura el error, conmuta a un modelo lineal simplificado de respaldo de contingencia (RF098-Fallback) y registra un log de alerta crítica para ingeniería de software.
- **Postcondiciones:**
  - Generación de un diagnóstico cuantitativo y objetivo del estado de salud física del vehículo que elimina la subjetividad humana en carretera[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-04: El tiempo de cómputo de la inferencia del modelo predictivo por unidad vehicular no deberá superar en ningún caso los 150 milisegundos sobre infraestructura estándar de CPU (sin requerimiento obligatorio de aceleradores GPU para inferencia)[cite: 1, 3].