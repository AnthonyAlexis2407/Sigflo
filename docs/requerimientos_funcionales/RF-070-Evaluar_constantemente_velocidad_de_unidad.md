### RF070: Evaluar continuamente velocidad de la unidad frente al umbral (< 2 km/h)
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Motor de Reglas Espaciales (Backend / Stream Processing)
- **Actores Secundarios:** Servidor de Caché (Redis)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El motor de reglas operativas deberá evaluar de forma continua la velocidad instantánea reportada en cada paquete telemétrico de unidades en ruta; si la velocidad desciende por debajo de 2.0 km/h sostenidos, el sistema clasificará a la unidad en condición de detención física potencial e inicializará el seguimiento de su duración para la auditoría de paradas[cite: 1, 3].
- **Precondiciones:**
  1. La unidad vehicular se encuentra en estado 'EN_RUTA' con un viaje operativo activo (RF048)[cite: 1, 3].
  2. Se recibe una trama telemétrica válida con velocidad satelital (`spd`) (RF050)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo[cite: 1, 3].
  - `spd`: Velocidad en km/h reportada por el sensor (Decimal)[cite: 1, 3].
  - `lat`, `lon`: Coordenadas geográficas de la detención[cite: 1, 3].
  - `ts`: Timestamp de la lectura (UTC)[cite: 1, 3].
- **Datos de Salida:**
  - Estructura de estado en Redis `detencion:{id_unidad}` creada o actualizada con hora de inicio de inmovilidad y coordenadas geográficas fijadas[cite: 1, 3].
- **Flujo Principal:**
  1. El motor de reglas intercepta la trama telemétrica entrante del bus en viaje[cite: 1, 3].
  2. Evalúa la condición de velocidad: ¿`spd < 2.0`?[cite: 1, 3]
  3. Si la velocidad es menor a 2.0 km/h:
     a) Consulta en Redis si ya existe la llave `detencion:{id_unidad}`[cite: 1, 3].
     b) Si no existe: crea la llave guardando `{hora_inicio: ts, lat: lat, lon: lon, estado: 'DETENIDO_EVALUANDO'}` y fija un TTL de seguridad de 24 horas[cite: 1, 3].
     c) Invoca al acumulador de tiempo de detención (RF071) para computar la duración acumulada[cite: 1, 3].
  4. Si la velocidad es >= 2.0 km/h (vehículo en movimiento):
     a) Si la llave `detencion:{id_unidad}` existía, verifica si se había consolidado un evento de parada; si el tiempo fue inferior a 180 segundos, elimina la llave temporal considerando la detención como parada técnica transitoria irrelevante (ej. ceda el paso o semáforo)[cite: 1, 3].
     b) Si la detención ya había sido catalogada como parada formal, registra el fin de la detención cerrando el cronómetro[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Discrepancia por ruido de GPS (Deriva estacionaria):* Si la velocidad GPS marca 0.8 a 1.5 km/h pero la distancia euclidiana entre lecturas sucesivas en 10 segundos es menor a 3 metros, el algoritmo anula la deriva del satélite y confirma la condición de velocidad cero real.
- **Excepciones:**
  - *1a. Unidad en terminal de origen antes de partir:* Si el viaje está programado pero aún no ha iniciado su marcha formal de salida, la evaluación de detención en carretera permanece inactiva.
- **Postcondiciones:**
  - Registro de inicio de cronometraje de inmovilidad vehicular sin falsos positivos por paradas de tráfico breve[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-01: El umbral de velocidad para determinar detención física vehicular se fija estrictamente en 2.0 km/h para absorber fluctuaciones métricas de receptores GNSS comerciales en condiciones de reposo.