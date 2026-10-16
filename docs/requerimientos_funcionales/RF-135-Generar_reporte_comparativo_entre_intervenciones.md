### RF135: Generar reporte comparativo entre intervenciones predictivas vs. correctivas
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Jefe de Mantenimiento / Gerente de Operaciones[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá generar un reporte ejecutivo y gráfico que contraste de manera directa la cantidad, horas de inmovilización y costos financieros incurridos en intervenciones mecánicas planificadas predictivas (alertadas anticipadamente por el modelo de Machine Learning y ejecutadas en taller propio) versus las reparaciones correctivas imprevistas de emergencia ocurridas en carretera, evidenciando el desplazamiento hacia el régimen proactivo (Figura 6 de la tesis)[cite: 1, 3].
- **Precondiciones:**
  1. Existen órdenes de trabajo cerradas registradas como predictivas y correctivas en el periodo[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango temporal[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `comparativa_mantenimiento`: Objeto JSON conteniendo:
    - Bloque Predictivo: Total OTs, Horas fuera de servicio acumuladas, Costo total repuestos y mano de obra, Costo promedio por intervención[cite: 1, 3].
    - Bloque Correctivo: Total OTs de emergencia, Horas fuera de servicio acumuladas, Costo total repuestos y traslados de grúa, Costo promedio por emergencia[cite: 1, 3].
    - `ratio_predictivo_correctivo`: Razón porcentual entre intervenciones anticipadas vs. fallas en carretera[cite: 1, 3].
    - Gráfico comparativo de barras apiladas y de distribución de costos[cite: 1, 3].
- **Flujo Principal:**
  1. El Jefe de Mantenimiento selecciona la vista "Comparativo Predictivo vs. Correctivo" en el menú de reportería[cite: 1, 3].
  2. Define el rango temporal y presiona "Generar Informe Comparativo"[cite: 1, 3].
  3. El frontend ejecuta una solicitud HTTP GET hacia `/api/v1/reportes/comparativa-estrategias-mantenimiento`[cite: 1, 3].
  4. El backend ejecuta la agregación en la tabla `ORDEN_TRABAJO` agrupando por la columna `tipo_mantenimiento` ('PREDICTIVO_CONDICION' vs. 'CORRECTIVO_EMERGENCIA')[cite: 1, 3].
  5. Computa los totales de órdenes, horas de inactividad técnica y sumatoria monetaria de cada grupo[cite: 1, 3].
  6. Calcula el costo promedio de una intervención correctiva frente al de una intervención predictiva planificada[cite: 1, 3].
  7. Estructura el JSON de respuesta y lo remite al cliente[cite: 1, 3].
  8. La interfaz web renderiza un gráfico de doble barra vertical (idéntico al esquema conceptual de la Figura 6 de la tesis) demostrando cómo la anticipación algorítmica reduce los costos indirectos de inactividad[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Análisis de modos de falla evitados:* El usuario pulsa "Desglosar Modos de Falla", abriendo una vista secundaria que muestra qué subsistemas mecánicos fueron salvados de rotura catastrófica en carretera gracias a la alerta temprana de telemetría[cite: 1, 3].
- **Excepciones:**
  - *4a. Base de datos sin registros correctivos:* El sistema presenta el informe destacando que el 100 % de las intervenciones se gestionaron bajo régimen predictivo planificado en el periodo evaluado[cite: 1, 3].
- **Postcondiciones:**
  - Justificación práctica y cuantitativa de la viabilidad económica y el Retorno de Inversión (ROI) del sistema de mantenimiento predictivo[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-KPI-07: El reporte debe clasificar estrictamente como 'PREDICTIVO' únicamente aquellas órdenes de trabajo que hayan sido originadas por una alerta del modelo de Machine Learning y calificadas en taller como 'Verdadero Positivo'[cite: 1, 3].