### RF104: Persistir predicción, RUL y explicación causal asociada a la unidad
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Servicio de Inferencia y Persistencia Analítica (Backend)[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá almacenar en la tabla relacional `PREDICCION_FALLA` el registro histórico íntegro de cada inferencia generada por el pipeline de analítica predictiva, vinculando la marca de tiempo de evaluación, el identificador del vehículo, la probabilidad cuantitativa, el RUL calculado, el nivel de severidad, el documento JSON con los valores SHAP y el diagnóstico explicativo en lenguaje natural[cite: 1, 3].
- **Precondiciones:**
  1. Se ha ejecutado la inferencia (RF098), el pronóstico RUL (RF099), la severidad (RF100) y la explicabilidad (RF101, RF103)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del bus vehicular[cite: 1, 3].
  - `id_dispositivo`: UUIDv4 del hardware IoT transmisor[cite: 1, 3].
  - `timestamp`: Timestamp UTC de la evaluación analítica[cite: 1, 3].
  - `probabilidad_falla`: Decimal entre 0.00 y 1.00[cite: 1, 3].
  - `rul_estimado_horas`: Decimal con horas remanentes (o null si es Normal)[cite: 1, 3].
  - `nivel_severidad`: String ('NORMAL', 'ADVERTENCIA', 'CRITICO')[cite: 1, 3].
  - `subsistema_afectado`: String[cite: 1, 3].
  - `atribucion_shap_json`: Estructura JSON con valores de Shapley[cite: 1, 3].
  - `diagnostico_texto`: Texto explicativo estructurado[cite: 1, 3].
  - `modelo_version`: String identificador del artefacto analítico (ej. 'v1.2.0-xgboost')[cite: 1].
- **Datos de Salida:**
  - `id_prediccion`: UUIDv4 generado para el registro de persistencia[cite: 1, 3].
  - Registro creado en la base de datos con código HTTP 201 en la capa interna de servicios.
- **Flujo Principal:**
  1. El componente de persistencia analítica recibe el paquete completo de la evaluación predictiva[cite: 1, 3].
  2. Abre una transacción SQL en PostgreSQL e inserta la tupla en `PREDICCION_FALLA`:
     `INSERT INTO PREDICCION_FALLA (`
     `  id_prediccion, id_unidad, id_dispositivo, marca_tiempo, probabilidad_falla,`
     `  rul_estimado_horas, nivel_severidad, subsistema_afectado,`
     `  atribucion_shap_json, diagnostico_texto, modelo_version`
     `) VALUES (`
     `  gen_random_uuid(), :id_unidad, :id_disp, :ts, :prob,`
     `  :rul, :sev, :subsistema, :shap::jsonb, :diag, :version`
     `) RETURNING id_prediccion`[cite: 1, 3].
  3. Si `nivel_severidad == 'CRITICO'`:
     - Invoca la creación automática de la Solicitud de Auxilio Mecánico (RF110) asociando el `id_prediccion` recién generado[cite: 1, 3].
  4. Actualiza en la tabla `UNIDAD_VEHICULAR` las columnas de lectura rápida: `ultimo_rul_horas = :rul`, `ultima_probabilidad_falla = :prob` y `estado_salud = :sev`[cite: 1, 3].
  5. Consolida la transacción (COMMIT).
  6. Si la inferencia derivó en severidad Advertencia o Crítica, emite un mensaje al canal Redis para refrescar el marcador en el mapa del operador (RF061)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Predicciones continuas en estado 'NORMAL':* Para no saturar el disco con millones de registros de unidades perfectamente sanas, el sistema aplica una política de muestreo: las predicciones 'NORMAL' se persisten únicamente una vez cada 15 minutos por unidad (o cuando ocurra una transición de estado), mientras que las 'ADVERTENCIA' y 'CRITICO' se guardan todas sin excepción.
- **Excepciones:**
  - *2b. Error de base de datos:* Se registra una alarma crítica en log; la alerta se envía de todas formas por Redis a los WebSockets de operaciones para no retrasar el auxilio en carretera por problemas de disco.
- **Postcondiciones:**
  - Trazabilidad formal e inmutable del ciclo predictivo que permite contrastar en el futuro las predicciones emitidas frente al diagnóstico físico real de taller (RF122)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-07: La columna `atribucion_shap_json` debe utilizar el tipo nativo `JSONB` de PostgreSQL con índice GIN para posibilitar consultas analíticas sobre variables causales en fases de reentrenamiento[cite: 1].