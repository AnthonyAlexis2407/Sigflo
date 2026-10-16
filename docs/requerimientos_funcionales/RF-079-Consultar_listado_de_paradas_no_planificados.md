### RF079: Consultar listado de paradas no planificadas pendientes de validación
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Coordinador de Operaciones / Supervisor de Flota
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer una bandeja de gestión y fiscalización que consulte y liste en formato de tabla interactiva todas las paradas no planificadas ocurridas durante el turno o rango de fechas seleccionado que se encuentren pendientes de revisión o justificación por parte de los conductores, ordenándolas por severidad y tiempo de inmovilidad[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de fiscalización operativa (`operaciones:fiscalizar`)[cite: 1, 3].
- **Datos de Entrada:**
  - Parámetros de consulta en URL: `page`, `limit`, `estado_justificacion` ('PENDIENTE_JUSTIFICACION', 'JUSTIFICADO_POR_CONDUCTOR')[cite: 1, 3], `id_ruta` (opcional), `fecha` (opcional).
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo estructurado de detenciones con:
    - `id_evento_parada`: UUIDv4[cite: 1, 3].
    - `placa_unidad`: String[cite: 1, 3].
    - `conductor_nombre`: String[cite: 1, 3].
    - `hora_inicio`: Timestamp ISO 8601[cite: 1, 3].
    - `tiempo_detenido_minutos`: Entero o decimal[cite: 1, 3].
    - `ubicacion_referencia`: Texto con kilómetro o localidad más cercana[cite: 1, 3].
    - `estado_justificacion`: String ('PENDIENTE', 'RECIBIDA')[cite: 1, 3].
    - `motivo_declarado`: Texto preliminar si el conductor ya envió el formulario (o null)[cite: 1, 3].
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El Coordinador accede a la pestaña "Fiscalización de Paradas" en el panel de control[cite: 1, 3].
  2. El frontend ejecuta una solicitud HTTP GET hacia `/api/v1/operaciones/paradas-no-planificadas?estado_validacion=PENDIENTE`[cite: 1, 3].
  3. El backend consulta la tabla `EVENTO_PARADA` uniendo con `UNIDAD_VEHICULAR`, `USUARIO` (conductor) y `RUTA_ASIGNADA`[cite: 1, 3].
  4. Filtra exclusivamente los eventos con `tipo_evento = 'NO_PLANIFICADA'` y `estado_validacion = 'PENDIENTE_REVISION'`[cite: 1, 3].
  5. Ordena los resultados situando en primer lugar las detenciones más prolongadas y recientes (`ORDER BY tiempo_detenido_seg DESC, hora_inicio DESC`)[cite: 1, 3].
  6. Devuelve la lista en formato JSON estructurado con código HTTP 200 OK.
  7. El cliente web dibuja la tabla de trabajo, resaltando con badges amarillos aquellas paradas donde el conductor ya envió su justificación y con badges rojos aquellas donde aún no se recibe respuesta de cabina[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Acceso directo desde alerta de mapa:* Al hacer clic sobre una parada en el mapa (RF078), el sistema preselecciona automáticamente esa fila en la bandeja de trabajo abriendo su modal de validación (RF080)[cite: 1, 3].
- **Excepciones:**
  - *3a. Base de datos no disponible:* Retorna HTTP 500 con log de error en el servidor.
- **Postcondiciones:**
  - Centralización de todas las irregularidades de ruta para su resolución administrativa formal[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-08: Toda parada no planificada registrada durante un turno debe ser obligatoriamente revisada, validada o sancionada por el Coordinador de turno antes del cierre formal de la hoja de ruta del servicio.