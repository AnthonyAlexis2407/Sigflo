### RF016: Acceder al detalle de una unidad vehicular para ver su ficha técnica
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Administrador, Coordinador de Operaciones, Jefe de Taller
- **Actores Secundarios:** Base de Datos Transaccional, Base de Datos de Series Temporales[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá consolidar y presentar la vista detallada e integral (Visión 360°) de un vehículo en particular, estructurando en pestañas su información de fabricación, historial telemétrico de kilometraje, dispositivo IoT asociado, bitácora de intervenciones mecánicas pasadas y conductor asignado[cite: 1].
- **Precondiciones:**
  1. El usuario cuenta con sesión activa y permisos de consulta de flota.
  2. El identificador del vehículo corresponde a un registro existente[cite: 1].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo (en la ruta URL)[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `detalle_vehicular`: Objeto JSON integral con:
    - Datos generales (Placa, VIN, Marca, Modelo, Año, Carrocería, Ejes, Asientos, Capacidad Combustible)[cite: 1].
    - Odómetro (Kilometraje actual, fecha de última actualización telemétrica).
    - Estado telemétrico (ID dispositivo IoT, MAC, versión firmware, estado de enlace)[cite: 1].
    - Resumen de mantenimiento (Total de OTs ejecutadas, última intervención en taller, costo acumulado en repuestos)[cite: 1].
    - Salud predictiva (Último RUL calculado en horas, probabilidad de falla actual)[cite: 1].
- **Flujo Principal:**
  1. El usuario hace clic sobre la placa de un vehículo en cualquier tabla o mapa del sistema[cite: 1].
  2. El frontend navega a la ruta `/flota/unidades/{id_unidad}` y despacha una solicitud HTTP GET hacia `/api/v1/flota/unidades/{id_unidad}/detalle`.
  3. El backend verifica la existencia del ID en la base de datos[cite: 1].
  4. Ejecuta consultas concurrentes para ensamblar: ficha técnica[cite: 1], dispositivo IoT activo[cite: 1], últimas 5 órdenes de trabajo[cite: 1] y última predicción de ML calculada[cite: 1].
  5. Agrupa los resultados en un único DTO (Data Transfer Object) estructurado.
  6. Responde al frontend con código HTTP 200 OK.
  7. La interfaz web renderiza la vista detallada organizada en pestañas interactivas.
- **Flujos Alternativos:**
  - *4a. Vehículo sin dispositivo IoT asignado:* Si la unidad no posee hardware emparejado, la sección telemétrica muestra un banner informativo con el botón "Emparejar Dispositivo IoT" (RF027)[cite: 1].
- **Excepciones:**
  - *3a. Unidad no localizada:* Si el identificador no existe, se retorna HTTP 404 Not Found con el mensaje: "La unidad vehicular solicitada no se encuentra registrada".
- **Postcondiciones:**
  - Visualización completa del activo sin alteración de datos.
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-04: El acceso a la pestaña de costos históricos de mantenimiento dentro de la ficha del bus estará restringido a usuarios con roles Administrador y Jefe de Taller, ocultándose para el Coordinador de Operaciones.