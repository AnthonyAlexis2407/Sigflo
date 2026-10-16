### RF037: Definir ancho del corredor de tolerancia de la ruta en metros
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Motor Espacial PostGIS
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir parametrizar y calcular el área de tolerancia lateral (buffer geográfico) alrededor del eje de la polilínea de la carretera (por ejemplo, 150 metros a cada lado de la vía), generando un polígono espacial cerrado mediante la función `ST_Buffer` que servirá como frontera virtual para la detección de salidas y abandonos no autorizados de la ruta comercial[cite: 1].
- **Precondiciones:**
  1. La ruta seleccionada cuenta con un trazado lineal persistido (RF036).
- **Datos de Entrada:**
  - `id_ruta`: UUIDv4 de la ruta interprovincial.
  - `ancho_tolerancia_metros`: Número entero positivo entre 50 y 500 metros (predeterminado: 150 metros).
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `corredor`: Objeto JSON con `id_ruta`, `ancho_metros` y el polígono GeoJSON resultante del buffer.
- **Flujo Principal:**
  1. El Administrador accede a la configuración espacial de la ruta.
  2. Ajusta el valor del campo "Margen de Tolerancia de Corredor" (ej. 200 metros) y presiona "Recalcular Corredor".
  3. El frontend envía una solicitud HTTP PUT a `/api/v1/rutas/{id_ruta}/tolerancia-corredor` con el valor numérico.
  4. El backend valida que el valor se encuentre en el rango permitido (50 a 500 m).
  5. Ejecuta en PostgreSQL la función espacial transformando a geography para cálculo métrico real:
     `UPDATE RUTA_ASIGNADA SET`
     `ancho_tolerancia_metros = :ancho,`
     `poligono_corredor = ST_Transform(ST_Buffer(ST_Transform(geometria_trazado, 3857), :ancho), 4326)`
     `WHERE id_ruta = :id_ruta`.
  6. Se actualiza el polígono espacial en la columna `poligono_corredor`.
  7. Se registra el cambio en la bitácora de auditoría.
  8. El backend responde con HTTP 200 OK y la geometría del polígono para su previsualización en el mapa interactivo.
- **Flujos Alternativos:**
  - *2a. Margen diferenciado por tramos urbanos/carretera:* El Administrador puede ingresar tolerancias variables según el sector (menor margen en tramos de ciudad, mayor margen en carreteras abiertas de montaña).
- **Excepciones:**
  - *4a. Ancho fuera de límites operativos:* Si se ingresa un valor menor a 50 m (que causaría falsos positivos por deriva GPS) o mayor a 500 m (que inutiliza la fiscalización), el sistema retorna HTTP 422 Unprocessable Entity.
- **Postcondiciones:**
  - Queda generado el polígono envolvente que el motor de reglas espaciales utilizará en tiempo real para fiscalizar desviaciones del recorrido (RF076)[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-03: El cálculo métrico del buffer debe ejecutarse sobre proyecciones que preserven distancias métricas locales (como UTM zona 18S EPSG:32718 o Pseudo-Mercator EPSG:3857) antes de reconvertirse a WGS84 para evitar deformaciones geodésicas en tramos de altura[cite: 1].