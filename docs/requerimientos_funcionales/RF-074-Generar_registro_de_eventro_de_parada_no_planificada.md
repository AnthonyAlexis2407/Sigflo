### RF074: Generar registro de evento de parada no planificada
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Sistema (Backend / Base de Datos Transaccional)[cite: 1, 3]
- **Actores Secundarios:** Motor Espacial PostGIS[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá persistir en la base de datos relacional el expediente formal de la detención irregular en la tabla `EVENTO_PARADA`, registrando el identificador de la unidad, viaje, conductor, coordenadas geográficas, estampa de tiempo de inicio, referencia kilométrica y estado inicial 'PENDIENTE_JUSTIFICACION' para garantizar la auditoría operativa y legal del servicio interprovincial[cite: 1, 3].
- **Precondiciones:**
  1. El motor de reglas ha detectado el cumplimiento del evento de parada no planificada (RF073)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo[cite: 1, 3].
  - `id_viaje`: UUIDv4 del viaje activo[cite: 1, 3].
  - `id_conductor`: UUIDv4 del conductor en turno[cite: 1, 3].
  - `hora_inicio`: Timestamp de inicio de la detención (UTC)[cite: 1, 3].
  - `latitud`, `longitud`: Coordenadas WGS84 del punto de inmovilidad[cite: 1, 3].
- **Datos de Salida:**
  - `id_evento_parada`: UUIDv4 generado para el expediente de la infracción[cite: 1, 3].
  - Registro insertado en la base de datos con código HTTP 201 en la capa interna de servicios.
- **Flujo Principal:**
  1. El servicio de fiscalización recibe la orden de creación del evento de parada no planificada[cite: 1, 3].
  2. Ejecuta una consulta de geocodificación inversa espacial en PostGIS para estimar el kilómetro de la carretera o localidad más próxima:
     `SELECT nombre_via, kilometro_aprox FROM RED_VIAL_NACIONAL ORDER BY geom <-> ST_SetSRID(ST_MakePoint(:lon, :lat), 4326) LIMIT 1`.
  3. Inicia una transacción SQL e inserta la fila en la tabla `EVENTO_PARADA`:
     - `id_evento_parada`: UUIDv4 generado.
     - `id_unidad`: ID del bus[cite: 1, 3].
     - `id_viaje`: ID del viaje[cite: 1, 3].
     - `id_conductor`: ID del conductor[cite: 1, 3].
     - `latitud`, `longitud`: Coordenadas geográficas[cite: 1, 3].
     - `geom_punto`: Geometría espacial `ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)`.
     - `hora_inicio`: Marca temporal de la inmovilidad[cite: 1, 3].
     - `hora_fin`: NULL (se actualizará al reanudar marcha)[cite: 1, 3].
     - `tipo_evento`: 'NO_PLANIFICADA'[cite: 1, 3].
     - `estado_justificacion`: 'PENDIENTE_JUSTIFICACION'[cite: 1, 3].
     - `estado_validacion`: 'PENDIENTE_REVISION'[cite: 1, 3].
  4. Asienta una entrada de auditoría operativa en `LOG_OPERACIONES`.
  5. Consolida la transacción (COMMIT).
  6. Entrega el `id_evento_parada` al bus de notificaciones para su vinculación con la justificación del conductor (RF092)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Reanudación de marcha:* Cuando el vehículo vuelve a moverse (`spd > 10 km/h`), el sistema ejecuta un `UPDATE` en el registro asentando `hora_fin = NOW()`, calculando `tiempo_detenido_seg = EXTRACT(EPOCH FROM (hora_fin - hora_inicio))` y cerrando el cómputo de duración[cite: 1, 3].
- **Excepciones:**
  - *3a. Falla de base de datos:* El evento se almacena temporalmente en Redis como estructura de contingencia y se reintenta la persistencia transaccional mediante un proceso en segundo plano para no perder el registro.
- **Postcondiciones:**
  - Expediente de infracción operativa abierto en base de datos y listo para ser auditado por el Coordinador de Operaciones (RF079)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-05: Todo evento de parada no planificada registrado debe mantener inmutables su ubicación geográfica y su hora de inicio; ningún usuario del sistema puede alterar las coordenadas del incidente.