### RF130: Calcular y graficar Tiempo Medio de Reparación (MTTR)
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Jefe de Mantenimiento / Tesista[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá computar y representar gráficamente el indicador de mantenibilidad Tiempo Medio de Reparación (*Mean Time To Repair* - MTTR), calculando el cociente matemático entre la sumatoria de horas efectivas de intervención mecánica consumidas en taller y la cantidad total de órdenes de trabajo ejecutadas en el periodo, fiscalizando la eficiencia técnica del personal de taller y la reducción de tiempos muertos por anticipación predictiva[cite: 1, 3].
- **Precondiciones:**
  1. Existen órdenes de trabajo en estado 'CERRADA' con horas de servicio calculadas (RF125, RF126) en el rango temporal solicitado[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango de fechas de análisis[cite: 1, 3].
  - `id_taller`: UUIDv4 opcional para evaluar el desempeño de un centro mecánico en particular (o 'TODOS_LOS_TALLERES')[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `kpi_mttr`: Objeto JSON con:
    - `horas_totales_reparacion`: Sumatoria de horas de fosa consumidas ($\sum \text{Horas}_{\text{reparacion}}$)[cite: 1, 3].
    - `numero_intervenciones`: Conteo total de órdenes de trabajo cerradas[cite: 1, 3].
    - `mttr_horas`: Decimal con la media de horas por reparación[cite: 1, 3].
    - `evolucion_mensual`: Arreglo histórico para graficado de curvas de tendencia[cite: 1, 3].
- **Flujo Principal:**
  1. El Jefe de Mantenimiento accede al submódulo de Rendimiento de Taller en el menú de KPIs[cite: 1, 3].
  2. Selecciona el periodo de análisis y pulsa "Calcular Mantenibilidad MTTR"[cite: 1, 3].
  3. El frontend despacha una solicitud HTTP GET a `/api/v1/reportes/kpis/mttr`[cite: 1, 3].
  4. El backend consulta en PostgreSQL la suma de horas y el conteo de intervenciones en la tabla `ORDEN_TRABAJO`:
     `SELECT COALESCE(SUM(horas_fuera_servicio), 0.0) AS horas_reparacion, COUNT(id_orden) AS total_ots`
     `FROM ORDEN_TRABAJO`
     `WHERE fecha_apertura >= :fecha_inicio AND fecha_apertura <= :fecha_fin`
     `AND estado = 'CERRADA'`[cite: 1, 3].
  5. Aplica la fórmula formal estipulada en la Tabla 11 de la tesis:
     $\text{MTTR (horas)} = \frac{\sum \text{Horas reales de reparación}}{\text{Número total de intervenciones ejecutadas}}$[cite: 1, 3].
  6. Agrupa los datos por mes y calcula la media mensual[cite: 1, 3].
  7. Responde al cliente con código HTTP 200 OK[cite: 1, 3].
  8. La interfaz web renderiza la tarjeta del MTTR y traza la gráfica de evolución temporal, demostrando la disminución del tiempo de intervención gracias a la provisión anticipada de repuestos y diagnóstico guiado por IA explicable[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Comparativa MTTR Predictivo vs. MTTR Correctivo:* El sistema desglosa en barras paralelas el tiempo medio invertido en órdenes predictivas (alertadas por el sistema) frente al tiempo medio demandado por reparaciones correctivas de auxilio en carretera, evidenciando el ahorro de horas de taller[cite: 1, 3].
- **Excepciones:**
  - *5a. Cero intervenciones en el periodo:* Si no se ejecutaron órdenes de trabajo en el rango de fechas, el sistema fija `mttr_horas = 0.0` e indica ausencia de intervenciones mecánicas[cite: 1, 3].
- **Postcondiciones:**
  - Auditoría de la eficiencia del taller y verificación del impacto de la explicabilidad sobre la rapidez de resolución de fallas mecánicas[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-KPI-03: El cálculo de MTTR debe realizarse estrictamente sobre las horas transcurridas desde el ingreso formal del bus a la bahía de trabajo hasta su liberación técnica verificada en fosa[cite: 1, 3].