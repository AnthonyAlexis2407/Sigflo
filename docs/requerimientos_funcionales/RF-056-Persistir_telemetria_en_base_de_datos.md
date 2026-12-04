### RF056: Persistir telemetría en base de datos de series de tiempo con timestamp de captura

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Servicio de Ingesta Telemétrica (Backend)
- **Actores Secundarios:** Base de Datos de Series de Tiempo (TimescaleDB / Hypertable PostgreSQL)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá insertar y consolidar de manera transaccional e indexada cada lectura telemétrica procesada dentro de la base de datos optimizada para series de tiempo, utilizando de forma estricta y obligatoria la marca de tiempo original de captura física del sensor (`timestamp` UTC de la trama) como clave temporal primaria del hipercubo de datos, independientemente de que la trama haya llegado con retraso por sincronización diferida[cite: 1, 3].
- **Precondiciones:**
  1. La trama telemétrica ha superado las validaciones de esquema (RF051) y rangos físicos (RF052)[cite: 1, 3].
  2. La tabla de series temporales (`LECTURA_TELEMETRIA`) se encuentra configurada como una hiptabla (*Hypertable*) particionada por intervalos de tiempo (ej. fragmentos de 7 días)[cite: 1, 3].
- **Datos de Entrada:**
  - DTO telemétrico validado con: `id_dispositivo`, `id_unidad`, `timestamp` (UTC), `latitud`, `longitud`, `velocidad`, `rpm`, `temperatura_motor`, `presion_aceite`, `vibracion_rms_x`, `vibracion_rms_y`, `vibracion_rms_z`, `sincronizado_offline`[cite: 1, 3].
- **Datos de Salida:**
  - Fila persistida con éxito en la partición temporal correspondiente de TimescaleDB[cite: 1, 3].
- **Flujo Principal:**
  1. El servicio de ingestión agrupa los DTOs validados en micro-lotes de inserción (*bulk insert*) cada 100 ms o al acumular 100 registros para optimizar las operaciones de Entrada/Salida (I/O).
  2. Construye la sentencia SQL parametrizada de inserción masiva:
     `INSERT INTO LECTURA_TELEMETRIA (id_lectura, id_dispositivo, id_unidad, marca_tiempo, latitud, longitud, velocidad, rpm, temperatura_motor, presion_aceite, vibracion_rms_x, vibracion_rms_y, vibracion_rms_z, sincronizado_offline)`
     `VALUES (gen_random_uuid(), :id_disp, :id_uni, to_timestamp(:ts / 1000.0), :lat, :lon, :spd, :rpm, :temp, :oil, :vx, :vy, :vz, :offline)`
     `ON CONFLICT (id_dispositivo, marca_tiempo) DO NOTHING`[cite: 1, 3].
  3. El motor TimescaleDB enruta la fila hacia el fragmento (*chunk*) físico correspondiente según la fecha deducida de `marca_tiempo`[cite: 1, 3].
  4. Los índices B-Tree sobre `(id_unidad, marca_tiempo DESC)` y el índice geoespacial GiST sobre la coordenada se actualizan automáticamente.
  5. La base de datos confirma la inserción del micro-lote.
  6. Si la trama tiene `sincronizado_offline = false`, se despacha al canal de publicación en tiempo real (RF057)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Inserción de datos pasados (Backfilling):* Si la trama corresponde a sincronización offline con horas de retraso, TimescaleDB localiza el fragmento histórico correspondiente al momento en que ocurrió la captura y la inserta de forma transparente sin bloquear las escrituras de los fragmentos del presente.
- **Excepciones:**
  - *2b. Duplicidad de lectura:* Si se recibe una trama con el mismo `id_dispositivo` e idéntica `marca_tiempo` (posible por reenvíos de red), la cláusula `ON CONFLICT DO NOTHING` descarta el duplicado silenciosamente sin generar error ni alterar datos preexistentes.
- **Postcondiciones:**
  - La serie temporal queda formalmente indexada y accesible para algoritmos de Machine Learning (RF095) y cálculo de KPIs analíticos (RF128)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ING-06: Queda estrictamente prohibido utilizar funciones como `NOW()` o marcas temporales del reloj del servidor para fijar la marca temporal de una lectura telemétrica; el tiempo de la serie temporal debe ser el del sensor físico de origen[cite: 1, 3].