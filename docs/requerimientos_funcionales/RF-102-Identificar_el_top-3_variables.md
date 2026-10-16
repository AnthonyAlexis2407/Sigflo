### RF102: Identificar el top-3 de variables físicas con mayor impacto en el riesgo
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Motor de Explicabilidad (XAI)[cite: 1, 3]
- **Actores Secundarios:** Servicio de Telemetría y Alertas[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** A partir del vector de valores SHAP calculados en RF101, el sistema deberá ordenar de forma descendente los atributos según su magnitud de impacto absoluto ($\vert{}\phi_i\vert{}$) y seleccionar las tres (3) variables físicas predominantes que mayor influencia positiva tuvieron en el incremento del riesgo de falla, identificando los subsistemas automotrices afectados para su priorización inmediata en taller[cite: 1, 3].
- **Precondiciones:**
  1. Se ha calculado el vector completo de contribuciones de Shapley para la predicción (RF101)[cite: 1, 3].
- **Datos de Entrada:**
  - Arreglo de pares `(variable_nombre, shap_value, valor_fisico)` resultante de RF101[cite: 1, 3].
- **Datos de Salida:**
  - Arreglo `top_3_factores`: Tres estructuras conteniendo nombre de la variable, valor medido, unidad de ingeniería, porcentaje de impacto relativo y subsistema asociado (ej. Motor, Refrigeración, Transmisión)[cite: 1, 3].
- **Flujo Principal:**
  1. El servicio de interpretabilidad recupera el listado de coeficientes SHAP de la predicción[cite: 1, 3].
  2. Filtra exclusivamente aquellas variables cuya contribución haya sido positiva ($\phi_i > 0$, es decir, aquellas que empujaron la predicción hacia la clase 'Falla').
  3. Ordena las variables restantes de forma descendente en función de su valor absoluto ($|\phi_i|$ DESC)[cite: 1, 3].
  4. Extrae los primeros tres elementos de la lista ordenada (Top-1, Top-2, Top-3)[cite: 1, 3].
  5. Calcula el porcentaje de peso relativo de cada una sobre el total de impacto anómalo:
     $\% \text{Impacto}_i = \left( \frac{\phi_i}{\sum_{j=1}^3 \phi_j} \right) \times 100$.
  6. Mapea cada variable con su subsistema físico automotriz:
     - `vib_rms_z`, `vib_kurt_z` $\rightarrow$ "Conjunto de Rodamientos / Cardán / Transmisión"[cite: 1, 3]
     - `temp_motor`, `dT_dt` $\rightarrow$ "Sistema de Refrigeración / Culata"[cite: 1, 3]
     - `presion_aceite`, `ratio_oil_rpm` $\rightarrow$ "Circuito de Lubricación / Bomba de Aceite"[cite: 1, 3]
  7. Retorna la estructura compacta al generador de texto de diagnóstico (RF103) y al despachador de solicitudes de taller (RF110)[cite: 1, 3].
- **Flujos Alternativos:**
  - *4a. Menos de 3 variables anómalas:* Si la alerta fue disparada por una sola variable crítica extrema (ej. solo caída de presión de aceite mientras las demás están normales), el sistema retorna únicamente las variables con $\phi_i > 0.05$, adaptando la salida a 1 o 2 factores predominantes.
- **Excepciones:**
  - *2a. Ninguna variable con impacto positivo:* Si por error de cómputo todos los valores son negativos o cero, se registra una advertencia en log y se toman las tres variables que más se hayan desviado de su media histórica.
- **Postcondiciones:**
  - Identificación sintética y precisa de los focos mecánicos de degradación para evitar que el mecánico pierda tiempo inspeccionando zonas no afectadas del bus[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-XAI-02: La suma porcentual de impacto relativo de las variables seleccionadas debe normalizarse al 100 % para facilitar su asimilación visual en gráficos de barras de los operadores[cite: 1].