### RF047: Visualizar mapa con el corredor y las paradas autorizadas configuradas
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema / Coordinador de Operaciones
- **Actores Secundarios:** Motor Cartográfico Web (Leaflet / Mapbox GL)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá renderizar en una vista cartográfica a pantalla completa la polilínea continua del trazado del corredor interprovincial, el polígono semitransparente del buffer de tolerancia lateral y los marcadores geográficos con sus círculos de geocerca correspondientes a cada una de las paradas autorizadas del trayecto.
- **Precondiciones:**
  1. El usuario tiene acceso a la vista de detalle de la ruta interprovincial.
- **Datos de Entrada:**
  - `id_ruta`: UUIDv4 de la ruta a representar.
- **Datos de Salida:**
  - Representación visual geoespacial de capas superpuestas en el lienzo del mapa.
- **Flujo Principal:**
  1. El usuario abre la ficha de una ruta y hace clic en la pestaña "Vista Satelital del Corredor".
  2. El frontend ejecuta una solicitud HTTP GET hacia `/api/v1/rutas/{id_ruta}/capas-espaciales`.
  3. El backend recupera de PostGIS la geometría de la ruta (`geometria_trazado`), el buffer del corredor (`poligono_corredor`) y las geometrías de las paradas autorizadas (`geocerca_poligono`), serializándolas en un objeto FeatureCollection de GeoJSON.
  4. El servidor responde con HTTP 200 OK conteniendo el paquete GeoJSON estructurado.
  5. El cliente web inicializa el mapa satelital y ajusta automáticamente la vista y zoom (*fitBounds*) para encuadrar la totalidad de la ruta.
  6. Dibuja la línea central de la carretera en color azul (#1976D2), el buffer lateral en color azul claro semitransparente (opacidad 0.2) y las paradas oficiales con iconos numerados según su secuencia de viaje.
  7. Al hacer clic sobre cualquier parada en el mapa, despliega un popup con: nombre, tipo, radio métrico y tiempo máximo permitido.
- **Flujos Alternativos:**
  - *6a. Conmutación de mapas base:* El usuario puede alternar la capa base entre vista satelital fotorrealista (para verificar accesos físicos) y mapa vectorial de carreteras (OpenStreetMap).
- **Excepciones:**
  - *3a. Ruta sin trazado vectorial configurado:* Si la ruta carece de geometría lineal, el frontend muestra un lienzo en blanco con un mensaje informativo: "Esta ruta no cuenta con trazado geográfico asignado. Cargue un archivo GeoJSON en la configuración".
- **Postcondiciones:**
  - Visualización operativa completa del corredor para tareas de planificación y auditoría de control.
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-07: Las capas vectoriales GeoJSON deben optimizarse comprimiendo las coordenadas a un máximo de 6 decimales para reducir el peso de la transferencia de red por debajo de 500 KB por corredor.