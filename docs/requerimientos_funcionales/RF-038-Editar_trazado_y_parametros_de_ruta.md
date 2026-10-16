### RF038: Editar trazado y parámetros de una ruta interprovincial
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Motor Espacial PostGIS, Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir la actualización de los nombres, distancias proyectadas o la modificación del trazado geométrico de un corredor interprovincial ante aperturas de variantes viales, obras de mantenimiento del MTC o desvíos permanentes en la carretera, recalculando automáticamente el polígono del corredor de tolerancia.
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permisos de edición de rutas (`rutas:editar`).
  2. La ruta a editar existe en el sistema.
- **Datos de Entrada:**
  - `id_ruta`: UUIDv4 de la ruta (en la ruta URL).
  - Campos a modificar: `nombre_ruta`, `distancia_estimada_km`, `tiempo_estimado_horas`, nuevo archivo GeoJSON de trazado (opcional), `motivo_modificacion` (Texto obligatorio).
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `ruta_actualizada`: Objeto JSON con los atributos actualizados y marca temporal `fecha_modificacion`.
- **Flujo Principal:**
  1. El Administrador abre la ficha de la ruta y modifica los campos deseados o reemplaza el archivo vectorial del trazado.
  2. Ingresa la justificación técnica de la modificación y pulsa "Actualizar Ruta".
  3. El frontend emite una solicitud HTTP PUT hacia `/api/v1/rutas/{id_ruta}`.
  4. El backend valida los datos de entrada y la justificación.
  5. Si se actualizó el trazado lineal, ejecuta nuevamente la validación espacial (RF036) y recalcula el polígono de tolerancia (RF037).
  6. Actualiza el registro en la tabla `RUTA_ASIGNADA` y registra la versión histórica del trazado anterior en la tabla `HISTORICO_TRAZADO_RUTA`.
  7. Asienta la auditoría de la modificación.
  8. Responde con código HTTP 200 OK.
- **Flujos Alternativos:**
  - *5a. Edición de atributos sin alterar geometría:* Si solo se modifican nombres o tiempos estimados, el backend actualiza los campos alfanuméricos omitiendo los cálculos espaciales pesados.
- **Excepciones:**
  - *4a. Ruta con viajes actualmente en tránsito:* Si existen unidades vehiculares con estado `EN_RUTA` asignadas a esta ruta al momento de solicitar el cambio de trazado, el sistema emite una advertencia: "Existen unidades en tránsito. La nueva geometría se aplicará únicamente a los viajes que se despachen a partir de este momento".
- **Postcondiciones:**
  - La ruta actualiza sus parámetros y las futuras fiscalizaciones en tiempo real evaluarán el nuevo trazado.
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-04: Todo cambio en el trazado geográfico de una ruta debe versionarse en el histórico para permitir peritajes retrospectivos de viajes realizados con la geometría previa.