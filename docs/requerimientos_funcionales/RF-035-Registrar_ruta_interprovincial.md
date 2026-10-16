### RF035: Registrar ruta interprovincial
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Espacial (PostGIS)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Administrador dar de alta en el sistema los corredores y rutas interprovinciales operadas formalmente por la empresa, capturando el terminal de origen, terminal de destino, nombre comercial de la ruta, distancia nominal en kilómetros y el tiempo estándar estimado de recorrido en condiciones normales de tráfico y topografía[cite: 1].
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `rutas:crear`.
  2. El código identificador de la ruta no debe existir previamente en el sistema.
- **Datos de Entrada:**
  - `codigo_ruta`: Cadena alfanumérica única (ej. "RUT-LIM-HYO-01"), obligatoria.
  - `nombre_ruta`: Cadena de texto descriptiva (ej. "Lima - Huancayo vía Carretera Central"), obligatoria[cite: 1].
  - `terminal_origen`: Cadena de texto con el nombre oficial del terminal de partida, obligatoria[cite: 1].
  - `terminal_destino`: Cadena de texto con el nombre oficial del terminal de llegada, obligatoria[cite: 1].
  - `distancia_estimada_km`: Decimal positivo representativo de los kilómetros de recorrido (ej. 298.5).
  - `tiempo_estimado_horas`: Decimal positivo indicando la duración nominal del itinerario (ej. 7.5).
- **Datos de Salida:**
  - `codigo_http`: Entero 201 Created.
  - `ruta_creada`: Objeto JSON con `id_ruta` (UUIDv4), código, nombres, estado ('ACTIVA') y marca temporal `fecha_creacion`.
- **Flujo Principal:**
  1. El Administrador accede al catálogo de rutas y presiona "Nueva Ruta Interprovincial".
  2. Diligencia los campos del formulario con los datos nominales del servicio.
  3. Presiona el botón "Guardar Ruta".
  4. El frontend envía una solicitud HTTP POST al endpoint `/api/v1/rutas`.
  5. El backend valida la estructura y formato de todos los campos obligatorios.
  6. Comprueba que el `codigo_ruta` sea único en la tabla `RUTA_ASIGNADA`.
  7. Inserta el registro en la base de datos con `estado = 'ACTIVA'` y geometría base nula (a la espera del trazado en RF036).
  8. Registra el evento en la bitácora de auditoría inmutable.
  9. Responde con código HTTP 201 Created y retorna la entidad recién creada.
- **Flujos Alternativos:**
  - *2a. Ruta de sentido inverso automático:* El Administrador activa la casilla "Crear también ruta inversa (Retorno)"; el sistema genera automáticamente un segundo registro permutando origen y destino con un código derivado (ej. "RUT-HYO-LIM-01").
- **Excepciones:**
  - *6a. Código de ruta duplicado:* El backend rechaza la transacción con HTTP 409 Conflict: "El código de ruta ya se encuentra registrado".
  - *5a. Tiempos o distancias negativas o en cero:* Se retorna HTTP 422 Unprocessable Entity indicando valores fuera de rango admisible.
- **Postcondiciones:**
  - La ruta queda registrada y lista para recibir su trazado vectorial (RF036) y sus paradas autorizadas (RF041).
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-01: El código de ruta debe mantener unicidad estricta y estar compuesto exclusivamente por caracteres alfanuméricos en mayúsculas y guiones.