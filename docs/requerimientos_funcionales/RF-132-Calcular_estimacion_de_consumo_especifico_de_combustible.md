### RF132: Calcular estimación de consumo específico de combustible y emisiones de CO2 evitadas
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Tesista[cite: 1, 3]
- **Actores Secundarios:** Base de Datos de Telemetría (TimescaleDB)[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá estimar el consumo de combustible diésel de la flota a partir de las variables telemétricas de flujo de masa de aire (MAF), régimen de giro del motor (RPM) y velocidad vehicular, computando el consumo específico promedio (Litros cada 100 km) y calculando mediante factores de emisión oficiales del Panel Intergubernamental sobre el Cambio Climático (IPCC) los kilogramos de dióxido de carbono equivalente ($CO_2e$) evitados por la optimización predictiva del motor (Dimensión Y3)[cite: 1, 3].
- **Precondiciones:**
  1. Se dispone de telemetría de motor continua almacenada en TimescaleDB durante el periodo evaluado[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango temporal[cite: 1, 3].
  - `factor_emision_diesel_kg_co2_gal`: Constante ambiental oficial (predeterminado: 10.21 kg $CO_2$ por galón diésel consumido).
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `indicadores_sostenibilidad`: Objeto JSON con:
    - `consumo_promedio_l_100km`: Decimal con el promedio de litros consumidos por cada 100 km[cite: 1, 3].
    - `galones_totales_estimados`: Decimal con el volumen total de diésel quemado.
    - `emisiones_co2_kg`: Sumatoria de emisiones generadas en kilogramos de $CO_2e$[cite: 1, 3].
    - `emisiones_co2_evitadas_kg`: Kilogramos de $CO_2$ no emitidos respecto al consumo de la línea base histórica O1[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario accede a la sección de Sostenibilidad Ambiental y Eficiencia Energética en el menú de reportería[cite: 1, 3].
  2. Selecciona las fechas de análisis y pulsa "Estimar Emisiones y Consumo"[cite: 1, 3].
  3. El frontend emite una solicitud HTTP GET hacia `/api/v1/reportes/kpis/sostenibilidad`[cite: 1, 3].
  4. El backend recupera las series temporales de la flota activa integrando el consumo instantáneo de combustible mediante la tasa de inyección diésel reportada por el bus CAN (o estimada mediante la relación estequiométrica del aire MAF / 14.5)[cite: 1, 3].
  5. Computa la distancia total recorrida a partir de las coordenadas GPS[cite: 1, 3].
  6. Calcula el consumo específico:
     $\text{Consumo (L/100 km)} = \left( \frac{\text{Litros totales consumidos}}{\text{Kilómetros totales recorridos}} \right) \times 100$[cite: 1, 3].
  7. Multiplica el volumen consumido por el factor de emisión para determinar las emisiones netas generadas[cite: 1, 3].
  8. Compara el valor obtenido frente al consumo histórico medio de la línea base O1 (obtenido mediante análisis documental en las bitácoras previas de la empresa), calculando la diferencia neta de diésel economizado y las emisiones de $CO_2$ evitadas[cite: 1, 3].
  9. Responde con HTTP 200 OK y la interfaz web dibuja tarjetas ecológicas con gráficos de reducción de huella de carbono[cite: 1, 3].
- **Flujos Alternativos:**
  - *4a. Calibración con registros de abastecimiento físico de grifo:* Si el Administrador carga las boletas de abastecimiento de combustible de la estación de servicio, el sistema ajusta los factores de calibración telemétricos contra el volumen real despachado en cisterna[cite: 1].
- **Excepciones:**
  - *4b. Ausencia de datos de flujo de combustible en bus CAN:* El sistema aplica un modelo empírico de regresión basado en velocidad, altitud y aceleración media para estimar el consumo aproximado con margen de error documentado[cite: 1].
- **Postcondiciones:**
  - Cuantificación ambiental rigurosa para la contrastación de la Hipótesis Específica 3 de sostenibilidad de la flota de la tesis[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-KPI-05: El factor de emisión de dióxido de carbono por galón diésel debe ser editable en variables del sistema para adaptarse a actualizaciones normativas del Ministerio del Ambiente (MINAM) del Perú[cite: 1].