### RF029: Generar claves y credenciales de autenticación MQTT para el hardware

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Sistema (Servicio Criptográfico Backend)
- **Actores Secundarios:** Broker MQTT (EMQX / Mosquitto), Base de Datos Transaccional[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá aprovisionar automáticamente credenciales criptográficas únicas y dedicadas para cada módulo telemétrico registrado (generando un identificador de cliente MQTT unívoco, un usuario aleatorio y un secreto criptográfico persistido con hash seguro en la base de datos de control de acceso del broker) para restringir el canal MQTTS (puerto 8883) exclusivamente a hardware autorizado[cite: 1].
- **Precondiciones:**
  1. El dispositivo IoT ha sido registrado exitosamente mediante RF025[cite: 1].
  2. El servicio criptográfico y la API de administración del broker MQTT se encuentran disponibles.
- **Datos de Entrada:**
  - `id_dispositivo`: UUIDv4 del hardware[cite: 1].
  - `mac_address`: MAC Address del módulo de red[cite: 1].
- **Datos de Salida:**
  - `client_id`: Cadena con formato `bus-iot-{mac_sin_dos_puntos}`.
  - `mqtt_username`: Cadena única alfanumérica generada por el sistema.
  - `mqtt_password_plana`: Cadena criptográfica pseudoaleatoria de 32 caracteres entregada una sola vez para quemado en firmware.
  - `topicos_autorizados`: Lista de tópicos permitidos en la lista de control de acceso (ACL) de publicación y suscripción.
- **Flujo Principal:**
  1. El subsistema de seguridad IoT intercepta el evento de creación de hardware (RF025).
  2. Genera el `client_id` estructurado a partir de la MAC address normalizada[cite: 1].
  3. Genera un `mqtt_username` único mediante generación CSPRNG.
  4. Genera una contraseña aleatoria de 32 caracteres con alta entropía (`mqtt_password_plana`).
  5. Procesa la contraseña mediante la función de dispersión PBKDF2 o SHA-256 con salt conforme a los requerimientos del módulo de autenticación del broker MQTT.
  6. Inserta las credenciales en la tabla de autenticación del broker MQTT (`MQTT_USUARIO_HARDWARE`).
  7. Inserta las reglas de control de acceso (ACL) en `MQTT_ACL`:
     - Publicación permitida en: `flota/{id_dispositivo}/telemetria` y `flota/{id_dispositivo}/eventos`[cite: 1].
     - Suscripción permitida en: `flota/{id_dispositivo}/configuracion` y `flota/{id_dispositivo}/comandos`.
     - Denegación explícita para cualquier otro tópico (*Deny All*).
  8. El backend asocia el `client_id` al registro del `DISPOSITIVO_IOT`[cite: 1].
  9. Retorna las credenciales en texto plano al técnico únicamente durante la respuesta de provisión inicial para su grabación en la memoria no volátil del microcontrolador.
- **Flujos Alternativos:**
  - *1a. Autenticación por certificados mutuos (mTLS / X.509):* Si se configura el sistema en modo de ultra-seguridad industrial, en lugar de usuario y contraseña el servicio genera un par de claves asimétricas RSA de 2048 bits, firma una solicitud de certificado (CSR) ante la Autoridad Certificadora (CA) interna y emite un certificado digital de cliente X.509 descargable para su flasheo en el hardware.
- **Excepciones:**
  - *6a. Falla de comunicación con el almacén del broker:* Si no se puede registrar la credencial en el subsistema del broker, la transacción de alta del hardware se aborta y se devuelve HTTP 500.
- **Postcondiciones:**
  - El dispositivo físico posee credenciales habilitadas para superar el handshake TLS y autenticarse en el puerto MQTTS 8883[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-04: La contraseña en texto plano del cliente MQTT no se almacenará en ninguna base de datos del backend; tras su despliegue inicial en la respuesta del alta, solo perdurará su resumen hash criptográfico.