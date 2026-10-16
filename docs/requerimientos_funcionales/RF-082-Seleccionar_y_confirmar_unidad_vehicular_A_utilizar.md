### RF082: Seleccionar y confirmar unidad vehicular a operar
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Servicio de Operaciones Backend, Base de Datos Local
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Tras iniciar sesión, la aplicación móvil deberá presentar al conductor la unidad vehicular previamente programada por el Coordinador de Operaciones (RF023) o permitirle seleccionar de un listado la placa del bus que conducirá físicamente, exigiendo una confirmación explícita que enlace la sesión del teléfono con la telemetría y la fiscalización espacial del viaje asignado[cite: 1, 3].
- **Precondiciones:**
  1. El conductor se encuentra autenticado en la app móvil (RF081)[cite: 1, 3].
  2. Existe al menos una asignación programada para el conductor o unidades en estado 'DISPONIBLE' en terminal[cite: 1, 3].
- **Datos de Entrada:**
  - `id_asignacion` o `id_unidad`: UUIDv4 del bus vehicular seleccionado[cite: 1, 3].
  - `odometro_inicial_visual`: Decimal ingresado por el conductor indicando el kilometraje observado físicamente en el odómetro del tablero del bus antes de partir.
  - `rol_en_turno`: Selector ('CONDUCTOR_TITULAR', 'CONDUCTOR_RELEVO')[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - Confirmación de inicio de turno enlazada a la unidad en la base de datos central y cambio de vista en la app móvil hacia el "Modo Cuadro de Instrumentos" (RF083)[cite: 1, 3].
- **Flujo Principal:**
  1. La aplicación móvil consulta al backend los servicios programados para el conductor logueado (`GET /api/v1/operaciones/mis-asignaciones`)[cite: 1, 3].
  2. Muestra una tarjeta destacada con los datos del servicio: Placa del bus, Ruta interprovincial asignada, Hora de salida y Nombre del copiloto asignado[cite: 1, 3].
  3. El conductor coteja físicamente que la placa del bus en el que se encuentra sentado coincida con la pantalla[cite: 1, 3].
  4. Ingresa el kilometraje actual visible en el tablero del vehículo para verificación cruzada con el odómetro telemétrico (RF021)[cite: 1, 3].
  5. Presiona el botón de confirmación "Iniciar Conducción de la Unidad"[cite: 1, 3].
  6. La app envía una solicitud HTTP POST a `/api/v1/operaciones/confirmar-embarque` con el `id_unidad`, el `id_conductor` y el odómetro[cite: 1, 3].
  7. El backend asocia en Redis el ID del teléfono móvil con la placa vehicular y autoriza la sincronización directa de telemetría hacia esa cabina[cite: 1, 3].
  8. La aplicación transiciona al cuadro de instrumentos telemétrico y activa los receptores de notificaciones push de eventos de ruta (RF087)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Sin programación previa (Asignación en caliente):* Si el despacho se realizó de urgencia en terminal sin preregistro, la app permite al conductor buscar la placa de la unidad en un selector y solicitar vinculación instantánea, la cual requiere un código de autorización de 4 dígitos proporcionado telefónicamente por el Coordinador de Operaciones.
- **Excepciones:**
  - *6a. Unidad ya ocupada por otro conductor en marcha:* Si otro conductor mantiene una sesión activa al volante de ese mismo bus con velocidad > 0 km/h, el sistema rechaza la vinculación con HTTP 409 Conflict: "La unidad vehicular ya se encuentra en servicio con otro conductor activo"[cite: 1, 3].
  - *4a. Discrepancia grave de odómetro:* Si el kilometraje ingresado difiere en más de 500 km del último valor registrado por telemetría, la app emite una advertencia visual exigiendo verificar el número digitado antes de continuar[cite: 1, 3].
- **Postcondiciones:**
  - La sesión móvil del conductor queda acoplada al flujo de datos del bus vehicular durante todo el viaje[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-02: Un conductor solo podrá tener vinculada una única unidad vehicular de forma concurrente; la vinculación a un nuevo vehículo cierra y liquida automáticamente cualquier turno previo en otra unidad.