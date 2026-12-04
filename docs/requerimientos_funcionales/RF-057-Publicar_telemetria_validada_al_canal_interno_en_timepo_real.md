### RF057: Publicar telemetría validada al canal interno en tiempo real (WebSockets/Redis)

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Servicio de Ingesta Telemétrica (Backend)
- **Actores Secundarios:** Servidor de Mensajería en Memoria (Redis Pub/Sub), Pasarela WebSocket (Socket.io / FastAPI WebSockets)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Tras la persistencia exitosa de una lectura telemétrica emitida en tiempo real (`sincronizado_offline = false`), el backend deberá publicar de inmediato la trama procesada hacia un bus de eventos en memoria (Redis Pub/Sub) para que la pasarela de WebSockets la retransmita a los clientes web y móviles conectados, garantizando que el Centro de Control visualice el desplazamiento y las variables del bus sin consultar recurrentemente la base de datos relacional[cite: 1, 3].
- **Precondiciones:**
  1. La trama telemétrica ha sido persistida en TimescaleDB (RF056)[cite: 1, 3].
  2. La trama corresponde a transmisión en tiempo real (`sincronizado_offline == false`)[cite: 1, 3].
  3. El servidor Redis se encuentra activo y accesible por la red interna.
- **Datos de Entrada:**
  - DTO telemétrico consolidado con placa del bus, conductor y variables físicas[cite: 1, 3].
- **Datos de Salida:**
  - Mensaje JSON publicado en el canal Redis `flota:telemetria:live`.
  - Paquete WebSocket emitido a las salas de operadores suscritos en el frontend (`room:flota_general` y `room:unidad_{id_unidad}`)[cite: 1, 3].
- **Flujo Principal:**
  1. El servicio de ingestión finaliza el registro de la trama en base de datos[cite: 1, 3].
  2. Evalúa la bandera: si `sincronizado_offline == true`, finaliza el flujo (los datos históricos no deben saturar la vista en vivo de los operadores)[cite: 1, 3].
  3. Si es en tiempo real, serializa un paquete ligero de visualización:
     `{"id_unidad": "...", "placa": "T6C-964", "lat": -12.04, "lon": -77.04, "spd": 84.5, "rpm": 1650, "temp": 89.2, "estado_salud": "NORMAL", "ts": 1727100000000}`[cite: 1, 3].
  4. Publica la cadena en el canal Redis `flota:telemetria:live` mediante el comando `PUBLISH`.
  5. La pasarela de WebSockets, suscrita al canal de Redis, intercepta el mensaje.
  6. Identifica los clientes conectados que tienen permisos sobre esa ruta o unidad y despacha el evento WebSocket `telemetria_actualizada`.
  7. El navegador del Coordinador de Operaciones recibe el paquete y actualiza de inmediato la posición del icono en el mapa sin recargar la interfaz (RF059)[cite: 1, 3].
- **Flujos Alternativos:**
  - *6a. Retransmisión a la app del conductor:* Si el conductor de esa unidad se encuentra conectado a su app móvil en cabina, la pasarela envía el evento a su canal privado para refrescar el velocímetro digital (RF083)[cite: 1, 3].
- **Excepciones:**
  - *4a. Falla de conectividad con Redis:* Si Redis no responde, el servicio registra un error en log pero no interrumpe la ingesta en base de datos; la persistencia prevalece sobre la visualización en vivo.
- **Postcondiciones:**
  - La visualización operativa de la flota se actualiza de forma reactiva con latencia sub-segundo[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ING-07: Las tramas históricas recuperadas tras sincronización offline nunca deben emitirse al canal de WebSockets de visualización en vivo para evitar saltos temporales erróneos en los mapas de monitoreo de los operadores[cite: 1, 3].