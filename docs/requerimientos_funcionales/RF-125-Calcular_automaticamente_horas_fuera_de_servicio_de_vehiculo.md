### RF125: Calcular automáticamente horas fuera de servicio del vehículo
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Sistema (Backend / Procedimiento Automático)[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá calcular de manera matemática y automatizada el tiempo total exacto que la unidad vehicular permaneció inmovilizada e inoperativa a causa de la falla mecánica, computando la diferencia cronológica en minutos y horas entre la fecha y hora de arribo físico a taller (o de detención forzada en carretera) y la fecha y hora de liberación técnica operativa, persistiendo el valor en la Orden de Trabajo para la métrica agregada de Downtime de la flota[cite: 1, 3].
- **Precondiciones:**
  1. Se ha registrado la fecha de ingreso físico y la fecha de liberación operativa en RF120[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_hora_ingreso`: Timestamp de ingreso físico registrado en la OT[cite: 1, 3].
  - `fecha_hora_liberacion`: Timestamp de culminación y salida operativa del bus de taller[cite: 1, 3].
- **Datos de Salida:**
  - `horas_fuera_servicio`: Número decimal con dos cifras decimales representando las horas exactas de inactividad técnica del bus (ej. 4.75 horas)[cite: 1, 3].
  - `minutos_totales`: Entero con los minutos acumulados fuera de servicio[cite: 1, 3].
- **Flujo Principal:**
  1. Al registrarse la fecha y hora de liberación en la Orden de Trabajo (RF120), el backend dispara el cálculo automático de inactividad[cite: 1, 3].
  2. Extrae las dos marcas temporales en formato UTC[cite: 1, 3].
  3. Ejecuta la fórmula matemática de duración:
     $\Delta t_{\text{segundos}} = \text{EXTRACT(EPOCH FROM (fecha\_liberacion - fecha\_ingreso))}$[cite: 1, 3]
     $\text{Horas Fuera de Servicio} = \frac{\Delta t_{\text{segundos}}}{3600.0}$[cite: 1, 3].
  4. Redondea el valor resultante a dos decimales de precisión[cite: 1, 3].
  5. Actualiza el atributo `horas_fuera_servicio` en el registro correspondiente de la tabla `ORDEN_TRABAJO`[cite: 1, 3].
  6. Actualiza de forma atómica en la tabla `HISTORICO_DOWNTIME_VEHICULO` sumando las horas al mes calendario en curso para esa unidad vehicular[cite: 1, 3].
  7. El sistema confirma la persistencia del cálculo[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Cálculo de Downtime Total Ampliado (Desde la detención en carretera):* Si la Orden de Trabajo estuvo vinculada a una parada no planificada en carretera (RF074), el sistema calcula de forma complementaria el `downtime_logistico_total` computando el intervalo desde el inicio de la inmovilidad en carretera (`hora_inicio` del evento de parada) hasta la liberación final en taller, cuantificando el tiempo perdido en traslado/grúa[cite: 1, 3].
- **Excepciones:**
  - *3a. Intervalo negativo:* Si por error de ingreso manual la fecha de liberación es menor a la de ingreso, el sistema aborta el cálculo, levanta una excepción matemática y bloquea el cierre de la orden hasta corregir las fechas (RF120)[cite: 1, 3].
- **Postcondiciones:**
  - Generación del dato cuantitativo estandarizado de inactividad técnica que ingresará directamente a las fórmulas de Downtime % (RF128) y MTTR (RF130) de la tesis[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-15: Las horas fuera de servicio deben computarse sobre una base de tiempo continuo de 24 horas (tiempo corrido real de reloj), dado que los ómnibus interprovinciales operan bajo esquemas de servicio diurno y nocturno ininterrumpido[cite: 1, 3].