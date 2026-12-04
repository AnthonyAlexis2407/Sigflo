### RF031: Buscar dispositivos IoT por MAC, serie o vehículo asignado

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Soporte Técnico
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Baja (Could)
- **Descripción Detallada:** El sistema deberá permitir la localización rápida de módulos telemétricos en la consola técnica mediante coincidencias de texto parcial o exacto sobre la dirección MAC, número de serie o la placa del bus vehicular al cual se encuentra emparejado[cite: 1].
- **Precondiciones:**
  1. El usuario cuenta con sesión activa y permisos de consulta técnica.
- **Datos de Entrada:**
  - `q`: Cadena de búsqueda alfanumérica (ej. "00:1B", "ESP32", "T6C-964")[cite: 1].
  - Paginación: `page` y `limit`.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo de dispositivos IoT que coinciden con el criterio de búsqueda.
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El técnico ingresa el término de búsqueda en la caja de texto del módulo de hardware.
  2. El frontend despacha una solicitud HTTP GET hacia `/api/v1/iot/dispositivos?q={q}`.
  3. El backend sanitiza la cadena y construye la consulta SQL:
     `SELECT d.*, u.placa FROM DISPOSITIVO_IOT d`
     `LEFT JOIN UNIDAD_VEHICULAR u ON d.id_unidad = u.id_unidad`
     `WHERE (d.mac_address ILIKE :q OR d.numero_serie ILIKE :q OR u.placa ILIKE :q)`[cite: 1].
  4. Ejecuta la consulta aplicando paginación indexada.
  5. Retorna la colección resultante con HTTP 200 OK.
  6. La interfaz repinta la tabla con las coincidencias encontradas.
- **Flujos Alternativos:**
  - *1a. Búsqueda por escaneo de código QR:* El técnico utiliza la cámara del smartphone en la app web para escanear el código QR grabado en el chasis del módulo IoT, el cual inyecta automáticamente el número de serie en la caja de búsqueda.
- **Excepciones:**
  - *5a. Cero coincidencias:* Retorna `data: []` con HTTP 200 OK y mensaje: "No se encontraron dispositivos que coincidan con el criterio".
- **Postcondiciones:**
  - Operación idempotente de solo lectura.
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-05: La búsqueda por texto debe ignorar mayúsculas, minúsculas y omitir guiones o dos puntos para facilitar la localización de direcciones MAC independientemente del formato de entrada.