### RF021: Actualizar kilometraje acumulado del odómetro
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Sistema (Proceso Telemétrico Automático) / Administrador (Ajuste Manual)[cite: 1]
- **Actores Secundarios:** Base de Datos Transaccional, Base de Datos de Series de Tiempo[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá mantener actualizado de manera continua el odómetro global de cada unidad vehicular, incrementando su valor de forma automática a partir del cálculo de distancia recorrida por telemetría GPS/OBD o permitiendo un ajuste manual por parte del Administrador previa justificación documentada (ej. cambio físico del cuadro de instrumentos en taller)[cite: 1].
- **Precondiciones:**
  1. La unidad vehicular existe en el sistema[cite: 1].
  2. En actualizaciones automáticas: se reciben tramas telemétricas válidas con odómetro o velocidad/tiempo integrados[cite: 1].
  3. En ajustes manuales: el Administrador cuenta con sesión válida y permiso `flota:ajustar_odometro`.
- **Datos de Entrada:**
  - *Modo Automático:* `id_unidad`, `kilometros_delta` (o lectura directa del bus OBD CAN), `timestamp_captura`[cite: 1].
  - *Modo Manual:* `id_unidad`, `nuevo_kilometraje` (Decimal), `motivo_ajuste` (Texto obligatorio mínimo 15 caracteres), `orden_trabajo_id` (opcional)[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `odometro_actualizado`: Objeto JSON con `id_unidad`, `kilometraje_anterior`, `kilometraje_nuevo`, `fuente` ('TELEMETRIA' / 'MANUAL') y fecha.
- **Flujo Principal (Modo Automático Telemétrico):**
  1. El servicio de ingestión procesa una trama periódica proveniente del módulo IoT[cite: 1].
  2. Si la trama extrae el parámetro nativo de odómetro del bus CAN (PID OBD-II / J1939), se toma dicha lectura[cite: 1]; en su defecto, calcula la distancia mediante la fórmula del semiverseno (*Haversine*) entre la coordenada anterior y la actual[cite: 1].
  3. Si la nueva lectura es estrictamente mayor al odómetro registrado en la tabla `UNIDAD_VEHICULAR`, el backend actualiza el campo `kilometraje_acumulado = nuevo_valor`[cite: 1].
  4. Se inserta periódicamente un registro consolidado en la tabla `HISTORICO_ODOMETRO` para trazabilidad de desgaste.
- **Flujo Principal (Modo Manual Administrativo):**
  1. El Administrador accede a la ficha del bus y pulsa "Ajustar Odómetro Manual".
  2. Ingresa el nuevo kilometraje físico y la justificación técnica obligatoria.
  3. El frontend despacha una solicitud HTTP POST hacia `/api/v1/flota/unidades/{id_unidad}/ajuste-odometro`.
  4. El backend valida que `nuevo_kilometraje >= kilometraje_acumulado_actual` (regla de no retroceso).
  5. Se actualiza el odómetro en `UNIDAD_VEHICULAR` y se registra en `HISTORICO_ODOMETRO` marcando `fuente = 'MANUAL'` y el ID del Administrador[cite: 1].
  6. Se confirma la operación y se responde con HTTP 200 OK.
- **Flujos Alternativos:**
  - *4a. Ajuste por reemplazo de odómetro físico en taller:* Si el odómetro físico fue reemplazado por daño y empieza de cero, el Administrador debe marcar el check "Sustitución de tablero físico", ingresando el offset de calibración y vinculando obligatoriamente la Orden de Trabajo de taller que respalda la maniobra[cite: 1].
- **Excepciones:**
  - *4b. Intento de retroceso no justificado:* Si el Administrador intenta ingresar un valor inferior al actual sin marcar sustitución justificada, el sistema rechaza la operación con HTTP 422 Unprocessable Entity: "El nuevo kilometraje no puede ser inferior al valor acumulado actual".
- **Postcondiciones:**
  - El kilometraje queda actualizado y sirve de base directa para los cálculos de consumo por km, indicadores de costo y planes de mantenimiento preventivo[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-08: El odómetro de una unidad vehicular es una función monótona no decreciente a lo largo del tiempo; cualquier discrepancia negativa debe ser bloqueada y notificada como potencial anomalía o adulteración.