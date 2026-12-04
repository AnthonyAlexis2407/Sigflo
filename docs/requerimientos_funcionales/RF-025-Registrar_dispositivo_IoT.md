### RF025: Registrar dispositivo IoT físico

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Técnico de Soporte IoT
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir registrar en el inventario tecnológico cada módulo de telemetría físico (microcontroladores embebidos ESP32, PIC32MZ o Raspberry Pi integrados a transceptores CAN/OBD-II, acelerómetros y GPS) previo a su instalación física en los buses de la flota, consignando su identificador de fábrica, modelo y versión inicial de firmware[cite: 1].
- **Precondiciones:**
  1. El técnico o Administrador cuenta con sesión activa y permiso `iot:crear`.
  2. El número de serie y la dirección MAC no deben existir en el sistema[cite: 1].
- **Datos de Entrada:**
  - `numero_serie`: Cadena alfanumérica única provista por el fabricante del circuito, obligatoria.
  - `mac_address`: Dirección física MAC del módem (Ethernet/WiFi/Celular) con formato estándar `XX:XX:XX:XX:XX:XX`, obligatoria[cite: 1].
  - `modelo_hardware`: Enumerador o texto (ej. 'ESP32_OBD2_CUSTOM', 'PIC32MZ_CAN_V2', 'RPI_TELEMATICS_4G')[cite: 1].
  - `version_firmware`: Cadena en formato semántico (ej. 'v1.0.0-prod'), obligatoria[cite: 1].
  - `tipo_comunicacion`: Enumerador ('GSM_4G_LTE', 'SATELLITE_HYBRID'), obligatorio[cite: 1].
  - `capacidad_memoria_local_mb`: Entero representativo de los megabytes de almacenamiento Flash/MicroSD integrados para buffer offline (mínimo 512 MB)[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 201 Created.
  - `dispositivo_creado`: Objeto JSON con `id_dispositivo` (UUIDv4)[cite: 1], `estado` ('NO_ASIGNADO'), `fecha_ingreso` y parámetros registrados.
- **Flujo Principal:**
  1. El usuario accede a la sección "Hardware y Dispositivos IoT" y pulsa "Registrar Nuevo Dispositivo".
  2. Completa los datos del hardware físico en el formulario.
  3. Presiona el botón "Guardar Dispositivo".
  4. El frontend despacha una solicitud HTTP POST hacia `/api/v1/iot/dispositivos`.
  5. El backend valida el formato y unicidad de la MAC (RF026).
  6. Comprueba que el `numero_serie` no se encuentre duplicado.
  7. Inserta el registro en la tabla `DISPOSITIVO_IOT` con estado inicial `NO_ASIGNADO` y `estado_conexion = 'DESCONECTADO'`[cite: 1].
  8. Invoca automáticamente a RF029 para provisionar las credenciales criptográficas MQTT dedicadas para este hardware.
  9. Registra el evento en la bitácora de auditoría.
  10. El servidor responde con HTTP 201 Created y retorna la ficha del dispositivo recién registrado.
- **Flujos Alternativos:**
  - *2a. Registro masivo por archivo:* Si se adquiere un lote de módulos IoT, el Administrador puede cargar un archivo CSV con las series, MACs y modelos, procesando el alta en lote mediante una transacción única.
- **Excepciones:**
  - *5a. MAC duplicada:* Retorna HTTP 409 Conflict: "La dirección MAC indicada ya pertenece a un dispositivo registrado".
  - *6a. Número de serie duplicado:* Retorna HTTP 409 Conflict: "El número de serie del módulo ya existe en la base de datos".
- **Postcondiciones:**
  - El hardware queda incorporado en el inventario tecnológico y listo para ser asignado y montado en un bus (RF027)[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-01: Todo dispositivo IoT dado de alta debe poseer credenciales de autenticación generadas antes de permitírsele entablar conexión con el broker MQTT.