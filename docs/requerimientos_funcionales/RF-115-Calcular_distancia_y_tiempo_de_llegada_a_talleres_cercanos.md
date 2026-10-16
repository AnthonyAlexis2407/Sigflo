### RF115: Calcular distancia y tiempo de llegada hacia talleres cercanos desde la posición del bus
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Motor Geoespacial y de Ruteo (Backend / Servicio PostGIS / OSRM)[cite: 1, 3]
- **Actores Secundarios:** Coordinador de Operaciones[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** A partir de las coordenadas geográficas en tiempo real de una unidad que reporta alerta mecánica crítica, el sistema deberá consultar la red de talleres activos, calcular la distancia geodésica y la distancia real sobre la red vial carretera hacia cada centro mecánico y estimar el tiempo de llegada (*Estimated Time of Arrival* - ETA) considerando las pendientes topográficas y el estado del tráfico, ordenando los resultados de menor a mayor proximidad[cite: 1, 3].
- **Precondiciones:**
  1. Existe una Solicitud de Auxilio Mecánico emitida para la unidad (RF110)[cite: 1, 3].
  2. El bus cuenta con coordenadas GPS válidas y actualizadas[cite: 1, 3].
  3. Existen talleres en estado 'ACTIVO' en el catálogo espacial (RF111)[cite: 1, 3].
- **Datos de Entrada:**
  - `lat_bus`, `lon_bus`: Coordenadas WGS84 actuales de la unidad averiada[cite: 1, 3].
  - `id_solicitud`: UUIDv4 del evento de auxilio[cite: 1, 3].
  - `radio_busqueda_km`: Entero positivo (predeterminado: 100 km a la redonda).
- **Datos de Salida:**
  - `talleres_proximos`: Arreglo ordenado de objetos JSON conteniendo para cada centro mecánico:
    - `id_taller`: UUIDv4[cite: 1, 3].
    - `nombre_taller`: String[cite: 1, 3].
    - `distancia_carretera_km`: Decimal con los kilómetros exactos por la ruta vial[cite: 1, 3].
    - `tiempo_estimado_arribo_min`: Entero con los minutos proyectados de viaje a velocidad moderada de emergencia (40 km/h)[cite: 1, 3].
    - `coordenadas`: `[lat, lon]`[cite: 1, 3].
    - `telefono_guardia`: String[cite: 1, 3].
    - `sentido_viaje`: String ('EN_EL_SENTIDO_DE_AVANCE', 'RETORNO_HACIA_ATRAS').
- **Flujo Principal:**
  1. El servicio geoespacial intercepta la solicitud de cálculo de auxilio para el bus `X`[cite: 1, 3].
  2. Ejecuta un primer filtro espacial de alta velocidad en PostGIS mediante el operador de caja envolvente y distancia radial (`<->` o `ST_DWithin`) para aislar los talleres situados a menos de 100 km a la redonda:
     `SELECT id_taller, nombre_taller, telefono_contacto, geom`
     `FROM CENTRO_MECANICO`
     `WHERE estado = 'ACTIVO'`
     `AND ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint(:lon_bus, :lat_bus), 4326)::geography, 100000)`[cite: 1, 3].
  3. Para los candidatos preseleccionados, invoca al motor de ruteo vehicular (OSRM / pgRouting) sobre el grafo de la Red Vial Nacional de Carreteras[cite: 1, 3].
  4. Calcula la distancia sobre el eje real de la carretera y el tiempo proyectado de desplazamiento asumiendo que el bus circula a marcha reducida de precaución por la avería incipiente[cite: 1, 3].
  5. Evalúa la topología de la ruta para determinar si el taller se ubica en el mismo sentido de avance hacia el destino del viaje o si exige retornar en U en la carretera[cite: 1, 3].
  6. Ordena la lista priorizando:
     1° Talleres en el sentido de avance del bus con menor tiempo de llegada[cite: 1, 3].
     2° Talleres en sentido contrario más cercanos en distancia kilométrica[cite: 1, 3].
  7. Retorna la colección estructurada al módulo de filtrado técnico (RF116) y al Centro de Control con código HTTP 200 OK[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Cero talleres en radio de 100 km:* Si no hay locales en 100 km (tramo rural remoto de puna), el sistema expande automáticamente el radio de búsqueda a 250 km y emite una advertencia al operador: "Sin talleres autorizados en rango próximo; evalúe despacho de auxilio móvil desde terminal".
- **Excepciones:**
  - *3a. Motor de ruteo OSRM no responde:* El sistema conmuta inmediatamente al cálculo geodésico de respaldo (*Haversine* en línea recta) aplicando un factor de corrección de tortuosidad vial de montaña de $1.35 \times \text{distancia\_euclidiana}$, informando la distancia aproximada[cite: 1, 3].
- **Postcondiciones:**
  - Matriz de opciones de rescate técnico calculada matemáticamente en segundos para la toma de decisiones del operador[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-05: El tiempo estimado de llegada (ETA) para un bus con alerta mecánica crítica debe calcularse con una velocidad promedio de emergencia restringida a un máximo de 45 km/h para evitar proyecciones irreales de arribo[cite: 1, 3].