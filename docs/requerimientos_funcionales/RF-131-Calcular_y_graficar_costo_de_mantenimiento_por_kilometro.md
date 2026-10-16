### RF131: Calcular y graficar costo de mantenimiento por kilómetro recorrido
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Responsable de Finanzas / Tesista[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá consolidar los costos económicos totales liquidados en las órdenes de trabajo (repuestos, mano de obra y traslados de emergencia) y dividirlos entre la sumatoria de kilómetros reales recorridos por la flota en el intervalo temporal seleccionado, computando el indicador financiero estandarizado de Costo de Mantenimiento por Kilómetro (S/./km) para contrastar el ahorro económico alcanzado frente a la línea base histórica tradicional (Dimensión Y2)[cite: 1, 3].
- **Precondiciones:**
  1. Existen órdenes de trabajo cerradas con liquidación de costos registrada en RF124[cite: 1, 3].
  2. Existen registros telemétricos y de odómetro que sustenten la distancia total acumulada recorrida por los ómnibus en el mismo periodo[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango de fechas de evaluación[cite: 1, 3].
  - `id_unidad`: UUIDv4 opcional para filtrar por vehículo individual[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `kpi_costo_km`: Objeto JSON conteniendo:
    - `costo_total_mantenimiento_pen`: Sumatoria en Soles de todos los costos directos de mantenimiento[cite: 1, 3].
    - `kilometros_totales_recorridos`: Sumatoria de kilómetros transitados por la flota[cite: 1, 3].
    - `costo_por_km_pen`: Decimal con cuatro cifras de precisión (ej. S/. 0.4285 por km)[cite: 1, 3].
    - `serie_mensual_costos`: Desglose mes a mes con costos, distancias e índice resultante[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario accede al módulo financiero de mantenimiento y selecciona el rango temporal a auditar[cite: 1, 3].
  2. Presiona el botón "Calcular Costo por Kilómetro"[cite: 1, 3].
  3. El frontend despacha una solicitud HTTP GET a `/api/v1/reportes/kpis/costo-kilometro`[cite: 1, 3].
  4. El backend consulta en PostgreSQL la sumatoria de costos de las órdenes de trabajo cerradas en dicho rango:
     `SELECT COALESCE(SUM(costo_total), 0.0) AS gasto_mantenimiento_pen`
     `FROM ORDEN_TRABAJO`
     `WHERE fecha_apertura >= :fecha_inicio AND fecha_apertura <= :fecha_fin`
     `AND estado = 'CERRADA'`[cite: 1, 3].
  5. Consulta simultáneamente en la tabla `HISTORICO_ODOMETRO` la diferencia neta de kilometraje acumulada por los vehículos evaluados entre el inicio y fin del periodo[cite: 1, 3].
  6. Aplica la fórmula formal documentada en la Tabla 11 de la tesis:
     $\text{Costo por km (S/./km)} = \frac{\sum \text{Costos totales de mantenimiento (S/.)}}{\text{Kilómetros recorridos acumulados}}$[cite: 1, 3].
  7. Agrupa los cálculos de forma mensual para evidenciar la tendencia económica[cite: 1, 3].
  8. Responde con código HTTP 200 OK y la carga útil JSON calculada[cite: 1, 3].
  9. La interfaz web renderiza la tarjeta del costo por kilómetro y dibuja un gráfico de barras comparativas evidenciando la reducción del costo unitario a lo largo de los meses de intervención telemétrica[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Conversión monetaria a Dólares (USD):* Si la gerencia requiere visualizar el indicador en USD/km o USD/milla para contrastar con literatura internacional, el sistema aplica la tasa de cambio oficial de SUNAT almacenada en base de datos para la conversión instantánea[cite: 1].
- **Excepciones:**
  - *6a. Cero kilómetros recorridos:* Si la flota permaneció paralizada, el sistema retorna costo cero informando falta de recorrido para el cálculo unitario[cite: 1, 3].
- **Postcondiciones:**
  - Obtención del indicador económico central para contrastar la Hipótesis Específica 2 de la investigación[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-KPI-04: El cálculo del costo por kilómetro debe incluir de forma mandatoria tanto el gasto en repuestos como el valor de la mano de obra mecánica y los costos de auxilio vial[cite: 1, 3].