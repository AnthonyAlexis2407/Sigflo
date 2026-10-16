### RF068: Superponer trazado de ruta y polígonos de paradas autorizadas en el mapa
- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Motor Cartográfico Web, Motor Espacial PostGIS[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá proveer controles de capas cartográficas para superponer sobre el mapa de monitoreo en tiempo real la polilínea del trazado del corredor interprovincial asignado a un bus y los polígonos circulares de sus paradas autorizadas con sus radios de tolerancia métricos, facilitando al operador verificar visualmente si una detención de la unidad ocurre dentro o fuera del área legalmente permitida[cite: 1, 3].
- **Precondiciones:**
  1. El mapa de monitoreo se encuentra activo (RF059)[cite: 1, 3].
  2. La ruta cuenta con trazado y paradas configuradas (RF036, RF043)[cite: 1, 3].
- **Datos de Entrada:**
  - Selección de un vehículo específico o activación de la casilla "Ver Capas de Rutas y Geocercas" en el menú de capas del mapa.
- **Datos de Salida:**
  - Capas vectoriales superpuestas en el mapa: polilínea de la carretera en color contrastante, buffer lateral de tolerancia y geocercas circulares de las paradas con etiquetas informativas[cite: 1, 3].
- **Flujo Principal:**
  1. El Coordinador selecciona un bus en el mapa o en el panel lateral[cite: 1, 3].
  2. Activa el interruptor "Mostrar Corredor y Geocercas de Ruta"[cite: 1, 3].
  3. El frontend consulta al backend las capas espaciales de la ruta activa asignada a dicho bus (`GET /api/v1/rutas/{id_ruta}/capas-espaciales`)[cite: 1, 3].
  4. El servidor retorna el paquete GeoJSON con la línea de la vía, el polígono del corredor de tolerancia (RF037) y los círculos de las paradas oficiales (RF047)[cite: 1, 3].
  5. El cliente web añade las capas vectoriales debajo del marcador del vehículo:
     - La carretera se dibuja en línea azul sólida[cite: 1, 3].
     - Las paradas autorizadas se dibujan como circunferencias verdes semitransparentes (ej. radio de 200 m)[cite: 1, 3].
  6. El operador comprueba visualmente la posición del bus respecto a las geocercas autorizadas[cite: 1, 3].
  7. Al deseleccionar la unidad o apagar el interruptor, las capas espaciales se remueven del lienzo para no sobrecargar la visualización general[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Visualización permanente de todas las rutas:* El operador activa el modo "Mapa Maestro de Corredores", mostrando simultáneamente todas las carreteras interprovinciales operadas por la empresa con colores diferenciados por origen y destino.
- **Excepciones:**
  - *3a. Unidad vehicular sin ruta activa asociada:* Si el bus se encuentra en tránsito de traslado a taller o sin despacho formal, el sistema emite el aviso: "La unidad no cuenta con un viaje o corredor asignado en este momento"[cite: 1, 3].
- **Postcondiciones:**
  - Verificación visual inmediata de la conformidad espacial del servicio de transporte[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-07: Los círculos de las paradas autorizadas deben dibujarse geodésicamente exactos considerando la curvatura del elipsoide para representar con fidelidad el radio métrico real configurado en terreno[cite: 1, 3].