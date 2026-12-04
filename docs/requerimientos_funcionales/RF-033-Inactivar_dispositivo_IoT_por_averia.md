### RF033: Inactivar dispositivo IoT por avería o reposición

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Técnico de Soporte
- **Actores Secundarios:** Base de Datos Transaccional, Broker MQTT[cite: 1]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir conmutar el estado de un dispositivo IoT a 'DADO_DE_BAJA' (inactivación lógica por daño de componentes, obsolescencia o extravío), eliminando sus credenciales de acceso en el broker MQTT para revocar de forma inmediata su capacidad de conexión y liberando formalmente la unidad vehicular a la cual se encontraba asociado[cite: 1].
- **Precondiciones:**
  1. El usuario tiene sesión válida y permiso `iot:eliminar`.
  2. El dispositivo IoT existe en el catálogo de hardware[cite: 1].
- **Datos de Entrada:**
  - `id_dispositivo`: UUIDv4 del hardware[cite: 1].
  - `motivo_baja`: Cadena de texto obligatoria (mínimo 15 caracteres) especificando la naturaleza del daño técnico o circunstancia de descarte.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON confirmando la baja, `id_dispositivo`, `estado` ('DADO_DE_BAJA'), `unidad_liberada` y fecha de exclusión[cite: 1].
- **Flujo Principal:**
  1. El técnico selecciona el dispositivo averiado en la consola de hardware y pulsa "Dar de Baja Dispositivo".
  2. Ingresa la justificación técnica de la falla de hardware y confirma.
  3. El frontend emite una solicitud HTTP POST hacia `/api/v1/iot/dispositivos/{id_dispositivo}/inactivar`.
  4. El backend inicia una transacción atómica:
     a) Si el hardware estaba enlazado a un bus, ejecuta la desvinculación (RF028) liberando la unidad vehicular[cite: 1].
     b) Actualiza `DISPOSITIVO_IOT` fijando `estado = 'DADO_DE_BAJA'`, `motivo_baja = motivo_baja` y `fecha_baja = NOW()`[cite: 1].
     c) Elimina o revoca las credenciales de autenticación del dispositivo en la tabla del broker MQTT (`MQTT_USUARIO_HARDWARE`), impidiendo futuras conexiones por socket[cite: 1].
  5. Desconecta de inmediato al cliente MQTT si mantuviera sesión viva.
  6. Asienta la auditoría de hardware en `LOG_AUDITORIA`.
  7. Se confirma la transacción (COMMIT).
  8. El backend responde con HTTP 200 OK.
- **Flujos Alternativos:**
  - *1a. Dispositivo en mantenimiento temporal:* Si el equipo no requiere baja definitiva sino calibración o cambio de fusible, se conmuta al estado transitorio 'EN_REPARACION' en lugar de baja definitiva, preservando su identidad para futura reasignación.
- **Excepciones:**
  - *4a. Hardware inexistente:* Retorna HTTP 404 Not Found.
- **Postcondiciones:**
  - El hardware queda inhabilitado para comunicarse con la nube y excluido de los selectores de emparejamiento operativo[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-07: Se prohíbe la eliminación física de registros de hardware IoT en la base de datos para salvaguardar la trazabilidad forense de las tramas telemétricas históricas recolectadas durante su vida útil[cite: 1].