### RF042: Definir coordenadas geográficas (latitud, longitud) de la parada autorizada
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Motor Cartográfico (Cliente Web)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un mecanismo intuitivo y de alta precisión para capturar la coordenada espacial central de una parada autorizada, permitiendo al Administrador hacer clic directamente sobre el mapa interactivo satelital o ingresar manualmente los valores numéricos decimales en el sistema geodésico WGS84 con precisión mínima de seis decimales (resolución submétrica).
- **Precondiciones:**
  1. Formulario de alta o edición de parada abierto (RF041 / RF045).
- **Datos de Entrada:**
  - `latitud`: Número decimal en el rango [-90.0 a 90.0] con hasta 8 decimales.
  - `longitud`: Número decimal en el rango [-180.0 a 180.0] con hasta 8 decimales.
- **Datos de Salida:**
  - Coordenadas normalizadas renderizadas visualmente en el mapa mediante un marcador arrastrable (*draggable marker*).
- **Flujo Principal:**
  1. El Administrador activa la herramienta "Ubicar en Mapa" en la ficha de la parada.
  2. Navega por el mapa cartográfico y hace clic sobre el punto exacto de la infraestructura física (ej. bahía del terminal o caseta de peaje).
  3. El frontend captura las coordenadas del evento de clic y actualiza los campos numéricos de latitud y longitud.
  4. Se dibuja un marcador interactivo en la posición seleccionada.
  5. El usuario puede arrastrar el marcador con el cursor para realizar un microajuste visual fino sobre la imagen satelital.
  6. El sistema valida que las coordenadas se ubiquen a una distancia no mayor a 1,000 metros del eje del trazado de la ruta (RF036).
  7. Las coordenadas quedan listas para su transmisión y guardado.
- **Flujos Alternativos:**
  - *1a. Ingreso manual de coordenadas por GPS de campo:* El Administrador introduce directamente los números en los campos de texto (ej. Latitud: -12.046374, Longitud: -77.042793) capturados previamente mediante receptores GPS en terminales; el mapa centra automáticamente la vista y ubica el marcador.
- **Excepciones:**
  - *6a. Coordenada excesivamente lejana de la carretera:* Si el punto marcado dista más de 1 km del trazado del corredor interprovincial, el sistema emite una advertencia: "La parada seleccionada se encuentra muy alejada del eje de la ruta. Verifique la ubicación".
- **Postcondiciones:**
  - Fijación geométrica inequívoca del centroide de la parada autorizada.
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-07: Las coordenadas deben almacenarse en la base de datos con el tipo nativo `GEOMETRY(Point, 4326)` utilizando funciones nativas de PostGIS.