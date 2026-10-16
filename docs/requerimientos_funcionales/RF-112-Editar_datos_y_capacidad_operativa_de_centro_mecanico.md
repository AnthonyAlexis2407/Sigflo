### RF112: Editar datos y capacidad operativa de un centro mecánico
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir la actualización de los teléfonos de contacto, horarios de guardia, capacidad de atención en bahías o la incorporación de nuevas especialidades mecánicas en la ficha de un taller registrado, manteniendo la información de contacto actualizada para las contingencias de ruta[cite: 1, 3].
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `talleres:editar`.
  2. El centro mecánico existe en el catálogo[cite: 1, 3].
- **Datos de Entrada:**
  - `id_taller`: UUIDv4 del centro mecánico (en URL)[cite: 1, 3].
  - Campos a modificar: `telefono_contacto`, `capacidad_bahias`, `horario_atencion`, `especialidades`, `observaciones`[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `taller_actualizado`: Objeto JSON con los atributos actualizados y marca temporal `fecha_modificacion`.
- **Flujo Principal:**
  1. El Administrador abre la ficha del taller y pulsa "Editar Centro Mecánico"[cite: 1, 3].
  2. Modifica los campos pertinentes en el formulario (ej. actualiza el teléfono del nuevo jefe de guardia de taller)[cite: 1, 3].
  3. Presiona "Guardar Cambios".
  4. El frontend envía una solicitud HTTP PUT hacia `/api/v1/talleres/{id_taller}`.
  5. El backend valida los campos y ejecuta la sentencia SQL de actualización en la tabla `CENTRO_MECANICO`[cite: 1, 3].
  6. Asienta el registro en la auditoría del sistema.
  7. Responde con código HTTP 200 OK.
- **Flujos Alternativos:**
  - *2a. Actualización de coordenadas por reubicación de local:* Si el taller se traslada físicamente de kilómetro en la carretera, el Administrador puede reubicar el marcador en el mapa satelital, actualizándose la columna geométrica en PostGIS[cite: 1, 3].
- **Excepciones:**
  - *5a. Taller inexistente:* Retorna HTTP 404 Not Found.
- **Postcondiciones:**
  - Los nuevos canales de contacto y capacidades quedan disponibles de inmediato para el Centro de Control ante derivaciones de emergencia[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-03: La capacidad de bahías de atención simultánea debe ser un entero positivo entre 1 y 20 ómnibus[cite: 1, 3].