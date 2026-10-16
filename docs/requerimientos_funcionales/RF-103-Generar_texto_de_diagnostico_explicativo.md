### RF103: Generar texto de diagnóstico explicativo a partir de los valores SHAP
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Motor de Explicabilidad (XAI / Generador de Lenguaje Natural Técnico)[cite: 1, 3]
- **Actores Secundarios:** Plantillas Semánticas de Diagnóstico Automotriz[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá traducir e interpretar los coeficientes matemáticos y variables seleccionadas en el Top-3 de SHAP (RF102) transformándolos de forma determinística en una explicación diagnóstica estructurada en lenguaje natural técnico en castellano, comprensible directamente para los mecánicos de taller y el Coordinador de Operaciones, detallando el subsistema comprometido, las anomalías físicas registradas y la severidad proyectada[cite: 1, 3].
- **Precondiciones:**
  1. Se ha identificado el Top-3 de variables predominantes de la alerta (RF102)[cite: 1, 3].
  2. Se cuenta con el valor de RUL estimado (RF099) y la severidad categorizada (RF100)[cite: 1, 3].
- **Datos de Entrada:**
  - `top_3_factores`: Arreglo de variables con sus valores reales y porcentajes de impacto[cite: 1, 3].
  - `probabilidad_falla`: Decimal (ej. 0.88)[cite: 1, 3].
  - `rul_estimado_horas`: Decimal (ej. 6.2 horas)[cite: 1, 3].
- **Datos de Salida:**
  - `diagnostico_explicado_texto`: Cadena de texto formateada con la justificación física de la alerta (String)[cite: 1, 3].
  - `accion_mecanica_sugerida`: Cadena de texto con la recomendación de revisión preliminar en fosa.
- **Flujo Principal:**
  1. El servicio procesa las variables del Top-3 e identifica el subsistema mecánico principal con mayor porcentaje de peso acumulado[cite: 1, 3].
  2. Selecciona la plantilla semántica correspondiente al patrón físico detectado[cite: 1]:
     - Si predomina vibración: plantilla "Degradación Dinámica / Rodamientos"[cite: 1].
     - Si predomina temperatura: plantilla "Estrés Térmico / Refrigeración"[cite: 1].
     - Si predomina presión: plantilla "Anomalía de Circuito de Lubricación"[cite: 1].
  3. Ensambla el texto insertando los valores numéricos reales con sus unidades de ingeniería[cite: 1]:
     *Ejemplo estructurado:*
     "ALERTA CRÍTICA: Detección de riesgo de falla mecánica inminente (Probabilidad: 88 %, RUL proyectado: 6.2 horas).
     Factores causales predominantes:
     1. Vibración vertical en chasis elevada: 18.4 m/s² (62 % de impacto en la alerta).
     2. Ascenso anómalo de temperatura de motor: 104.2 °C a tasa de +2.1 °C/min (26 % de impacto).
     3. Descenso de presión de lubricación: 28.5 PSI en régimen de 1800 RPM (12 % de impacto)."[cite: 1, 3]
  4. Agrega la recomendación técnica estándar para taller:
     "Acción sugerida: Inspeccionar holgura de rodamientos de masa posterior, revisar nivel y fugas de refrigerante en mangueras de culata."[cite: 1]
  5. Asocia el texto generado a la entidad `PREDICCION_FALLA`[cite: 1, 3].
  6. Remite el texto al panel del operador (RF062) y a la Orden de Trabajo preventiva automática (RF119)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Formato ultra-resumido para notificación push de cabina móvil:* El sistema genera una variante sintética de una sola línea (máximo 100 caracteres) para su despliegue en la app del conductor: "Precaución: Temperatura elevada (104°C) y vibración alta detectada. Reduzca marcha"[cite: 1, 3].
- **Excepciones:**
  - *1a. Fallo de plantilla:* Si no se reconoce el subsistema, se genera un formato tabular genérico enumerando las variables y sus valores crudos.
- **Postcondiciones:**
  - Democratización del entendimiento del modelo predictivo; los operadores y mecánicos toman decisiones con base en criterios físicos transparentes[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-XAI-03: El texto generado debe consignar siempre las magnitudes físicas reales registradas por los sensores acompañadas de su respectiva unidad de medida del Sistema Internacional o industrial automotriz (°C, PSI, RPM, m/s²)[cite: 1].