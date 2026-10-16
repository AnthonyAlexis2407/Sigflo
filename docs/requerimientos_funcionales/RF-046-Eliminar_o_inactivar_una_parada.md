### RF046: Eliminar o inactivar parada autorizada de una ruta
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir dar de baja lógica o remover un punto de parada autorizada de una ruta (por clausura de agencia comercial o eliminación de escala en el itinerario), reordenando automáticamente la numeración secuencial de las paradas restantes del corredor interprovincial.
- **Precondiciones:**
  1. El Administrador tiene sesión iniciada y permisos de gestión de paradas.
  2. La parada existe en la ruta y no corresponde al Terminal de Origen ni al Terminal de Destino (RN-RUT-06).
- **Datos de Entrada:**
  - `id_parada`: UUIDv4 de la parada a dar de baja.
  - `motivo_retiro`: Cadena de texto obligatoria (mínimo 10 caracteres) justificando la eliminación del punto.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON confirmando la baja, `id_parada`, `nuevo_estado` ('INACTIVA') y listado de paradas con secuencias reordenadas.
- **Flujo Principal:**
  1. El Administrador pulsa el icono de eliminación junto a una parada intermedia de la lista.
  2. El sistema despliega un diálogo de confirmación requiriendo el motivo de la supresión.
  3. El usuario completa el motivo y confirma la operación.
  4. El frontend envía una solicitud HTTP DELETE o POST hacia `/api/v1/rutas/paradas/{id_parada}/inactivar`.
  5. El backend comprueba que la parada no sea de tipo 'TERMINAL_ORIGEN' ni 'TERMINAL_DESTINO'.
  6. Inicia una transacción atómica:
     a) Conmuta el estado de la parada a `INACTIVA` en la tabla `PARADA_RUTA`.
     b) Ejecuta una consulta de reordenamiento para decrementar en 1 el `orden_secuencia` de todas las paradas posteriores de esa ruta (`UPDATE PARADA_RUTA SET orden_secuencia = orden_secuencia - 1 WHERE id_ruta = :id_ruta AND orden_secuencia > :secuencia_eliminada`).
  7. Registra el evento en la bitácora de auditoría.
  8. Consolida la transacción (COMMIT).
  9. Responde con código HTTP 200 OK.
- **Flujos Alternativos:**
  - *5a. Intento de eliminación de terminal:* Si el usuario intenta eliminar el origen o destino, el sistema bloquea la acción indicando que debe sustituirlos editando sus datos en lugar de eliminarlos.
- **Excepciones:**
  - *5b. Violación de restricción de terminal:* Si se fuerza la eliminación de un terminal vía API, el backend responde con HTTP 409 Conflict: "No es posible eliminar el terminal de origen o destino de una ruta activa".
- **Postcondiciones:**
  - La parada queda deshabilitada; cualquier detención futura en dicha ubicación por parte de un bus en servicio será clasificada como parada no autorizada (RF073).
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-11: Se prohíbe el borrado físico (`DELETE`) de paradas que posean registros históricos de detención asociados en la tabla `EVENTO_PARADA`.