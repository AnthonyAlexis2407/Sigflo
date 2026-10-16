### RF119: Generar Orden de Trabajo (OT) técnica asociada a la solicitud de auxilio
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Sistema (Backend / Servicio de Mantenimiento)[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá aperturar de forma automática un expediente digital formal de Orden de Trabajo (OT) técnica correlativa en la tabla `ORDEN_TRABAJO`, vinculándolo a la solicitud de auxilio mecánico, asociando la placa del vehículo, el taller asignado, la predicción de Machine Learning, los valores SHAP explicativos y fijando su estado inicial en 'ABIERTA_PREVENTIVA' para gobernar las labores de inspección en fosa[cite: 1, 3].
- **Precondiciones:**
  1. Se ha ejecutado la asignación de taller en RF117[cite: 1, 3].
- **Datos de Entrada:**
  - `id_solicitud`: UUIDv4 del evento de auxilio[cite: 1, 3].
  - `id_unidad`: UUIDv4 del vehículo[cite: 1, 3].
  - `id_taller`: UUIDv4 del centro mecánico asignado[cite: 1, 3].
  - `id_prediccion`: UUIDv4 de la inferencia analítica[cite: 1, 3].
  - `subsistema`: Componente diagnosticado preliminarmente por la IA[cite: 1, 3].
  - `diagnostico_texto`: Justificación explicativa en lenguaje natural generada por SHAP (RF103)[cite: 1, 3].
- **Datos de Salida:**
  - `id_orden`: UUIDv4 de la Orden de Trabajo[cite: 1, 3].
  - `codigo_ot`: Cadena con código correlativo formal generado (ej. `OT-2026-000842`)[cite: 1, 3].
  - Registro creado en la tabla `ORDEN_TRABAJO` en estado 'ABIERTA_PREVENTIVA'[cite: 1, 3].
- **Flujo Principal:**
  1. El servicio de mantenimiento recibe la instrucción de creación de OT derivada de la asignación del auxilio[cite: 1, 3].
  2. Genera el código alfanumérico correlativo anual: consulta el último número correlativo en la secuencia de OTs del año en curso e incrementa en 1 (`OT-{AÑO}-{CORRELATIVO_6_DIGITOS}`)[cite: 1, 3].
  3. Inicia una transacción SQL e inserta el registro en la tabla `ORDEN_TRABAJO`:
     - `id_orden`: UUIDv4 generado[cite: 1, 3].
     - `codigo_ot`: Código correlativo formal generado[cite: 1, 3].
     - `id_solicitud`: Clave foránea a la solicitud de auxilio[cite: 1, 3].
     - `id_unidad`: Clave foránea al vehículo[cite: 1, 3].
     - `id_taller`: Clave foránea al centro mecánico[cite: 1, 3].
     - `id_prediccion`: Clave foránea a la predicción de ML causante[cite: 1, 3].
     - `tipo_mantenimiento`: 'PREDICTIVO_CONDICION'[cite: 1, 3].
     - `estado`: 'ABIERTA_PREVENTIVA'[cite: 1, 3].
     - `fecha_apertura`: `NOW()`[cite: 1, 3].
     - `subsistema_objetivo`: `subsistema`[cite: 1, 3].
     - `descripcion_falla_anticipada`: `diagnostico_texto`[cite: 1, 3].
     - `horas_fuera_servicio`: 0.0[cite: 1, 3].
  4. Conmuta el estado del bus a `estado = 'EN_TALLER'` en la tabla `UNIDAD_VEHICULAR` (RF022) en el instante en que arribe a fosa[cite: 1, 3].
  5. Asienta el evento en la auditoría técnica.
  6. Consolida la transacción (COMMIT).
  7. El expediente digital de la OT queda disponible en la consola del taller para que el Jefe de Mantenimiento registre el ingreso del bus (RF120)[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Creación de OT correctiva manual:* Si el vehículo ingresa a taller por avería fortuita que no fue anticipada por el modelo (ej. choque o rotura mecánica repentina), el Jefe de Taller puede aperturar manualmente una OT catalogada como 'CORRECTIVO_EMERGENCIA' sin vincular predicción previa[cite: 1, 3].
- **Excepciones:**
  - *2a. Conflicto en numeración correlativa:* Si dos procesos intentan generar el mismo código de OT simultáneamente, el bloqueo pesimista a nivel de secuencia de base de datos resuelve la contienda asignando números correlativos consecutivos independientes sin colisión.
- **Postcondiciones:**
  - Apertura formal del instrumento legal, operativo y financiero que auditará las piezas cambiadas, la mano de obra y el tiempo fuera de servicio del activo[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-09: El código de Orden de Trabajo es inmutable y correlativo estricto; no se permite la reutilización de códigos ni saltos en la numeración formal de OTs.