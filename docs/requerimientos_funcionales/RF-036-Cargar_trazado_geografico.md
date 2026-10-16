### RF036: Cargar trazado geográfico del corredor interprovincial (GeoJSON / polilínea)
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Motor Espacial PostGIS, Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Administrador asociar la geometría espacial real de la carretera autorizada a una ruta previamente registrada, mediante la carga de un archivo vectorial en formato estándar GeoJSON (o formato vectorial KML/GPX) o el trazado sobre el mapa interactivo, transformando y persistiendo la polilínea como un objeto `ST_LineString` en el sistema de referencia espacial WGS84 (EPSG:4326).
- **Precondiciones:**
  1. La ruta interprovincial existe en el sistema (RF035).
  2. El Administrador cuenta con el permiso `rutas:configurar_geometria`.
- **Datos de Entrada:**
  - `id_ruta`: UUIDv4 de la ruta interprovincial.
  - `archivo_geometria`: Archivo en formato `.geojson`, `.kml` o `.gpx` con peso máximo de 10 MB, conteniendo una o más geometrías lineales.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `geometria_procesada`: Objeto JSON con `id_ruta`, número total de vértices GPS que componen la vía, longitud calculada en kilómetros mediante funciones geodésicas (`ST_LengthSpheroid`) y estado de validación topológica.
- **Flujo Principal:**
  1. El Administrador abre la ficha de la ruta y accede a la pestaña "Trazado Cartográfico".
  2. Selecciona "Cargar Trazado GeoJSON" y sube el archivo desde su estación de trabajo.
  3. El frontend valida localmente que el archivo contenga una estructura JSON válida y lo envía mediante HTTP POST multipart/form-data al endpoint `/api/v1/rutas/{id_ruta}/trazado`.
  4. El backend extrae las coordenadas vectoriales y valida que la geometría corresponda a un tipo `LineString` o `MultiLineString`.
  5. Ejecuta la función de validación espacial de PostGIS `ST_IsValid(geom)` para certificar que no existan bucles o auto-intersecciones corruptas.
  6. Simplifica ligeramente la polilínea si contiene redundancia excesiva mediante `ST_DouglasPeucker` preservando una precisión de 5 metros.
  7. Almacena la geometría en la columna `geometria_trazado` (tipo `GEOMETRY(LineString, 4326)`) de la tabla `RUTA_ASIGNADA`.
  8. Calcula la longitud espacial exacta de la carretera y actualiza el campo `distancia_calculada_km`.
  9. Registra la auditoría del cambio y responde con HTTP 200 OK y el GeoJSON normalizado para renderizado inmediato en el mapa del cliente.
- **Flujos Alternativos:**
  - *2a. Digitalización manual sobre mapa:* En lugar de subir un archivo, el Administrador utiliza la herramienta de dibujo poligonal integrada en Leaflet/Mapbox sobre la interfaz para marcar manualmente el eje de la vía punto por punto.
- **Excepciones:**
  - *4a. Archivo corrupto o no espacial:* Si el documento no cumple el estándar RFC 7946 GeoJSON, se retorna HTTP 400 Bad Request: "El archivo cargado no contiene una geometría GeoJSON válida".
  - *5a. Geometría topológicamente inválida:* Si la polilínea presenta anomalías de cálculo en PostGIS, se retorna HTTP 422 Unprocessable Entity detallando el error geométrico.
- **Postcondiciones:**
  - La ruta cuenta con su representación vectorial persistida, permitiendo la generación del buffer del corredor (RF037) y la fiscalización de desvíos en ruta (RF076)[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-02: Las coordenadas vectoriales de la ruta deben encontrarse obligatoriamente dentro de los límites de la República del Perú (Latitudes entre 0.0° y -18.5°, Longitudes entre -68.5° y -81.5°).