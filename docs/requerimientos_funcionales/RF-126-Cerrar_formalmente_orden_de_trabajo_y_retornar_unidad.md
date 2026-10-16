### RF126: Cerrar formalmente Orden de Trabajo y retornar unidad a estado operativo
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Jefe de Taller / Supervisor de Mantenimiento[cite: 1, 3]
- **Actores Secundarios:** Coordinador de Operaciones, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un flujo de validación y firma de cierre formal de la Orden de Trabajo técnica que verifique la completitud obligatoria de todos sus requisitos previos (diagnóstico físico real registrado, calificación de IA efectuada, repuestos y costos liquidados, fechas de entrada/salida comprobadas), procediendo a transicionar el estado de la OT a 'CERRADA', liberando formalmente la unidad vehicular para conmutar su estado a 'DISPONIBLE' en la flota activa y notificando al Centro de Control que el ómnibus está habilitado para nuevos servicios[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con rol `ROLE_TALLER` o `ROLE_ADMIN` y permiso `ordenes:cerrar`[cite: 1, 3].
  2. La Orden de Trabajo cuenta con: diagnóstico real (RF121), calificación de predicción (RF122), costos registrados (RF124) y fechas con horas de inactividad calculadas (RF125)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_orden`: UUIDv4 de la Orden de Trabajo a liquidar[cite: 1, 3].
  - `conformidad_control_calidad`: Booleano confirmando que el bus superó la inspección de control de calidad post-reparación[cite: 1, 3].
  - `observaciones_cierre`: Cadena de texto final opcional.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `ot_cerrada`: Objeto JSON con el estado final `CERRADA`, fecha de cierre formal, estado del bus conmutado a `DISPONIBLE` y resumen técnico liquidado[cite: 1, 3].
- **Flujo Principal:**
  1. El Jefe de Taller accede a la vista de cierre de la Orden de Trabajo[cite: 1, 3].
  2. El sistema ejecuta una comprobación de requisitos previos en el backend:
     - ¿`diagnostico_real` no es nulo? $\rightarrow$ Conforme[cite: 1, 3].
     - ¿`resultado_predictivo` se encuentra calificado (VP/FP)? $\rightarrow$ Conforme[cite: 1, 3].
     - ¿`costo_total` está calculado? $\rightarrow$ Conforme[cite: 1, 3].
     - ¿`horas_fuera_servicio` está computado? $\rightarrow$ Conforme[cite: 1, 3].
  3. Al cumplirse todos los puntos, el botón "Firmar y Cerrar Orden de Trabajo" se activa[cite: 1, 3].
  4. El usuario marca el check de control de calidad y presiona el botón de cierre[cite: 1, 3].
  5. El frontend despacha una solicitud HTTP POST hacia `/api/v1/mantenimiento/ordenes/{id_orden}/cerrar`[cite: 1, 3].
  6. El backend ejecuta una transacción atómica estricta:
     a) Actualiza en la tabla `ORDEN_TRABAJO` los campos `estado = 'CERRADA'`, `fecha_cierre_formal = NOW()` y `usuario_cierre_id = :auth_user_id`[cite: 1, 3].
     b) Conmuta el estado de la unidad vehicular en `UNIDAD_VEHICULAR` de `EN_TALLER` a `DISPONIBLE` (RF022), reseteando el flag de alerta mecánica a 'NORMAL'[cite: 1, 3].
     c) Invoca automáticamente al empaquetador de muestras supervisadas (RF127) para consolidar el evento como muestra de reentrenamiento[cite: 1, 3].
     d) Si existía una Solicitud de Auxilio Mecánico abierta (RF110), conmuta su estado a 'ATENDIDA_CERRADA'[cite: 1, 3].
  7. Registra el asiento de auditoría técnica inmutable[cite: 1, 3].
  8. Publica en Redis un evento de actualización de flota notificando al Dashboard de Operaciones que la unidad está expedita para asignación de ruta[cite: 1, 3].
  9. Consolida la transacción (COMMIT)[cite: 1, 3].
  10. El backend responde con HTTP 200 OK y entrega el documento de cierre formal descargable en PDF[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Requisitos incompletos:* Si falta algún elemento (ej. no se ingresó el costo o falta calificar la predicción), el sistema muestra una lista de verificación con cruces rojas en los campos faltantes y bloquea la acción de cierre hasta su regularización[cite: 1, 3].
- **Excepciones:**
  - *6a. Orden previamente cerrada:* Si la OT ya se encontraba cerrada, se retorna HTTP 409 Conflict: "La orden de trabajo ya se encuentra formalmente liquidada y cerrada".
- **Postcondiciones:**
  - La unidad vehicular queda rehabilitada en el sistema para programación comercial de viajes (RF048) y el expediente técnico queda sellado e inmutable para auditoría[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-16: Ninguna Orden de Trabajo cerrada podrá ser modificada o reabierta posteriormente; cualquier trabajo correctivo adicional sobre el mismo bus deberá tramitarse mediante una nueva Orden de Trabajo correlativa independiente[cite: 1, 3].