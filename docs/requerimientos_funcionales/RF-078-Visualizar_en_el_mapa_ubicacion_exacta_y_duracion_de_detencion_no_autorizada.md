### RF078: Visualizar en el mapa la ubicación exacta y duración de la detención no autorizada
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Motor Cartográfico Web[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al seleccionar una parada no planificada en el Centro de Control, el sistema deberá enfocar la cámara del mapa satelital directamente sobre el punto geográfico de la detención, dibujando un polígono circular en color rojo translúcido alrededor de la unidad e indicando en una tarjeta flotante la hora exacta de inicio de la inmovilidad y los minutos transcurridos en tiempo real[cite: 1, 3].
- **Precondiciones:**
  1. Existe un evento de parada no planificada activo o registrado en la sesión (RF073)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_evento_parada`: UUIDv4 del incidente seleccionado por el operador[cite: 1, 3].
- **Datos de Salida:**
  - Cámara del mapa posicionada sobre la coordenada con nivel de zoom satelital detallado (zoom nivel 16 o superior)[cite: 1, 3].
  - Capa gráfica de parada renderizada con cronómetro dinámico en pantalla[cite: 1, 3].
- **Flujo Principal:**
  1. El Coordinador hace clic sobre una parada no planificada en la lista de incidentes o en el banner emergente de alerta (RF075)[cite: 1, 3].
  2. El cliente frontend obtiene las coordenadas geográficas (`lat`, `lon`) y la marca temporal de inicio de la detención[cite: 1, 3].
  3. Ejecuta una animación suave de cámara (*flyTo*) hacia la coordenada, elevando el zoom a nivel fotorrealista para que el operador observe el entorno físico (ej. si está frente a un taller informal, paradero clandestino o en plena berma de carretera)[cite: 1, 3].
  4. Dibuja sobre el mapa un círculo rojo centrado en la posición del bus con un radio fijo de 50 metros para destacar la zona de detención[cite: 1, 3].
  5. Despliega sobre el vehículo un cuadro emergente (*Tooltip permanente*) con:
     - "DETENIDO FUERA DE RUTA"[cite: 1, 3]
     - Hora de inicio: [HH:mm:ss][cite: 1, 3]
     - Tiempo inmovilizado: Cronómetro dinámico que incrementa a cada segundo (ej. "00:08:45 transcurridos")[cite: 1, 3]
     - Referencia: Carretera Central Km 78.5[cite: 1, 3]
  6. La vista permanece activa mientras el operador gestiona la llamada o valida el descargo del conductor[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Conmutación a capa satelital de alta resolución:* Si el mapa base estaba en vista de calles vectoriales, el sistema conmuta automáticamente a vista satelital para brindar contexto geográfico real sobre el entorno físico del bus detenido[cite: 1, 3].
- **Excepciones:**
  - *2a. Coordenada inválida en el evento:* Si el evento carece de coordenadas por fallo grave de hardware previo, se emite una notificación: "Coordenadas geográficas no disponibles para esta detención; consulte última posición telemétrica registrada"[cite: 1, 3].
- **Postcondiciones:**
  - Análisis contextual inmediato por parte del operador para evaluar riesgos de seguridad vial o delincuencia en carretera[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-10: El cronómetro de tiempo detenido visualizado en el mapa debe actualizarse mediante temporizador de cliente sincronizado con la marca de inicio de origen para no emitir consultas de red periódicas.