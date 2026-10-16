### RF041: Registrar parada autorizada asociada a una ruta
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Espacial (PostGIS)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir dar de alta puntos oficiales de control y detención legal asociados a una ruta interprovincial específica (tales como terminales de origen/destino, agencias de escala comercial autorizadas por el MTC, peajes y puntos de control técnico), asignándoles un nombre descriptivo, tipo de parada y secuencia de orden dentro del trayecto.
- **Precondiciones:**
  1. La ruta interprovincial existe y se encuentra en estado 'ACTIVA' (RF035).
  2. El Administrador cuenta con sesión válida y permiso `rutas:configurar_paradas`.
- **Datos de Entrada:**
  - `id_ruta`: UUIDv4 de la ruta a la cual pertenecerá la parada.
  - `nombre_parada`: Cadena de texto descriptiva (ej. "Peaje Corcona", "Agencia La Oroya"), obligatoria.
  - `tipo_parada`: Enumerador ('TERMINAL_ORIGEN', 'TERMINAL_DESTINO', 'ESCALA_COMERCIAL', 'PEAJE_TECNICO'), obligatorio.
  - `orden_secuencia`: Entero positivo indicando el orden correlativo de la parada a lo largo del viaje (1, 2, 3...), obligatorio.
  - `latitud`: Decimal entre -90.0 y 90.0 en WGS84 (RF042).
  - `longitud`: Decimal entre -180.0 y 180.0 en WGS84 (RF042).
  - `radio_tolerancia_metros`: Entero positivo (RF043).
  - `tiempo_maximo_minutos`: Entero positivo (RF044).
- **Datos de Salida:**
  - `codigo_http`: Entero 201 Created.
  - `parada_creada`: Objeto JSON con `id_parada` (UUIDv4), nombre, tipo, secuencia, coordenadas y geocerca poligonal generada.
- **Flujo Principal:**
  1. El Administrador abre la vista de configuración de una ruta y selecciona "Agregar Parada Autorizada".
  2. Completa los campos descriptivos, selecciona el tipo y define su posición en la secuencia del viaje.
  3. Establece las coordenadas y radios correspondientes (mediante RF042, RF043 y RF044).
  4. Presiona "Guardar Parada".
  5. El frontend despacha una solicitud HTTP POST hacia `/api/v1/rutas/{id_ruta}/paradas`.
  6. El backend valida la consistencia de los datos y comprueba que no se duplique el número de `orden_secuencia` en la misma ruta.
  7. Construye el punto geográfico mediante `ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)` y genera su geocerca circular (`ST_Buffer`).
  8. Inserta el registro en la tabla `PARADA_RUTA`.
  9. Registra el evento en la bitácora de auditoría.
  10. El servidor responde con código HTTP 201 Created y los datos de la parada.
- **Flujos Alternativos:**
  - *6a. Reordenamiento automático de secuencia:* Si el usuario inserta una parada con una secuencia intermedia ya ocupada (ej. secuencia 3 existiendo ya 1, 2, 3 y 4), el sistema renumera automáticamente hacia arriba las paradas posteriores para mantener la coherencia cronológica del viaje.
- **Excepciones:**
  - *6b. Duplicidad de terminales:* Si se intenta registrar un segundo 'TERMINAL_ORIGEN' o 'TERMINAL_DESTINO' en la misma ruta, el sistema retorna HTTP 409 Conflict: "La ruta ya cuenta con un terminal de origen/destino asignado".
- **Postcondiciones:**
  - La parada queda incorporada formalmente en la ruta para la fiscalización espacial de paradas planificadas (RF072).
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-06: Toda ruta interprovincial debe tener configurado de forma obligatoria exactamente un 'TERMINAL_ORIGEN' (secuencia 1) y un 'TERMINAL_DESTINO' (última secuencia).