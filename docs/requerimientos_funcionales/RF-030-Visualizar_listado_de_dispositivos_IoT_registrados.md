### RF030: Visualizar listado de dispositivos IoT registrados y su estado de enlace

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Soporte Técnico
- **Actores Secundarios:** Base de Datos Transaccional, Servidor de Estado / Broker MQTT[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá presentar un panel de control consolidado con todos los dispositivos IoT registrados en la empresa, exhibiendo su identificador de serie, dirección MAC, versión de firmware, unidad vehicular asignada, último latido de vida (*ping/keep-alive*), nivel de señal celular (RSSI) y su estado de conectividad en tiempo real ('ONLINE', 'OFFLINE', 'SINCRONIZANDO')[cite: 1].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de supervisión de hardware.
- **Datos de Entrada:**
  - Parámetros en URL: `page`, `limit`, `estado_conexion` ('ONLINE', 'OFFLINE', 'SINCRONIZANDO'), `modelo_hardware`.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo estructurado de dispositivos conteniendo:
    - `id_dispositivo`: UUIDv4[cite: 1].
    - `numero_serie`: String.
    - `mac_address`: String[cite: 1].
    - `modelo_hardware`: String.
    - `version_firmware`: String[cite: 1].
    - `unidad_asignada`: Objeto con `id_unidad` y `placa` (o null si está libre)[cite: 1].
    - `estado_conexion`: String ('ONLINE', 'OFFLINE', 'SINCRONIZANDO')[cite: 1].
    - `ultimo_contacto`: Timestamp ISO 8601.
    - `nivel_senal_dbm`: Entero representativo de la potencia celular recibida.
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El usuario accede a "Hardware Telemétrico" en el menú de configuración técnica.
  2. El frontend ejecuta una petición HTTP GET a `/api/v1/iot/dispositivos`.
  3. El backend verifica en la base de datos la lista paginada de dispositivos[cite: 1].
  4. Para cada dispositivo, consulta en Redis el estado de presencia activo reportado por los eventos de conexión del broker MQTT.
  5. Consolida la información cruzada y retorna la estructura JSON con HTTP 200 OK.
  6. La interfaz renderiza la tabla con indicadores luminosos: Verde para unidades que han transmitido en los últimos 15 segundos, Amarillo para dispositivos en ráfaga de sincronización y Rojo para módulos sin reporte[cite: 1].
- **Flujos Alternativos:**
  - *2a. Actualización reactiva por WebSocket:* La vista web mantiene abierto un canal WebSocket que actualiza dinámicamente el estado 'ONLINE'/'OFFLINE' de cada fila conforme el broker despacha eventos de desconexión sin necesidad de recargar la página.
- **Excepciones:**
  - *4a. Desincronización del broker:* Si el servicio no puede contactar al broker, presenta el estado histórico de la base de datos añadiendo una etiqueta de advertencia técnica: "Estado en vivo no disponible".
- **Postcondiciones:**
  - Visualización del estado del hardware sin impacto transaccional.
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-05: Se considerará en estado 'OFFLINE' a todo dispositivo que no haya emitido una trama telemétrica ni un mensaje de keep-alive en un lapso continuo superior a 60 segundos[cite: 1].