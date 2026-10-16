### RF107: Evaluar métricas de desempeño del modelo reentrenado
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Pipeline de Evaluación de MLOps[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá someter a cada modelo candidato reentrenado en RF106 a una batería formal de evaluación estadística y económica sobre el conjunto de prueba reservado cronológicamente (datos reales no sintéticos), calculando la matriz de confusión y computando las métricas de clasificación: Sensibilidad (*Recall*), Precisión, F1-Score, Área bajo la Curva ROC (AUC-ROC) y la función de costo financiero asimétrico (*Cost-Score*) documentada en la tesis[cite: 1, 3].
- **Precondiciones:**
  1. Los modelos candidatos han finalizado su entrenamiento en RF106[cite: 1, 3].
  2. Se dispone del conjunto de prueba independiente ($X_{\text{test}}, y_{\text{test}}$) con etiquetas reales de taller[cite: 1].
- **Datos de Entrada:**
  - Objeto del modelo candidato.
  - Conjunto de prueba $X_{\text{test}}$ (características) e $y_{\text{test}}$ (etiquetas binarias de falla real: 0 o 1)[cite: 1].
  - Matriz de ponderación de costos operativos:
    - Costo de Falso Negativo ($C_{\text{FN}}$): 100 unidades (Costo severo de bus varado en carretera, rescate, grúa y trasbordo de pasajeros)[cite: 1].
    - Costo de Falso Positivo ($C_{\text{FP}}$): 10 unidades (Costo menor de inspección preventiva en taller sin sustitución)[cite: 1].
    - Costo de Verdadero Positivo ($C_{\text{VP}}$): 20 unidades (Reparación programada anticipada)[cite: 1].
    - Costo de Verdadero Negativo ($C_{\text{VN}}$): 0 unidades[cite: 1].
- **Datos de Salida:**
  - `reporte_evaluacion`: Objeto JSON con:
    - Matriz de confusión: Verdaderos Positivos (VP), Falsos Positivos (FP), Falsos Negativos (FN), Verdaderos Negativos (VN)[cite: 1].
    - $\text{Recall} = \frac{\text{VP}}{\text{VP} + \text{FN}}$ (Sensibilidad de detección)[cite: 1].
    - $\text{Precision} = \frac{\text{VP}}{\text{VP} + \text{FP}}$[cite: 1].
    - $\text{F1-Score} = 2 \times \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}$[cite: 1].
    - $\text{AUC-ROC}$: Área bajo la curva de características operativas[cite: 1].
    - $\text{Cost-Score} = (C_{\text{FN}} \cdot \text{FN}) + (C_{\text{FP}} \cdot \text{FP}) + (C_{\text{VP}} \cdot \text{VP})$[cite: 1].
- **Flujo Principal:**
  1. El evaluador toma el modelo candidato y ejecuta inferencias continuas sobre el conjunto $X_{\text{test}}$[cite: 1].
  2. Compara las clases predichas frente a las etiquetas reales $y_{\text{test}}$[cite: 1].
  3. Ensambla los cuatro cuadrantes de la matriz de confusión[cite: 1].
  4. Calcula los indicadores estadísticos tradicionales (Recall, Precision, F1-Score, AUC-ROC)[cite: 1].
  5. Computa la métrica económica agregada de costo financiero (*Cost-Score*) ponderando los errores de clasificación según la función asimétrica[cite: 1].
  6. Compara los resultados frente al modelo actualmente desplegado en producción:
     - Modelo Activo: Recall actual, F1 actual, Cost-Score actual[cite: 1].
     - Modelo Candidato: Recall nuevo, F1 nuevo, Cost-Score nuevo[cite: 1].
  7. Persiste la tabla de métricas comparativas en la entidad `HISTORICO_METRICAS_MODELO`[cite: 1].
  8. Remite el dictamen al módulo de despliegue en producción (RF108)[cite: 1, 3].
- **Flujos Alternativos:**
  - *4a. Ajuste de umbral de decisión por curva Precision-Recall:* Si el modelo candidato presenta alta precisión pero Recall por debajo del 95 %, el evaluador ejecuta un barrido del umbral de decisión operativo (disminuyendo el umbral de corte de probabilidad de 0.50 a 0.35) para forzar la maximización de la sensibilidad antes del descarte[cite: 1].
- **Excepciones:**
  - *2a. Conjunto de prueba sin fallas registradas:* Si el periodo de prueba no tuvo ninguna falla mecánica real ($y_{\text{test}}$ solo contiene ceros), el cálculo de Recall se vuelve indefinido; el sistema emite una excepción de evaluación y amplía la ventana retrospectiva de prueba temporal.
- **Postcondiciones:**
  - Evaluación rigurosa, cuantitativa y auditable que garantiza que ningún modelo nuevo con peor desempeño financiero o técnico ingrese al entorno operativo[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-10 (Criterio de dominancia asimétrica): Un modelo candidato solo será apto para promoción a producción si alcanza un Recall en conjunto de prueba igual o superior al 95 % ($\ge 0.95$) y reduce el Cost-Score total frente al modelo vigente[cite: 1].