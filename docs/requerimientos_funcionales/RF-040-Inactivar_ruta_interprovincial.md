### RF040: Inactivar ruta interprovincial
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir conmutar el estado de una ruta interprovincial a 'INACTIVA' (baja lógica por cancelación de permisos ante el MTC o suspensión comercial del itinerario), impidiendo que se programen nuevos despachos de vehículos bajo dicho itinerario y conservando intactos sus historiales de viajes pasados.
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `rutas:eliminar`.
  2. La ruta se encuentra en estado 'ACTIVA'.
- **Datos de Entrada:**
  - `id_ruta`: UUIDv4 de la ruta interprovincial.
  - `motivo_inactivacion`: Cadena de texto obligatoria (mínimo 15 caracteres) justificando la suspensión de la ruta.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON con `id_ruta`, `estado` ('INACTIVA') y marca de tiempo de inactivación.
- **Flujo Principal:**
  1. El Administrador pulsa la opción "Inactivar Ruta" en la ficha del corredor.
  2. El sistema presenta un modal de confirmación solicitando la justificación administrativa.
  3. El usuario completa el motivo y confirma la acción.
  4. El frontend despacha una solicitud HTTP POST hacia `/api/v1/rutas/{id_ruta}/inactivar`.
  5. El backend verifica que no existan unidades vehiculares actualmente en servicio asociadas a dicha ruta con estado `EN_RUTA`[cite: 1].
  6. Inicia una transacción SQL actualizando en `RUTA_ASIGNADA` los campos `estado = 'INACTIVA'`, `motivo_baja = :motivo` y `fecha_inactivacion = NOW()`.
  7. Registra el evento en la bitácora de auditoría inmutable.
  8. Confirma la transacción (COMMIT).
  9. Responde con código HTTP 200 OK.
- **Flujos Alternativos:**
  - *1a. Reactivación de ruta:* Si la empresa reanuda la operación de un trayecto suspendido, el Administrador pulsa "Reactivar Ruta", restituyendo su estado a 'ACTIVA' previa confirmación.
- **Excepciones:**
  - *5a. Unidades actualmente circulando en la ruta:* Si hay buses en carretera operando la ruta, el sistema rechaza la solicitud con HTTP 412 Precondition Failed: "No se puede inactivar la ruta porque existen unidades vehiculares transitando actualmente en ella. Espere el arribo a terminal de destino".
- **Postcondiciones:**
  - La ruta deja de figurar en los selectores de programación de viajes futuros (RF048).
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-05: Se prohíbe el borrado físico (`DELETE`) de rutas que mantengan viajes, eventos telemétricos o incidencias históricas vinculadas en la base de datos.