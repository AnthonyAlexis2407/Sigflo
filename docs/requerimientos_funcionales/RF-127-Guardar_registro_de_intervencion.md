### RF127: Guardar registro de intervención como dato etiquetado para reentrenamiento
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Sistema (Backend / Procedimiento Automático de MLOps)[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional, Base de Datos de Series de Tiempo[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al cerrarse formalmente una Orden de Trabajo (RF126), el sistema deberá empaquetar de forma automatizada la serie de tiempo telemétrica continua registrada por el vehículo en las horas previas a la intervención (ventanas de vibración, temperatura y RPM) vinculándola unívocamente con la etiqueta real supervisada (Ground Truth) y el componente averiado confirmado en taller, insertando la muestra etiquetada en el repositorio analítico para su explotación directa en los ciclos de reentrenamiento del modelo de Machine Learning[cite: 1, 3].
- **Precondiciones:**
  1. Se ha cerrado formalmente la Orden de Trabajo con calificación de predicción y diagnóstico real (RF126)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_orden`: UUIDv4 de la Orden de Trabajo cerrada[cite: 1, 3].
  - `id_unidad`: UUIDv4 del vehículo intervenido[cite: 1, 3].
  - `fecha_hora_ingreso`: Timestamp de entrada a fosa[cite: 1, 3].
  - `etiqueta_real`: Entero binario ($1$ para falla real confirmada / Verdadero Positivo; $0$ para alarma falsa / Falso Positivo)[cite: 1, 3].
  - `subsistema_averiado`: Categoría técnica confirmada en fosa (RF121)[cite: 1, 3].
- **Datos de Salida:**
  - Registros indexados y etiquetados creados en la tabla analítica `DATASET_SUPERVISADO_ML` con código de proceso exitoso[cite: 1, 3].
- **Flujo Principal:**
  1. El backend intercepta el evento de cierre exitoso de la Orden de Trabajo (RF126)[cite: 1, 3].
  2. Define la ventana retrospectiva de telemetría: extrae el rango temporal comprendido entre $[\text{fecha\_ingreso} - 4\text{ horas}]$ y $[\text{fecha\_ingreso}]$ para capturar la signatura de degradación que antecedió a la intervención en taller[cite: 1, 3].
  3. Consulta en TimescaleDB todas las lecturas telemétricas limpias del bus en ese intervalo[cite: 1, 3].
  4. Ejecuta el pipeline de extracción de características en ventanas de 60 segundos (RF095, RF096) sobre dicho bloque retrospectivo[cite: 1, 3].
  5. Asocia a cada vector de características generado:
     - `etiqueta_binaria`: Valor de `etiqueta_real` ($1$ o $0$)[cite: 1, 3].
     - `clase_multietiqueta`: Código del `subsistema_averiado`[cite: 1, 3].
     - `id_orden_fuente`: Clave foránea a la OT para trazabilidad[cite: 1, 3].
     - `horas_previas_falla`: Tiempo restante en horas respecto al ingreso a taller[cite: 1, 3].
  6. Inserta en lote las muestras etiquetadas en la tabla analítica de entrenamiento `DATASET_SUPERVISADO_ML`[cite: 1, 3].
  7. Actualiza el contador de nuevas muestras supervisadas disponibles en Redis[cite: 1, 3].
  8. Si el acumulador de nuevas muestras supera el umbral para reentrenamiento periódico (RF106), encola una notificación técnica para el Administrador de MLOps[cite: 1, 3].
  9. Registra el éxito de la extracción en la bitácora analítica[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Falso Positivo (Alarma Falsa):* Si la calificación fue Falso Positivo (`etiqueta_real = 0`), las muestras telemétricas de ese periodo se etiquetan como clase $0$ (Operación Normal / Sin Falla), permitiendo que el clasificador aprenda a no confundir esas condiciones operativas con averías mecánicas reales[cite: 1, 3].
- **Excepciones:**
  - *3a. Ausencia de datos telemétricos previos:* Si el bus transitó por una zona sin señal y la telemetría aún se encuentra atrapada en la tarjeta MicroSD local (no sincronizada), el sistema suspende la generación de la muestra y programa un reintento automático para cuando el dispositivo IoT complete su vaciado masivo en la base de datos central[cite: 1, 3].
- **Postcondiciones:**
  - Cierre formal del ciclo de retroalimentación (*Feedback Loop*) del mantenimiento predictivo, convirtiendo cada reparación física de taller en conocimiento supervisado para mejorar la precisión de la Inteligencia Artificial[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-13: Toda muestra persistida en el dataset supervisado debe mantener la referencia inmutable a la Orden de Trabajo física y al mecánico que validó el diagnóstico en fosa para auditoría de calidad de datos[cite: 1, 3].