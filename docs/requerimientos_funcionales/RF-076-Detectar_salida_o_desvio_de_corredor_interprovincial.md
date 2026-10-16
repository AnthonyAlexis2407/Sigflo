### RF076: Detectar salida o desvío del corredor interprovincial asignado
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Motor de Reglas Espaciales (PostGIS / Backend)[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Espacial, Centro de Control[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El motor de reglas espaciales deberá verificar a cada lectura telemétrica de unidades en viaje si la coordenada geográfica del vehículo se encuentra contenida geométricamente dentro del polígono del corredor de tolerancia lateral (buffer de la carretera configurado en RF037); si la coordenada se ubica fuera del polígono autorizado por una distancia euclidiana superior a 200 metros, el sistema clasificará la anomalía como abandono o desvío no autorizado de ruta[cite: 1, 3].
- **Precondiciones:**
  1. El vehículo se encuentra en estado 'EN_RUTA' con un viaje activo (RF048)[cite: 1, 3].
  2. La ruta cuenta con su polígono de corredor de tolerancia precalculado (`poligono_corredor`) (RF037)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo[cite: 1, 3].
  - `id_ruta`: UUIDv4 de la ruta interprovincial activa[cite: 1, 3].
  - `lat`, `lon`: Coordenadas WGS84 de la trama en tiempo real[cite: 1, 3].
- **Datos de Salida:**
  - Booleano `dentro_de_ruta`: `true` si está en el corredor; `false` si ha abandonado la vía[cite: 1, 3].
  - `distancia_desvio_metros`: Decimal indicando la distancia de separación respecto al eje de la carretera autorizada[cite: 1, 3].
- **Flujo Principal:**
  1. El servicio espacial intercepta la trama de telemetría del bus en tránsito[cite: 1, 3].
  2. Ejecuta en PostGIS la función booleana de contención topológica:
     `SELECT ST_Contains(poligono_corredor, ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)) AS dentro`
     `FROM RUTA_ASIGNADA WHERE id_ruta = :id_ruta`[cite: 1, 3].
  3. Si la consulta retorna `true`:
     - El vehículo transita dentro del margen legal de la carretera; finaliza la comprobación sin emitir avisos[cite: 1, 3].
  4. Si la consulta retorna `false`:
     a) El bus se encuentra fuera del corredor autorizado[cite: 1, 3].
     b) Calcula la distancia métrica exacta entre el punto del bus y el eje central de la carretera mediante:
        `SELECT ST_Distance(geometria_trazado::geography, ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography) AS distancia_m`
        `FROM RUTA_ASIGNADA WHERE id_ruta = :id_ruta`[cite: 1, 3].
     c) Si `distancia_m > 200.0` metros:
        - Dispara el evento de alerta de desvío no autorizado de ruta (RF077)[cite: 1, 3].
- **Flujos Alternativos:**
  - *4a. Desvío por bloqueo vial temporal previamente autorizado:* Si el Coordinador registró previamente una orden de desvío de emergencia en la ruta por huayco o mantenimiento vial, el sistema omite la alerta y clasifica el desvío como 'CONTINGENCIA_AUTORIZADA'.
- **Excepciones:**
  - *2a. Deriva puntual de GPS en cañón montañoso:* Si solo una lectura aislada cae fuera pero la lectura inmediatamente anterior y posterior estuvieron dentro del corredor, el sistema aplica un filtro de persistencia temporal (exige al menos 3 lecturas continuas fuera del corredor) para no emitir falsas alarmas por reflexiones satelitales en desfiladeros.
- **Postcondiciones:**
  - Identificación instantánea de cambios de trayecto no autorizados, previniendo asaltos en rutas alternas o piratería de rutas[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-06: Todo desvío superior a 500 metros del eje de la carretera autorizada sin justificación previa será clasificado como incidente de máxima gravedad operativa.