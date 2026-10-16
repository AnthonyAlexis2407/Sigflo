### RF099: Estimar Vida Útil Remanente (RUL) en horas de operación
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Modelo de Regresión y Pronóstico (Runtime de ML)[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Ante la confirmación de una trayectoria de degradación mecánica detectada por el modelo clasificador (RF098), el sistema deberá ejecutar un algoritmo de pronóstico de vida útil remanente (*Remaining Useful Life* - RUL) basado en redes neuronales recurrentes (LSTM) o ajuste de curvas de degradación exponenciales para computar el tiempo estimado en horas de operación continuas que restan antes de que el componente alcance su punto de falla funcional catastrófica[cite: 1, 3].
- **Precondiciones:**
  1. El modelo clasificador determinó una probabilidad de falla incipiente $P(\text{Falla}) \ge 0.40$ (RF098)[cite: 1, 3].
  2. Se dispone del historial telemétrico continuo de la unidad durante las últimas 2 horas de marcha para trazar la tendencia de desgaste[cite: 1, 3].
- **Datos de Entrada:**
  - Secuencia temporal de índices de salud acumulados: $H = [h(t-k), \dots, h(t)]$[cite: 1, 3].
  - Atributos mecánicos actuales de vibración RMS y tendencia térmica $dT/dt$[cite: 1, 3].
  - Umbral de falla funcional predefinido por ingeniería: $H_{\text{crítico}} = 0.15$ (15 % de salud residual)[cite: 1, 3].
- **Datos de Salida:**
  - `rul_estimado_horas`: Número decimal representativo de las horas de funcionamiento proyectadas hasta la avería funcional (ej. 8.4 horas)[cite: 1, 3].
  - `intervalo_confianza_95`: Tupla con los límites inferior y superior de la estimación: $[RUL_{\text{min}}, RUL_{\text{max}}]$.
- **Flujo Principal:**
  1. El servicio analítico recibe la alerta de degradación incipiente de una unidad vehicular[cite: 1, 3].
  2. Extrae de TimescaleDB la serie histórica reciente de índices de severidad telemétrica de la unidad[cite: 1, 3].
  3. Alimenta el modelo regresor de RUL (red recurrente LSTM o regresor de Cox de riesgos proporcionales)[cite: 1, 3].
  4. El algoritmo proyecta temporalmente la trayectoria de la curva de degradación hacia adelante en el tiempo hasta interceptar la línea de rotura funcional $H_{\text{crítico}}$ (siguiendo el modelo teórico de la Figura 7 de la tesis)[cite: 1, 3].
  5. Computa la distancia temporal entre el instante actual y el punto de corte proyectado, obteniendo las horas de vida útil remanente ($RUL$)[cite: 1, 3].
  6. Calcula el intervalo de confianza al 95 % mediante estimación de cuantiles o distribución de errores del modelo de prueba[cite: 1, 3].
  7. Persiste el valor de `rul_estimado_horas` en la tabla `PREDICCION_FALLA` asociándolo a la unidad vehicular[cite: 1, 3].
  8. Remite el valor al clasificador de severidad (RF100) para evaluar si se requiere derivación urgente a taller (RUL < 12 horas)[cite: 1, 3].
- **Flujos Alternativos:**
  - *4a. Desgaste súbito por choque térmico:* Si el incremento de temperatura es extremadamente acelerado ($dT/dt > 5$ °C/min), el algoritmo omite la proyección suave y ajusta el RUL a un valor conservador inmediato de emergencia de 1.0 hora para forzar la detención preventiva segura del bus.
- **Excepciones:**
  - *4b. Proyección divergente o asintótica:* Si la regresión arroja un valor matemáticamente infinito o negativo por fluctuación transitoria de sensor, el sistema acota el resultado superiormente a 200 horas y etiqueta la estimación con baja confianza predictiva.
- **Postcondiciones:**
  - Disponibilidad de una ventana temporal cuantificable en horas que permite transformar una falla imprevista en carretera en una intervención de taller programable y planificada[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-05: Todo RUL estimado por debajo de doce (12) horas de operación debe activar de manera mandatoria la consideración de riesgo crítico en la fiscalización de flota[cite: 1, 3].