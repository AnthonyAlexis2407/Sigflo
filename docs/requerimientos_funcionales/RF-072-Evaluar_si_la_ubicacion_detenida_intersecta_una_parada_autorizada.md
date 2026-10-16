### RF072: Evaluar si la ubicación detenida intersecta una parada autorizada
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Motor de Reglas Espaciales (PostGIS / Backend)
- **Actores Secundarios:** Base de Datos Espacial[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Cuando un bus en viaje alcanza los 180 segundos continuos de inmovilidad, el sistema deberá ejecutar de forma automática e inmediata una consulta espacial de contención geográfica contra las geocercas poligonales de las paradas autorizadas de la ruta activa para discriminar si el vehículo se encuentra legalmente detenido dentro de un terminal, peaje o escala comercial, o si está detenido en plena carretera fuera de todo punto permitido[cite: 1, 3].
- **Precondiciones:**
  1. El tiempo acumulado de detención del bus alcanza o supera los 180 segundos (RF071)[cite: 1, 3].
  2. La ruta asignada al viaje cuenta con paradas autorizadas configuradas (RF041)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo[cite: 1, 3].
  - `id_ruta`: UUIDv4 de la ruta interprovincial activa del viaje[cite: 1, 3].
  - `lat_detencion`, `lon_detencion`: Coordenadas geográficas donde el bus permanece inmovilizado[cite: 1, 3].
- **Datos de Salida:**
  - Booleano `es_parada_autorizada`: `true` si intersecta una parada legal; `false` si está fuera de todo punto permitido[cite: 1, 3].
  - `id_parada_coincidente`: UUIDv4 de la parada legal (o null si está fuera)[cite: 1, 3].
- **Flujo Principal:**
  1. El motor de reglas intercepta el cumplimiento del umbral de 180 segundos de inmovilidad[cite: 1, 3].
  2. Construye y despacha una consulta espacial a PostgreSQL/PostGIS utilizando el índice espacial GiST:
     `SELECT id_parada, nombre_parada, tipo_parada, tiempo_maximo_minutos`
     `FROM PARADA_RUTA`
     `WHERE id_ruta = :id_ruta`
     `AND estado = 'ACTIVA'`
     `AND ST_Contains(geocerca_poligono, ST_SetSRID(ST_MakePoint(:lon_detencion, :lat_detencion), 4326))`
     `LIMIT 1`[cite: 1, 3].
  3. Caso A: La consulta retorna una fila coincidente (El bus está dentro de la geocerca de una parada legal)[cite: 1, 3]:
     a) Clasifica la detención como legal: `es_parada_autorizada = true`[cite: 1, 3].
     b) Registra en la base de datos la detención como `EVENTO_PARADA` en estado 'AUTORIZADA'[cite: 1, 3].
     c) No emite alarma sonora ni solicita justificación al conductor mientras no exceda el tiempo máximo permitido en esa parada (RF044)[cite: 1, 3].
  4. Caso B: La consulta retorna cero filas (El bus está en carretera abierta o paradero informal)[cite: 1, 3]:
     a) Clasifica la detención como infracción operativa: `es_parada_autorizada = false`[cite: 1, 3].
     b) Dispara de inmediato el flujo de detección de parada no planificada (RF073)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Evaluación por distancia mínima (ST_DWithin):* Si la parada no posee polígono complejo precalculado, el sistema evalúa la distancia geodésica mediante `ST_DWithin(geografia_punto, parada_punto, radio_tolerancia_metros)` arrojando el mismo resultado de contención[cite: 1, 3].
- **Excepciones:**
  - *2b. Coordenada nula o degradada:* Si la precisión del GPS reporta error horizontal mayor a 50 metros, el sistema amplía preventivamente el radio de búsqueda en 30 metros para evitar calificar falsamente como ilegal una detención ocurrida en el borde de un terminal.
- **Postcondiciones:**
  - Clasificación inequívoca de la legitimidad espacial de la parada conforme a la reglamentación del servicio[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-03: Toda detención de más de 3 minutos fuera del radio de tolerancia de las paradas formalmente autorizadas en el itinerario de la empresa se presumirá como parada no planificada sujeta a fiscalización obligatoria[cite: 1, 3].