### RF111: Registrar centro mecánico / taller autorizado
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Espacial (PostGIS)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un catálogo georreferenciado donde el Administrador registre los centros de mantenimiento y talleres autorizados (tanto talleres principales propios en terminales como talleres externos homologados por convenio en ciudades intermedias a lo largo de las carreteras interprovinciales), capturando su ubicación geográfica exacta, horarios de atención, teléfonos de guardia y especialidades técnicas mecánicas[cite: 1, 3].
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `talleres:crear`.
- **Datos de Entrada:**
  - `nombre_taller`: Cadena de texto descriptiva (ej. "Taller Autorizado San Mateo - Km 92"), obligatoria[cite: 1, 3].
  - `tipo_taller`: Enumerador ('TALLER_PROPIO_CENTRAL', 'TALLER_CONVENIO_EXTERNO', 'CUADRILLA_MOVIL_AUXILIO'), obligatorio[cite: 1].
  - `direccion_referencia`: Texto con la dirección o kilómetro de la carretera, obligatorio.
  - `latitud`, `longitud`: Coordenadas geográficas WGS84 del taller (RF042)[cite: 1, 3].
  - `telefono_contacto`: Cadena de 9 dígitos del jefe de taller de turno, obligatoria[cite: 1, 3].
  - `horario_atencion`: Cadena (ej. "24 Horas" o "Lunes a Domingo 06:00 - 22:00").
  - `capacidad_bahias`: Entero positivo (número de ómnibus que pueden atenderse simultáneamente)[cite: 1, 3].
  - `especialidades`: Arreglo de especialidades cubiertas (`['MOTOR_DIESEL', 'SISTEMA_FRENOS', 'TRANSMISION', 'SISTEMA_ELECTRICO', 'SUSPENSION_RODAMIENTOS']`)[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 201 Created.
  - `taller_creado`: Objeto JSON con `id_taller` (UUIDv4), nombre, especialidades, punto espacial `ST_Point` y estado ('ACTIVO')[cite: 1, 3].
- **Flujo Principal:**
  1. El Administrador accede a "Gestión de Talleres y Centros de Auxilio" y presiona "Nuevo Taller Autorizado"[cite: 1, 3].
  2. Diligencia los datos de razón social, teléfonos de emergencia y capacidad[cite: 1, 3].
  3. Marca en el mapa satelital la ubicación de la bahía o fosa de atención (RF042)[cite: 1, 3].
  4. Selecciona en una lista de casillas las especialidades técnicas que el taller está calificado para atender[cite: 1, 3].
  5. Presiona "Guardar Centro Mecánico".
  6. El frontend envía una solicitud HTTP POST hacia `/api/v1/talleres`[cite: 1, 3].
  7. El backend valida los campos y comprueba la consistencia de las coordenadas geográficas[cite: 1, 3].
  8. Inserta el registro en la tabla `CENTRO_MECANICO` persistiendo la geometría espacial mediante `ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)`[cite: 1, 3].
  9. Registra el evento en la bitácora de auditoría.
  10. El servidor responde con HTTP 201 Created y retorna la ficha del taller[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Registro de cuadrilla móvil de auxilio:* Si se registra un vehículo de rescate móvil (camioneta de auxilio en carretera), el Administrador selecciona el tipo 'CUADRILLA_MOVIL_AUXILIO' y las coordenadas geográficas se actualizarán dinámicamente mediante el GPS embarcado en la camioneta.
- **Excepciones:**
  - *7a. Coordenada inválida o fuera del país:* Si las coordenadas no corresponden a territorio nacional, se retorna HTTP 422 Unprocessable Entity indicando error de ubicación geográfica[cite: 1, 3].
- **Postcondiciones:**
  - El taller queda incorporado en el inventario geoespacial para el algoritmo de cálculo de proximidad ante emergencias mecánicas (RF115)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-02: Todo centro mecánico registrado por convenio debe contar obligatoriamente con al menos un número telefónico de guardia disponible las 24 horas del día para emergencias en carretera[cite: 1, 3].