### RF043: Definir radio de tolerancia en metros para la geocerca de la parada
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Motor Espacial PostGIS
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir configurar el radio de cobertura geográfico circular en metros (entre 50 y 500 metros) alrededor del centroide de cada parada autorizada, dibujando visualmente la geocerca semitransparente sobre el mapa interactivo y calculando el polígono espacial que delimitará el área donde una detención del bus será clasificada como legal y programada.
- **Precondiciones:**
  1. Las coordenadas del punto central de la parada se encuentran definidas (RF042).
- **Datos de Entrada:**
  - `radio_tolerancia_metros`: Entero positivo entre 50 y 500 metros (predeterminado: 200 m para terminales grandes, 100 m para peajes).
- **Datos de Salida:**
  - `geocerca_poligono`: Círculo interactivo renderizado sobre el mapa del cliente y polígono espacial `ST_Polygon` generado en el backend.
- **Flujo Principal:**
  1. El Administrador introduce el valor numérico en metros en el campo "Radio de Geocerca" o desplaza una barra deslizadora (*slider*).
  2. El mapa frontend actualiza de inmediato la visualización de un círculo SVG dinámico centrado en las coordenadas de la parada con el radio indicado.
  3. El Administrador verifica que la circunferencia cubra la totalidad de los andenes del terminal o la calzada del peaje sin invadir vías públicas aledañas no autorizadas.
  4. Al guardar la parada (RF041), el backend recibe el valor de `radio_tolerancia_metros`.
  5. En base de datos, PostGIS calcula la geometría de la geocerca mediante:
     `geocerca_poligono = ST_Transform(ST_Buffer(ST_Transform(ST_SetSRID(ST_MakePoint(lon, lat), 4326), 3857), radio_tolerancia_metros), 4326)`.
  6. El polígono generado queda almacenado de forma indexada en la columna `geocerca_poligono` de la tabla `PARADA_RUTA`.
- **Flujos Alternativos:**
  - *2a. Ajuste de radio mediante control en mapa:* El Administrador redimensiona la geocerca arrastrando el borde exterior del círculo en el mapa con el puntero; el sistema actualiza automáticamente el campo numérico de metros en el formulario.
- **Excepciones:**
  - *1a. Radio fuera de rango:* Si se ingresa un valor menor a 50 metros (demasiado restrictivo para precisión de buses) o mayor a 500 metros, el sistema valida y rechaza el envío con HTTP 422 Unprocessable Entity.
- **Postcondiciones:**
  - Generación de la superficie espacial que el motor evaluará en RF072 para descartar falsas alarmas de paradas no autorizadas.
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-08: El radio de la geocerca debe adaptarse a la escala de la infraestructura física: terminales terrestres masivos tendrán radios de 150 a 300 m; peajes o paraderos rurales no deberán superar los 100 m.