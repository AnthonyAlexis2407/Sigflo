### RF060: Representar la ubicación geográfica (lat/lon) y rumbo de cada bus
- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Motor Cartográfico Web
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Cada marcador vehicular renderizado sobre el mapa cartográfico deberá posicionarse con exactitud métrica conforme a sus coordenadas WGS84 y deberá incorporar un puntero visual direccional que rote sobre su centroide angularmente (0° a 359°) en función del rumbo geográfico (*Heading/Course*) calculado por el receptor satelital del bus para indicar de forma visual el sentido de avance en la carretera[cite: 1, 3].
- **Precondiciones:**
  1. El mapa de monitoreo general se encuentra activo (RF059)[cite: 1, 3].
  2. La trama telemétrica recibida contiene coordenadas válidas y ángulo de rumbo satelital[cite: 1, 3].
- **Datos de Entrada:**
  - `lat`: Latitud en grados decimales[cite: 1, 3].
  - `lon`: Longitud en grados decimales[cite: 1, 3].
  - `rumbo_grados`: Entero o decimal [0.0 a 359.9] indicando los grados respecto al Norte magnético/geográfico.
  - `placa`: Cadena con la matrícula del bus[cite: 1, 3].
- **Datos de Salida:**
  - Marcador SVG compuesto por un icono estilizado de ómnibus con flecha direccional rotada y etiqueta flotante con la placa vehicular sobre el mapa[cite: 1, 3].
- **Flujo Principal:**
  1. El frontend recibe la actualización telemétrica de la unidad `X` con `lat`, `lon` y `rumbo_grados`[cite: 1, 3].
  2. Localiza el objeto marcador existente en memoria correspondiente a dicha placa[cite: 1, 3].
  3. Aplica la transformación CSS `transform: rotate({rumbo_grados}deg)` sobre el elemento gráfico de la flecha/icono del vehículo.
  4. Actualiza la posición geográfica del punto en el plano cartográfico (`marker.setLatLng([lat, lon])`)[cite: 1, 3].
  5. Si la etiqueta permanente de placa está activada, actualiza la posición del texto manteniéndolo siempre en posición horizontal legible (sin rotar el texto con el vehículo).
  6. Si la velocidad es 0 km/h sostenida, sustituye el puntero direccional por un icono de unidad inmovilizada para reflejar visualmente la detención del móvil[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Rumbo satelital no provisto por hardware:* Si el receptor GPS no emite el ángulo nativo de rumbo, el frontend calcula el acimut matemático entre la coordenada anterior y la actual mediante la función trigonométrica:
    $\theta = \text{atan2}(\sin(\Delta \lambda) \cdot \cos(\varphi_2), \cos(\varphi_1) \cdot \sin(\varphi_2) - \sin(\varphi_1) \cdot \cos(\varphi_2) \cdot \cos(\Delta \lambda))$
    rotando el marcador con el ángulo derivado.
- **Excepciones:**
  - *1b. Salto geográfico anómalo (Teletransportación GPS):* Si la distancia entre dos lecturas de un segundo supera los 500 metros (velocidad físicamente imposible), el frontend rechaza la traslación visual, mantiene el bus en su posición previa e indica una advertencia de dispersión satelital temporal.
- **Postcondiciones:**
  - El operador puede determinar visualmente y de un solo vistazo hacia qué dirección cardinal avanza cada ómnibus en las curvas y pendientes de la ruta[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-02: La orientación de los marcadores vehiculares debe corresponder al rumbo geográfico y no a la orientación física de la pantalla del monitor, garantizando coherencia cardinal absoluta.