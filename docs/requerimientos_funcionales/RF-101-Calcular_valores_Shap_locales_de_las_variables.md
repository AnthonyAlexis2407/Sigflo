### RF101: Calcular valores SHAP locales de las variables que causaron la predicción
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Motor de Explicabilidad (XAI / TreeSHAP / KernelSHAP)[cite: 1, 3]
- **Actores Secundarios:** Runtime de Inferencia ML, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Para cada predicción telemétrica categorizada en nivel 'ADVERTENCIA' o 'CRITICO' (RF100), el sistema deberá ejecutar de forma inmediata un algoritmo de explicabilidad local basado en la teoría de juegos cooperativos (Shapley Additive exPlanations - SHAP), cuantificando la contribución marginal exacta ($\phi_i$) y el sentido de impacto (positivo o negativo) de cada variable física de entrada en la elevación de la probabilidad de falla respecto al valor base poblacional[cite: 1, 3].
- **Precondiciones:**
  1. El modelo de Machine Learning ha emitido una predicción de severidad 'ADVERTENCIA' o 'CRITICO' (RF100)[cite: 1, 3].
  2. El explicador serializado (`TreeExplainer` para XGBoost/Random Forest o `DeepExplainer` para LSTM) se encuentra instanciado en memoria[cite: 1, 3].
- **Datos de Entrada:**
  - `id_prediccion`: UUIDv4 de la predicción generada[cite: 1, 3].
  - `vector_caracteristicas`: Vector normalizado $Z \in \mathbb{R}^K$ que originó la alerta (RF097)[cite: 1, 3].
  - `valor_base_esperado`: Número flotante $E[f(x)]$ representativo del sesgo base o predicción media del modelo sobre el conjunto de entrenamiento.
- **Datos de Salida:**
  - `valores_shap_json`: Estructura JSON serializada conteniendo:
    - `valor_base`: Float con la predicción promedio poblacional.
    - `contribuciones`: Arreglo de pares clave-valor `[{"variable": "vib_rms_z", "valor_real": 18.4, "shap_value": +0.342}, {"variable": "temp_motor", "valor_real": 104.2, "shap_value": +0.215}, ...]`.
    - `tiempo_computo_ms`: Entero con los milisegundos consumidos en el cálculo explicativo.
- **Flujo Principal:**
  1. El servicio analítico intercepta la clasificación de riesgo elevado para la unidad[cite: 1, 3].
  2. Invoca el método de estimación local del explicador: `explainer.shap_values(Z)`[cite: 1, 3].
  3. El algoritmo evalúa la estructura de partición de los árboles de decisión en tiempo lineal optimizado (TreeSHAP) y extrae las atribuciones de Shapley $\phi_i$ para cada una de las características de entrada[cite: 1, 3].
  4. Comprueba la propiedad de aditividad local de eficiencia de Shapley:
     $\sum_{i=1}^K \phi_i = f(x) - E[f(x)]$
     donde $f(x)$ es la salida predicha del modelo.
  5. Desnormaliza los valores de entrada para conservar las magnitudes físicas reales de los sensores (°C, PSI, m/s², RPM) junto a su peso SHAP[cite: 1, 3].
  6. Serializa los valores calculados en un documento JSON y los asigna a la entidad `PREDICCION_FALLA`[cite: 1, 3].
  7. Envía el vector de explicabilidad al extractor de variables predominantes (RF102) y al generador de diagnóstico en lenguaje natural (RF103)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Sustituto LIME para redes recurrentes:* Si el modelo en producción es una red profunda BiLSTM y el cálculo de SHAP excede 400 ms, el sistema conmuta a un aproximador lineal local (LIME) para mantener la latencia por debajo de los límites admisibles[cite: 1].
- **Excepciones:**
  - *3a. Error de divergencia matemática o valores infinitos:* Si el algoritmo genera un valor indefinido (`NaN`), el sistema registra la excepción técnica y genera una explicación basada en umbrales determinísticos estáticos como mecanismo de contingencia[cite: 1].
- **Postcondiciones:**
  - La predicción del modelo de Machine Learning deja de ser una "caja negra" inescrutable y adquiere sustento causal y físico auditable para el personal técnico[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-XAI-01: Ninguna alerta mecánica predictiva en estado crítico podrá registrarse en el sistema sin su correspondiente vector de atribución causal SHAP[cite: 1].