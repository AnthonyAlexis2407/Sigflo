### RF095: Generar ventanas móviles deslizantes de telemetría
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Pipeline de Ingeniería de Características (Backend / Proceso en Streaming)[cite: 1, 3]
- **Actores Secundarios:** Servidor de Caché en Memoria (Redis Streams / In-Memory Buffer), Base de Datos de Series Temporales[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá estructurar y segmentar los flujos continuos de telemetría vehicular recibidos a 1 Hz en ventanas temporales móviles deslizantes (*Sliding Windows*) de sesenta (60) segundos de duración con un solapamiento (*overlap*) del 50 % (desplazamiento de 30 segundos entre ventanas sucesivas), agrupando de forma ordenada y cronológicamente consistente las lecturas continuas de acelerometría triaxial, giros de motor (RPM), temperatura de refrigerante y presión de aceite para cada unidad vehicular activa[cite: 1, 3].
- **Precondiciones:**
  1. El servicio de ingestión telemétrica se encuentra persistiendo y publicando tramas validadas a 1 Hz (RF056)[cite: 1, 3].
  2. La unidad vehicular se encuentra en estado 'EN_RUTA' o con motor en marcha[cite: 1, 3].
- **Datos de Entrada:**
  - Flujo secuencial de tramas telemétricas individuales de la unidad `X` conteniendo: `timestamp`, `vib_x`, `vib_y`, `vib_z`, `rpm`, `temp`, `oil_p`[cite: 1, 3].
- **Datos de Salida:**
  - Estructura matricial en memoria representando la ventana temporal $W \in \mathbb{R}^{60 \times 7}$ conteniendo sesenta filas consecutivas de observaciones telemétricas correspondientes a los 60 segundos del bloque temporal evaluado[cite: 1, 3].
- **Flujo Principal:**
  1. A cada segundo, al persistirse una nueva lectura de la unidad vehicular en TimescaleDB, el servicio de ingesta inserta los valores en una lista circular en memoria en Redis (`telemetria_buffer:{id_unidad}`)[cite: 1, 3].
  2. El temporizador de segmentación analiza el tamaño del buffer:
     - Requiere acumular al menos 60 registros cronológicos consecutivos para conformar la primera ventana completa[cite: 1, 3].
  3. Al cumplirse el ciclo de desplazamiento (cada 30 segundos tras llenarse el buffer inicial):
     a) Extrae las últimas 60 muestras de la lista circular[cite: 1, 3].
     b) Ordena estrictamente los registros por su marca temporal original (`marca_tiempo` ASC)[cite: 1, 3].
     c) Comprueba la continuidad temporal: si existen huecos temporales breves (< 3 segundos perdidos), aplica imputación por interpolación lineal continua (conforme al procedimiento metodológico del Capítulo III de la tesis)[cite: 1, 3].
  4. Empaqueta el bloque matricial bidimensional resultante ($60\text{ filas} \times 7\text{ variables}$)[cite: 1, 3].
  5. Despacha la matriz al módulo de cálculo de características estadísticas en el dominio del tiempo y la frecuencia (RF096)[cite: 1, 3].
  6. Mantiene en el buffer los últimos 30 segundos de datos para que formen parte de la primera mitad de la siguiente ventana móvil (garantizando el traslape temporal del 50 %)[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Segmentación en procesamiento por lotes (Batch para reentrenamiento):* Durante el reentrenamiento offline (RF106), el pipeline extrae bloques históricos continuos desde TimescaleDB y ejecuta la misma lógica de ventanas de 60 segundos con traslape del 50 % para construir el conjunto masivo de entrenamiento histórico[cite: 1, 3].
- **Excepciones:**
  - *3b. Interrupción prolongada de datos (> 5 segundos ausentes):* Si la serie temporal presenta un vacío severo por sombra celular total o corte de hardware, el pipeline invalida la ventana actual, vacía el buffer para no sesgar las derivadas matemáticas y espera acumular nuevamente 60 segundos limpios de señal continua[cite: 1, 3].
- **Postcondiciones:**
  - Transformación de un flujo puntual de datos dispersos a 1 Hz en estructuras tensoriales homogéneas aptas para análisis dinámico de Machine Learning[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-01: El tamaño de la ventana temporal móvil está fijado en 60 segundos con traslape de 30 segundos para capturar simultáneamente dinámicas mecánicas transitorias de aceleración y tendencias térmicas de degradación progresiva[cite: 1, 3].