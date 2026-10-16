### RF129: Calcular y graficar Tiempo Medio Entre Fallas (MTBF)
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Jefe de Mantenimiento / Tesista[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá computar y representar gráficamente el indicador de confiabilidad Tiempo Medio Entre Fallas (*Mean Time Between Failures* - MTBF) para la flota o por unidad vehicular, calculando la razón matemática entre las horas operativas de marcha acumuladas por los vehículos y la cantidad total de eventos de falla mecánica registrados en el intervalo seleccionado, verificando la hipótesis de elevación de la confiabilidad operativa (Y1)[cite: 1, 3].
- **Precondiciones:**
  1. Se dispone de registros de horas de marcha por telemetría/odómetro y órdenes de trabajo cerradas por falla en el periodo[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango temporal de evaluación[cite: 1, 3].
  - `id_unidad`: UUIDv4 opcional para filtrar por bus individual[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `kpi_mtbf`: Objeto JSON con:
    - `horas_operacion_acumuladas`: Total de horas de motor en servicio en el periodo[cite: 1, 3].
    - `numero_total_fallas`: Conteo de intervenciones mecánicas por avería[cite: 1, 3].
    - `mtbf_horas`: Decimal resultante expresado en horas de funcionamiento continuo[cite: 1, 3].
    - `tendencia_mensual`: Serie de tiempo para graficado de curvas de confiabilidad[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario accede a la sección de Confiabilidad y Confort Técnico en el panel de reportería[cite: 1, 3].
  2. Define el rango de fechas a auditar y presiona "Calcular Confiabilidad MTBF"[cite: 1, 3].
  3. El frontend despacha una solicitud HTTP GET a `/api/v1/reportes/kpis/mtbf`[cite: 1, 3].
  4. El backend calcula la sumatoria de horas de motor en marcha activa a partir de las tramas telemétricas persistidas en TimescaleDB (`LECTURA_TELEMETRIA`) donde `rpm > 500`[cite: 1, 3].
  5. Consulta en `ORDEN_TRABAJO` el conteo de incidentes de falla confirmados (`COUNT(id_orden)`) en dicho rango[cite: 1, 3].
  6. Aplica la fórmula estipulada en la Tabla 11 de la tesis:
     $\text{MTBF (horas)} = \frac{\text{Horas de operación acumuladas}}{\text{Número total de fallas registradas}}$[cite: 1, 3].
  7. Si el número de fallas es mayor a cero, resuelve la división; de lo contrario, asigna el total de horas de operación indicando ausencia de fallas en el periodo[cite: 1, 3].
  8. Responde con código HTTP 200 OK adjuntando la descomposición mensual[cite: 1, 3].
  9. La interfaz web renderiza la tarjeta del MTBF y dibuja la curva de ascenso de confiabilidad (a mayor MTBF, mayor es la confiabilidad técnica de la flota)[cite: 1, 3].
- **Flujos Alternativos:**
  - *7a. MTBF por subsistema:* El usuario puede desglosar el MTBF por componente (ej. MTBF específico del sistema de refrigeración vs. MTBF del sistema de frenos) para identificar qué parte mecánica falla con mayor frecuencia[cite: 1, 3].
- **Excepciones:**
  - *7b. Cero horas de marcha:* Si las unidades no operaron, el sistema retorna valor cero informando falta de actividad operativa.
- **Postcondiciones:**
  - Medición cuantitativa directa de la variable de confiabilidad de la flota para la contrastación de la Hipótesis Específica 1 de la tesis[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-KPI-02: Las horas de operación deben calcularse a partir de las marcas de tiempo telemétricas reales en que el motor estuvo efectivamente encendido y no a partir de estimaciones teóricas de calendario[cite: 1, 3].