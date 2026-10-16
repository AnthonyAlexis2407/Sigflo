### RF128: Calcular y graficar porcentaje de tiempo de inactividad no planificado (Downtime %)
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Gerente de Operaciones / Tesista[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional (Cálculo de Agregaciones)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá consolidar las horas de inmovilización registradas en las órdenes de trabajo y calcular de forma automática el indicador clave de desempeño (KPI) de porcentaje de Tiempo de Inactividad No Planificado (*Downtime %*) para la flota total o por unidad vehicular en rangos mensuales seleccionables, aplicando estrictamente la formulación matemática definida en la matriz de operacionalización de la tesis y graficando la curva de evolución temporal antes y después de la intervención tecnológica[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con rol `ROLE_ADMIN` o `ROLE_OPERACIONES` y permiso `reportes:kpis`[cite: 1, 3].
  2. Existen registros históricos de órdenes de trabajo cerradas (RF126) y horas programadas de servicio en el periodo evaluado[cite: 1, 3].
- **Datos de Entrada:**
  - Parámetros de consulta:
    - `fecha_inicio`: Fecha de inicio del periodo de análisis (YYYY-MM-DD)[cite: 1, 3].
    - `fecha_fin`: Fecha de término del periodo de análisis (YYYY-MM-DD)[cite: 1, 3].
    - `id_unidad`: UUIDv4 opcional para filtrar por un ómnibus específico (o 'TODOS_LOS_BUSES')[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `kpi_downtime`: Objeto JSON conteniendo:
    - `horas_totales_fuera_servicio`: Sumatoria de horas de inmovilización por fallas imprevistas ($\sum \text{Horas}_{\text{inactivas}}$)[cite: 1, 3].
    - `horas_totales_programadas`: Sumatoria de horas nominales de servicio programadas de la flota ($\sum \text{Horas}_{\text{programadas}}$)[cite: 1, 3].
    - `porcentaje_downtime`: Número decimal resultante expresado en porcentaje (%)[cite: 1, 3].
    - `serie_temporal_mensual`: Arreglo de objetos `[{"mes": "2026-05", "downtime_pct": 8.4}, {"mes": "2026-06", "downtime_pct": 5.2}, ...]`[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario accede a la sección "Tablero de Indicadores y KPIs de Gestión" en el menú de reportería[cite: 1, 3].
  2. Selecciona el rango temporal de análisis (ej. Mediciones correspondientes a la fase piloto) y presiona "Calcular KPIs"[cite: 1, 3].
  3. El frontend emite una solicitud HTTP GET hacia `/api/v1/reportes/kpis/downtime?inicio={fecha_inicio}&fin={fecha_fin}`[cite: 1, 3].
  4. El backend valida los parámetros de fecha y ejecuta la consulta SQL agregada sobre las órdenes de trabajo por mantenimiento no programado:
     `SELECT COALESCE(SUM(horas_fuera_servicio), 0.0) AS horas_inactivas`
     `FROM ORDEN_TRABAJO`
     `WHERE fecha_apertura >= :fecha_inicio AND fecha_apertura <= :fecha_fin`
     `AND tipo_mantenimiento IN ('CORRECTIVO_EMERGENCIA', 'PREDICTIVO_CONDICION')`
     `AND estado = 'CERRADA'`[cite: 1, 3].
  5. Consulta simultáneamente en la tabla `VIAJE_OPERATIVO` la sumatoria de horas de itinerarios comerciales programados en el mismo lapso[cite: 1, 3].
  6. Aplica la fórmula oficial estipulada en la Tabla 11 de la tesis:
     $\text{Downtime } (\%) = \left( \frac{\sum \text{Horas fuera de servicio por falla}}{\sum \text{Horas totales programadas}} \right) \times 100$[cite: 1, 3].
  7. Agrupa los cálculos por mes calendario para construir la serie histórica[cite: 1, 3].
  8. Responde con código HTTP 200 OK y la carga útil JSON estructurada[cite: 1, 3].
  9. La interfaz web renderiza una tarjeta destacada con el porcentaje global y un gráfico interactivo de líneas (Chart.js / Apache ECharts) mostrando la reducción de la inactividad a lo largo del tiempo[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Comparativa de dos periodos (Línea Base O1 vs. Post-Intervención O2):* El usuario activa el modo comparativo; el sistema ejecuta el cálculo para ambos intervalos simultáneamente y presenta un gráfico de barras comparativas evidenciando la variación porcentual lograda (RF133)[cite: 1, 3].
- **Excepciones:**
  - *6a. Cero horas programadas en el periodo:* Si no se registraron viajes en el rango seleccionado, el sistema asigna `downtime = 0.0 %` para evitar la indeterminación de división entre cero y emite la nota explicativa correspondiente[cite: 1, 3].
- **Postcondiciones:**
  - Cuantificación científica del impacto del sistema sobre la disponibilidad operativa de los activos vehiculares de la empresa[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-KPI-01: El cálculo de Downtime debe excluir de forma mandatoria las horas de mantenimiento preventivo rutinario programado en base (como cambios de aceite regulares o lavado de chasis), circunscribiéndose estrictamente a las paradas no planificadas y fallas mecánicas conforme a la operacionalización de la variable dependiente Y2 de la tesis[cite: 1, 3].