### RN-ML-001: Función de Costo Financiero Asimétrico (Priorización de Sensibilidad)
- **Categoría:** Lógica de Decisión Analítica / Optimización Económica
- **Descripción:** La optimización de hiperparámetros y la calibración del umbral de decisión operativo de los clasificadores de Machine Learning deberán regirse por la minimización de la función de costo financiero asimétrico (*Cost-Score*), donde el costo de un Falso Negativo ($C_{\text{FN}} = 100$) penaliza diez veces más que un Falso Positivo ($C_{\text{FP}} = 10$), imponiendo un umbral mínimo de Sensibilidad (*Recall*) del 95 % ($\ge 0.95$).
- **Sustento en Tesis:** Matriz de confusión con costo asimétrico (Figura 9), métricas de evaluación (Tabla 10) y antecedentes Lins et al. (2025) y Yang & Iqbal (2025).
- **Implementación Técnica:**
  - Función de Pérdida Personalizada:
    $$\text{Cost-Score} = 100 \cdot \text{FN} + 10 \cdot \text{FP} + 20 \cdot \text{VP} + 0 \cdot \text{VN}$$
  - Runtime: Selección de umbral de probabilidad de corte $p_{\text{corte}}$ mediante búsqueda lineal en curva PR que maximice el Recall por encima de 0.95 minimizando el Cost-Score.

### RN-ML-002: Disparo de Contingencia por Umbrales de Vida Útil Remanente (RUL)
- **Categoría:** Lógica de Inferencia / Clasificación de Riesgo
- **Descripción:** La categorización del nivel de severidad mecánico se regirá por la siguiente compuerta de decisión determinística sobre la probabilidad de falla y el pronóstico de RUL:
  - **CRÍTICO:** $P(\text{Falla}) \ge 0.70$ o $\text{RUL} \le 12.0\text{ horas}$ de operación. Dispara derivación obligatoria inmediata al taller más cercano.
  - **ADVERTENCIA:** $0.40 \le P(\text{Falla}) < 0.70$ o $12.0\text{ horas} < \text{RUL} \le 48.0\text{ horas}$. Programa revisión técnica al arribar al terminal de destino.
  - **NORMAL:** $P(\text{Falla}) < 0.40$ y $\text{RUL} > 48.0\text{ horas}$. Monitoreo rutinario sin intervención.
- **Sustento en Tesis:** Ventana de oportunidad del mantenimiento predictivo (Figura 7) y requerimientos RF-06 y RF-07 (Tabla 14).
- **Implementación Técnica:**
  - Motor de Inferencia: Evaluación en el servicio analítico post-ejecución del modelo, emitiendo la bandera de severidad correspondiente.

### RN-ML-003: Validación Temporal Estricta y Prohibición de Shuffle (No Data Leakage)
- **Categoría:** Metodología Analítica / MLOps
- **Descripción:** Queda prohibida la partición aleatoria convencional (*Random Shuffle*) durante el entrenamiento, validación y prueba de los modelos predictivos sobre series temporales. La partición de datos debe realizarse de forma estrictamente cronológica (*TimeSeriesSplit* con $K=5$ pliegues), entrenando únicamente sobre el pasado y evaluando sobre el futuro inmediato para impedir la fuga de información temporal (*Data Leakage*).
- **Sustento en Tesis:** Flujo de trabajo del modelo predictivo (Figura 8) y consideraciones teóricas de partición temporal (Capítulo II, apartado 2.2.1).
- **Implementación Técnica:**
  - Script de MLOps: Uso mandatorio de `sklearn.model_selection.TimeSeriesSplit(n_splits=5)` fijando `shuffle=False` en todo el pipeline de reentrenamiento.

### RN-ML-004: Aislamiento del Algoritmo SMOTE en la Partición de Entrenamiento
- **Categoría:** Calidad de Datos / Rigor Metodológico
- **Descripción:** La técnica de sobremuestreo sintético balanceado (SMOTE) para compensar el desbalance de fallas mecánicas se aplicará de forma exclusiva sobre la partición de entrenamiento. Queda terminantemente prohibido sintetizar muestras en el conjunto de prueba o validación (*Hold-Out Test Set*), el cual debe conservar intacta la distribución y desbalance real del mundo operativo.
- **Sustento en Tesis:** Flujo metodológico de balanceo de clases (Figura 8) y definición conceptual de SMOTE (Tabla 12).
- **Implementación Técnica:**
  - Pipeline MLOps: La instrucción `smote.fit_resample(X_train, y_train)` se ejecutará exclusivamente dentro de cada pliegue de entrenamiento temporal, evaluando sobre `(X_val, y_val)` original puro.