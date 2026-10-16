### RF133: Comparar métricas de KPIs contra la línea base histórica (medición O1 vs. O2)
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Tesista[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un módulo analítico comparativo experimental que contraste de manera directa los indicadores operativos de la medición inicial o línea base previa a la intervención tecnológica (O1, derivada del análisis documental de bitácoras manuales) frente a los indicadores registrados tras la puesta en marcha del sistema integrado de IoT y Machine Learning (O2), estructurando y rellenando automáticamente la Tabla 19 de la tesis para evaluar las variaciones absolutas y porcentuales alcanzadas[cite: 1, 3].
- **Precondiciones:**
  1. Los valores de la línea base histórica O1 se encuentran cargados en la base de datos (RF133-Setup)[cite: 1, 3].
  2. Ha culminado el periodo piloto de operación del sistema generando las métricas post-intervención O2[cite: 1, 3].
- **Datos de Entrada:**
  - `periodo_o1_id`: Identificador del bloque de línea base pre-experimental[cite: 1].
  - `periodo_o2_id`: Identificador del bloque experimental piloto[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `tabla_comparativa_kpis`: Matriz JSON idéntica a la estructura de la Tabla 19 de la tesis con:
    - Indicadores evaluados: Tiempo de respuesta ante incidencias (h), MTBF (h), Reparación exitosa a la 1ra (%), Downtime (%), MTTR (h), Costo por km (S/./km), Índice de utilización (%), Consumo específico (L/100km), Emisiones evitadas ($CO_2$), Carga administrativa (h-hombre/semana)[cite: 1, 3].
    - Columnas: `Medición O1`, `Medición O2`, `Variación Absoluta` ($O_2 - O_1$), `Variación Relativa (%)` ($\frac{O_2 - O_1}{O_1} \times 100$)[cite: 1, 3].
- **Flujo Principal:**
  1. El Tesista o Administrador accede a la sección "Evaluación Experimental de Resultados (O1 vs. O2)" en la consola[cite: 1, 3].
  2. Presiona el botón "Generar Matriz de Variación Experimental"[cite: 1, 3].
  3. El frontend despacha una solicitud HTTP GET a `/api/v1/reportes/kpis/comparativa-experimental`[cite: 1, 3].
  4. El backend recupera los valores de la línea base O1 de la tabla `LINEA_BASE_HISTORICA`[cite: 1, 3].
  5. Ejecuta las consultas de agregación de O2 calculando los indicadores durante el periodo piloto implementado[cite: 1, 3].
  6. Para cada indicador:
     a) Computa la variación absoluta: $\Delta = O_2 - O_1$[cite: 1].
     b) Computa la variación relativa porcentual: $\Delta \% = \left(\frac{O_2 - O_1}{O_1}\right) \times 100$[cite: 1].
     c) Evalúa el sentido de mejora: en Downtime, MTTR, Costo por km y Carga administrativa la mejora es una reducción; en MTBF y Utilización la mejora es un incremento[cite: 1].
  7. Ensambla la matriz en formato JSON y responde con HTTP 200 OK[cite: 1, 3].
  8. La interfaz web renderiza una réplica digital interactiva de la Tabla 19 del informe de tesis, coloreando en verde las variaciones favorables y permitiendo la exportación directa a formato de texto o documento académico[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Exportación directa a LaTeX / Word:* El usuario presiona "Exportar Tabla a Formato Tesis"; el sistema genera el código de la tabla en formato Markdown o sintaxis de tabla LaTeX para copiar y pegar directamente en el Capítulo IV del informe[cite: 1].
- **Excepciones:**
  - *4a. Falta de datos en línea base:* Si algún indicador histórico carece de registro en O1, la casilla se presenta con guiones (`---`) y se excluye de la variación relativa porcentual informando omisión documental previa[cite: 1].
- **Postcondiciones:**
  - Consolidación formal de la evidencia empírica que sustenta la contrastación de la Hipótesis General y Específicas del proyecto de titulación[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-KPI-06: Los métodos matemáticos de redondeo para variaciones absolutas y porcentuales deben fijarse estrictamente en dos decimales de precisión[cite: 1].