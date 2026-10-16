### RF105: Ejecutar balanceo sintético de clases mediante algoritmo SMOTE para entrenamiento
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Pipeline de Preparación de Datos (MLOps / Offline Batch)[cite: 1, 3]
- **Actores Secundarios:** Biblioteca Imbalanced-Learn (Python / Scikit-Learn)[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Durante la fase de preparación del conjunto de datos histórico para el entrenamiento y reentrenamiento de modelos, el sistema deberá aplicar la técnica de sobremuestreo sintético de minorías (Synthetic Minority Over-sampling Technique - SMOTE) exclusivamente sobre la partición de entrenamiento para mitigar el severo desbalance de clases propio del transporte interprovincial (donde las horas de marcha normal superan en más del 98 % a los registros de falla), sintetizando nuevas muestras artificiales de la clase minoritaria a lo largo de los segmentos que unen a los k-vecinos más cercanos sin duplicar observaciones[cite: 1, 3].
- **Precondiciones:**
  1. Se ha extraído el conjunto histórico de características etiquetadas desde TimescaleDB y las órdenes de trabajo confirmadas (RF127)[cite: 1, 3].
  2. Se ha realizado previamente la partición temporal estricta de los datos en conjunto de entrenamiento ($80\ \%$) y conjunto de prueba ($20\ \%$) (RF106)[cite: 1, 3].
- **Datos de Entrada:**
  - Matriz de entrenamiento cruda: $X_{\text{train}} \in \mathbb{R}^{N \times K}$ y vector de etiquetas $y_{\text{train}} \in \{0, 1\}^N$, donde la proporción de clase 1 (fallas) es inferior al 5 % del total[cite: 1].
  - Parámetros del algoritmo: $k\_vecinos = 5$, `sampling_strategy = 0.50` (elevar la clase minoritaria hasta el 50 % de la clase mayoritaria).
- **Datos de Salida:**
  - Matriz balanceada de entrenamiento: $X_{\text{train\_resampled}}$ e $y_{\text{train\_resampled}}$ con distribución de clases equilibrada apta para optimizadores de gradiente[cite: 1].
  - Reporte de balanceo: Conteo de muestras antes vs. después por cada clase[cite: 1].
- **Flujo Principal:**
  1. El pipeline de MLOps recibe el conjunto de datos de entrenamiento histórico particionado[cite: 1].
  2. Cuantifica el desbalance inicial (ej. 100,000 muestras normales clase 0 vs. 1,200 muestras de falla clase 1; ratio 83:1)[cite: 1].
  3. Instancia el algoritmo `SMOTE(k_neighbors=5, random_state=42)`[cite: 1].
  4. Para cada observación minoritaria $\vec{x}_i \in \text{Clase 1}$:
     a) Localiza sus $k=5$ vecinos más cercanos de su misma clase utilizando distancia euclidiana en el espacio normalizado[cite: 1].
     b) Selecciona aleatoriamente uno de los vecinos $\vec{x}_{zi}$.
     c) Genera un número aleatorio uniforme $\lambda \in [0, 1]$.
     d) Sintetiza una nueva muestra artificial en el segmento hiperdimensional:
        $\vec{x}_{\text{nuevo}} = \vec{x}_i + \lambda (\vec{x}_{zi} - \vec{x}_i)$[cite: 1].
  5. Agrega las nuevas muestras sintéticas generadas exclusivamente a la clase minoritaria del conjunto de entrenamiento[cite: 1].
  6. Verifica que el conjunto de prueba reservado ($X_{\text{test}}, y_{\text{test}}$) no haya sido tocado por SMOTE para mantener la validez empírica de evaluación sobre datos reales[cite: 1].
  7. Entrega el conjunto rebalanceado al optimizador de entrenamiento de modelos (RF106)[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Variante Borderline-SMOTE:* Si los modos de falla presentan solapamiento en la frontera de decisión con estados de alta exigencia del motor (subida de pendientes pronunciadas), el sistema utiliza Borderline-SMOTE para sintetizar muestras únicamente cerca del límite de decisión del clasificador.
- **Excepciones:**
  - *2a. Muestra de fallas extremadamente reducida ($N < 5$):* Si la clase minoritaria contiene menos de 5 observaciones reales en total, el algoritmo aborta la sintetización indicando: "Muestra de fallas reales insuficiente para ejecutar vecinos cercanos ($k=5$); acumule más intervenciones etiquetadas en taller"[cite: 1].
- **Postcondiciones:**
  - Eliminación del sesgo del clasificador hacia la clase mayoritaria, forzando al modelo a aprender los patrones sutiles de la degradación vehicular[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-08: Queda estrictamente vedado aplicar SMOTE sobre el conjunto de prueba o validación; la evaluación de métricas finales debe realizarse indefectiblemente sobre la distribución original real sin datos sintéticos para no falsear los resultados científicos de la tesis[cite: 1].