### RF113: Inactivar centro mecánico del catálogo
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir conmutar el estado de un centro mecánico a 'INACTIVO' (baja lógica por vencimiento de contrato de convenio, clausura de local o falta de capacidad operativa), excluyéndolo de forma automática e inmediata del algoritmo de búsqueda de talleres cercanos para no derivar vehículos averiados a locales inhabilitados[cite: 1, 3].
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `talleres:eliminar`.
  2. El taller se encuentra en estado 'ACTIVO'[cite: 1, 3].
- **Datos de Entrada:**
  - `id_taller`: UUIDv4 del centro mecánico[cite: 1, 3].
  - `motivo_inactivacion`: Cadena de texto obligatoria (mínimo 10 caracteres) justificando la deshabilitación del taller.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON confirmando la baja lógica y la fecha de exclusión[cite: 1, 3].
- **Flujo Principal:**
  1. El Administrador selecciona el taller en el catálogo y pulsa "Inactivar Taller"[cite: 1, 3].
  2. El sistema despliega un diálogo de confirmación solicitando el motivo administrativo.
  3. El usuario completa el motivo y confirma la acción.
  4. El frontend despacha una solicitud HTTP POST hacia `/api/v1/talleres/{id_taller}/inactivar`.
  5. El backend comprueba que no existan Órdenes de Trabajo actualmente en estado 'EN_PROCESO' asignadas a ese centro mecánico[cite: 1, 3].
  6. Actualiza en `CENTRO_MECANICO` los campos `estado = 'INACTIVO'`, `motivo_baja = :motivo` y `fecha_baja = NOW()`[cite: 1, 3].
  7. Invalida la caché geográfica de talleres activos en Redis para que el algoritmo de proximidad (RF115) no considere este local[cite: 1, 3].
  8. Registra el evento en la bitácora de auditoría.
  9. Responde con código HTTP 200 OK.
- **Flujos Alternativos:**
  - *1a. Reactivación de taller por renovación de convenio:* Si la empresa renueva el contrato con el centro mecánico, el Administrador pulsa "Reactivar Taller", restituyendo su estado a 'ACTIVO' y reincorporándolo al mapa de auxilio[cite: 1, 3].
- **Excepciones:**
  - *5a. Taller con vehículos actualmente en reparación:* Si el taller tiene una OT abierta con un bus físicamente en sus instalaciones, el sistema rechaza la inactivación con HTTP 409 Conflict: "No se puede inactivar el taller porque tiene órdenes de trabajo abiertas en proceso. Finalice las reparaciones antes de proceder"[cite: 1, 3].
- **Postcondiciones:**
  - El taller queda excluido de futuras derivaciones de emergencia en carretera[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-04: Queda prohibida la eliminación física (`DELETE`) de registros en la tabla de talleres para salvaguardar la trazabilidad de los costos históricos facturados por reparaciones pasadas[cite: 1, 3].