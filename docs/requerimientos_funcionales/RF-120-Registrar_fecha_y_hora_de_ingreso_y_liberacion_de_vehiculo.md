### RF120: Registrar fecha y hora de ingreso y liberación del vehículo en taller
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Jefe de Taller / Mecánico de Guardia[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Jefe de Taller marcar de forma fehaciente en la Orden de Trabajo el instante exacto en que la unidad vehicular ingresa físicamente a la fosa o bahía de mantenimiento y el momento exacto en que concluyen las labores técnicas de reparación y se autoriza la liberación operativa del bus, permitiendo el cálculo automatizado y matemático de las horas de inactividad no planificada (Downtime) de la flota[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con rol `ROLE_TALLER` o `ROLE_ADMIN`[cite: 1, 3].
  2. Existe una Orden de Trabajo aperturada para la unidad (RF119)[cite: 1, 3].
- **Datos de Entrada:**
  - *Fase Ingreso:* `id_orden`, `fecha_hora_ingreso` (Timestamp ISO 8601 o botón "Registrar Ingreso Ahora" que toma `NOW()`), `odometro_ingreso` (Decimal en km)[cite: 1, 3].
  - *Fase Liberación:* `id_orden`, `fecha_hora_liberacion` (Timestamp ISO 8601 o botón "Liberar Unidad Ahora" que toma `NOW()`), `odometro_salida`[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `ot_actualizada`: Objeto JSON con las marcas de tiempo registradas, estado actualizado y `horas_fuera_servicio` calculadas (RF125)[cite: 1, 3].
- **Flujo Principal:**
  1. El bus averiado arriba físicamente a las instalaciones del centro mecánico[cite: 1, 3].
  2. El Jefe de Taller busca la OT correspondiente en su panel de órdenes pendientes[cite: 1, 3].
  3. Pulsa el botón "Registrar Ingreso Físico a Fosa"[cite: 1, 3].
  4. El sistema valida el odómetro y asienta en la base de datos `fecha_ingreso_taller = NOW()`, `estado = 'EN_PROCESO'` y conmuta formalmente la unidad a `EN_TALLER` (RF022)[cite: 1, 3].
  5. El equipo técnico efectúa la inspección, sustitución de repuestos y calibraciones (RF121, RF123, RF124)[cite: 1, 3].
  6. Culminada la reparación mecánica y superada la prueba de motor en taller:
     - El Jefe de Taller ingresa a la OT y presiona el botón "Declarar Reparación Concluida y Liberar Unidad"[cite: 1, 3].
  7. El backend valida que la fecha de liberación sea estrictamente posterior a la de ingreso[cite: 1, 3].
  8. Registra `fecha_liberacion_taller = NOW()`[cite: 1, 3].
  9. Invoca automáticamente a RF125 para calcular las horas de inmovilización:
     $\text{Horas Fuera de Servicio} = \frac{\text{fecha\_liberacion} - \text{fecha\_ingreso}}{3600\text{ segundos}}$[cite: 1, 3].
  10. Conmuta el estado de la unidad a `DISPONIBLE` en la flota activa (RF022)[cite: 1, 3].
  11. El servidor responde con HTTP 200 OK.
- **Flujos Alternativos:**
  - *4a. Marcación automática por geocerca de taller:* Si el módulo IoT del bus ingresa al polígono georreferenciado del taller (RF111) y la velocidad permanece en 0 km/h por más de 5 minutos, el sistema propone automáticamente la hora de ingreso en el formulario agilizando la gestión al mecánico[cite: 1, 3].
- **Excepciones:**
  - *7a. Inconsistencia cronológica:* Si se intenta registrar manualmente una fecha de liberación anterior a la de ingreso, el sistema bloquea el guardado con HTTP 422 Unprocessable Entity: "La fecha y hora de liberación no puede ser previa al ingreso del vehículo a taller"[cite: 1, 3].
- **Postcondiciones:**
  - Cuantificación objetiva del tiempo de inactividad que alimenta de manera directa el cómputo de los KPIs de flota (MTTR y Downtime %) de la tesis (RF128, RF130)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-10: Ninguna Orden de Trabajo podrá ser cerrada formalmente si carece del registro verificado de la fecha y hora de ingreso y de liberación física del vehículo[cite: 1, 3].