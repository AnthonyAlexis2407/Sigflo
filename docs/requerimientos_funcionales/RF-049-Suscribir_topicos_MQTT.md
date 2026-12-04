### RF049: Suscribir tópicos MQTT por identificador de dispositivo/vehículo

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Servicio de Ingesta Telemétrica (Backend / Consumidor Asíncrono)
- **Actores Secundarios:** Broker MQTT (EMQX / Eclipse Mosquitto), Servidor de Mensajería
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El subsistema de backend deberá actuar como cliente suscriptor permanente de alto rendimiento ante el broker MQTT institucional, estableciendo suscripciones compartidas (*Shared Subscriptions*) bajo el patrón comodín `flota/+/telemetria` y `flota/+/eventos` para balancear y distribuir la carga de mensajes telemétricos entrantes de todos los vehículos activos entre múltiples instancias de procesamiento en contenedores[cite: 1, 3].
- **Precondiciones:**
  1. El Broker MQTT se encuentra inicializado, escuchando en el puerto interno seguro y con los certificados de servidor válidos.
  2. El microservicio de ingesta posee credenciales administrativas de sistema configuradas en variables de entorno.
- **Datos de Entrada:**
  - Cadena de suscripción MQTT: `$share/grupo_ingesta/flota/+/telemetria`.
  - Calidad de Servicio: `QoS = 1` (At least once).
- **Datos de Salida:**
  - Conexión TCP/TLS persistente establecida y suscripción confirmada (paquete SUBACK).
  - Flujo continuo de paquetes MQTT entrantes entregados a la cola interna de deserialización.
- **Flujo Principal:**
  1. Durante la inicialización del contenedor del servicio de ingesta, se carga la configuración del broker (host, puerto, credenciales de servicio).
  2. El servicio genera un `client_id` único identificador de la instancia de ingesta (ej. `backend-ingestor-node-01`).
  3. Establece la conexión segura TCP sobre TLS con el broker MQTT.
  4. Envía el comando de suscripción al tópico comodín compartido `$share/grupo_ingesta/flota/+/telemetria`.
  5. El broker procesa la suscripción y responde con un paquete SUBACK con código de éxito 0x01.
  6. El servicio queda en escucha activa (*event-loop* reactivo o basado en epoll); cada vez que un módulo físico de un bus publica un mensaje, el broker selecciona una instancia disponible del grupo y despacha el mensaje.
  7. El manejador de eventos (*callback*) intercepta la carga útil cruda y la remite inmediatamente a la cola en memoria para su validación (RF051).
- **Flujos Alternativos:**
  - *3a. Reconexión automática con retroceso exponencial:* Si la conexión con el broker se pierde por reinicio del broker o parpadeo de red interna, el servicio inicia reintentos automáticos a intervalos escalonados (1s, 2s, 4s, 8s hasta un máximo de 30s) restableciendo las suscripciones sin perder estado.
- **Excepciones:**
  - *5a. Fallo de autenticación o rechazo ACL en broker:* Si las credenciales del servicio de ingesta son inválidas, el broker rechaza la conexión con código de retorno de conexión (CONNACK) 0x05; el servicio registra un error crítico en log y fuerza el reinicio del contenedor.
- **Postcondiciones:**
  - El backend mantiene un canal abierto y permanente para recibir telemetría continua de cualquier unidad de la flota[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ING-01: El canal de suscripción debe implementar suscripción compartida (*shared subscription*) para garantizar la escalabilidad horizontal del backend sin que se produzca procesamiento duplicado de la misma trama telemétrica.