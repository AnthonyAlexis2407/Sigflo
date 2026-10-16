### RF052: Validar rangos físicos admisibles de variables
- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Servicio de Ingesta Telemétrica (Backend)
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá someter cada variable física deserializada a un filtro de validación de rangos admisibles de ingeniería automotriz para discriminar entre lecturas verosímiles de la operación del vehículo y lecturas espurias causadas por fallas de transductor, desconexión de sonda o ruido eléctrico, etiquetando los valores fuera de rango como inconsistentes antes de persistirlos[cite: 1, 3].
- **Precondiciones:**
  1. La trama telemétrica ha superado la validación de esquema sintáctico en RF051[cite: 1, 3].
- **Datos de Entrada:**
  - DTO telemétrico con las variables físicas del bus[cite: 1, 3].
- **Datos de Salida:**
  - DTO telemétrico enriquecido con el atributo `calidad_dato` ('OPTIMO', 'CON_ANOMALIA_SENSOR', 'DESCARTADO_RANGO').
- **Flujo Principal:**
  1. El servicio contrasta cada lectura frente a la matriz de umbrales físicos de ingeniería vehicular:
     - `lat`: Debe situarse entre -19.0 y 0.5 (territorio peruano extendido)[cite: 1, 3].
     - `lon`: Debe situarse entre -82.0 y -68.0 (territorio peruano extendido)[cite: 1, 3].
     - `spd`: Debe encontrarse en el rango de [0.0 a 140.0] km/h (velocidades > 140 km/h se consideran ruido de antena GPS)[cite: 1, 3].
     - `rpm`: Debe encontrarse en el rango de [0 a 4000] RPM (motores diésel de ómnibus de pasajeros difícilmente superan 2800 RPM en régimen regular)[cite: 1, 3].
     - `temp`: Líquido refrigerante en rango [-10.0 a 130.0] °C (valores > 130°C o lecturas de -40°C indican sensor abierto/desconectado)[cite: 1, 3].
     - `oil_p`: Presión de aceite en rango [0.0 a 120.0] PSI (valores > 120 PSI indican fallo en transductor de presión)[cite: 1, 3].
     - `vib_x`, `vib_y`, `vib_z`: Aceleración RMS en rango [0.0 a 50.0] m/s²[cite: 1, 3].
  2. Si todas las variables se sitúan en sus rangos admisibles:
     - Marca `calidad_dato = 'OPTIMO'` y habilita la trama para inferencia en tiempo real de Machine Learning (RF095) y visualización en mapa (RF059)[cite: 1, 3].
  3. Si una variable aislada de motor está fuera de rango pero el GPS es consistente:
     - Marca `calidad_dato = 'CON_ANOMALIA_SENSOR'`, anula el valor específico fijándolo en `null` para no contaminar las medias del modelo predictivo y genera una advertencia de mantenimiento de instrumentación.
- **Flujos Alternativos:**
  - *1a. Coordenadas GPS fijadas en 0.0 (Sin bloqueo satelital / No-Fix):* Si `lat == 0.0` y `lon == 0.0` (indicador común de arranque en frío del módulo GPS), el sistema descarta la actualización espacial del mapa pero preserva las lecturas mecánicas de motor asociándolas a la última posición válida conocida.
- **Excepciones:**
  - *2a. Discrepancias múltiples o simultáneas:* Si tanto RPM, temperatura y velocidad presentan valores fuera de todo rango físico, el sistema descarta la trama completa marcándola como `DESCARTADO_RANGO` para evitar corromper los registros de KPIs (RF058)[cite: 1, 3].
- **Postcondiciones:**
  - Los datos que ingresan al repositorio persistente y a los modelos predictivos poseen verosimilitud física garantizada[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ING-04: Ninguna lectura de temperatura de motor igual o superior a 140°C podrá considerarse válida para el entrenamiento de algoritmos de degradación; debe catalogarse como falla de sensor de temperatura[cite: 1, 3].