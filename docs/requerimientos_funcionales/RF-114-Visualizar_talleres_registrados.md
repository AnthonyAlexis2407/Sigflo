### RF114: Visualizar listado de talleres registrados
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Coordinador de Operaciones / Jefe de Taller / Administrador[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá consultar y desplegar en una vista combinada de tabla y mapa interactivo la totalidad de los talleres propios y por convenio registrados en la organización, exponiendo su razón social, teléfono de guardia, capacidad, estado y distribución espacial a lo largo de las carreteras del país[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de consulta de talleres (`talleres:listar`).
- **Datos de Entrada:**
  - Parámetros de consulta en URL: `page`, `limit`, `estado` ('ACTIVO', 'INACTIVO', opcional)[cite: 1, 3], `especialidad` (opcional)[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo estructurado de talleres conteniendo:
    - `id_taller`: UUIDv4[cite: 1, 3].
    - `nombre_taller`: String[cite: 1, 3].
    - `tipo_taller`: String[cite: 1].
    - `telefono_contacto`: String[cite: 1, 3].
    - `horario`: String.
    - `especialidades`: Arreglo de strings[cite: 1, 3].
    - `capacidad_bahias`: Integer[cite: 1, 3].
    - `latitud`, `longitud`: Float[cite: 1, 3].
    - `estado`: String ('ACTIVO', 'INACTIVO')[cite: 1, 3].
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El usuario hace clic en "Red de Talleres de Auxilio" en el menú de mantenimiento[cite: 1, 3].
  2. El frontend despacha una solicitud HTTP GET a `/api/v1/talleres`[cite: 1, 3].
  3. El backend valida los parámetros y ejecuta la consulta SQL en la tabla `CENTRO_MECANICO` aplicando paginación e índices espaciales[cite: 1, 3].
  4. Resuelve el conteo total de locales registrados.
  5. Retorna la estructura JSON con código HTTP 200 OK.
  6. La interfaz web renderiza en la mitad izquierda de la pantalla la tabla paginada y en la mitad derecha un mapa interactivo con marcadores de llave mecánica ubicando cada taller en las carreteras interprovinciales[cite: 1, 3].
  7. Al hacer clic sobre cualquier taller en la lista o en el mapa, se despliega su ficha rápida con teléfonos y especialidades[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Filtrado por especialidad:* El usuario selecciona "Solo talleres con capacidad de Motor Diésel pesado"; el mapa y la tabla se actualizan mostrando exclusivamente los locales certificados en dicha especialidad[cite: 1, 3].
- **Excepciones:**
  - *3a. Base de datos no disponible:* Retorna HTTP 500 con log de error.
- **Postcondiciones:**
  - Visibilidad completa de la red de auxilio mecánico para soporte logístico de la flota[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-08: La lista de talleres debe precargarse en la memoria caché del navegador de los operadores para permitir consultas instantáneas sin latencia durante la gestión de emergencias mecánicas críticas en vivo.