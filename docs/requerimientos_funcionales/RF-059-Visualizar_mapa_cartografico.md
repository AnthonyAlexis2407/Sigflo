### RF059: Visualizar mapa cartográfico en tiempo real de la flota activa
- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Motor de Renderizado Geoespacial Web (Mapbox GL / Leaflet), Canal WebSocket[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un Dashboard Web cartográfico a pantalla completa que consulte y represente en tiempo real el universo de todas las unidades vehiculares de la empresa que se encuentren en servicio activo, reflejando su ubicación geográfica precisa sobre capas de mapas vectoriales y satelitales con actualización fluida y continua sin recarga de página[cite: 1, 3].
- **Precondiciones:**
  1. El Coordinador de Operaciones tiene sesión iniciada con rol operativo y permisos de monitoreo de flota[cite: 1, 3].
  2. Existen unidades vehiculares en estado 'EN_RUTA' o 'DISPONIBLE' reportando telemetría[cite: 1, 3].
- **Datos de Entrada:**
  - Canal de eventos WebSocket suscrito (`telemetria_actualizada`)[cite: 1, 3].
  - Opciones de mapa: Capa base (Calles / Relieve / Híbrido Satelital)[cite: 1, 3].
- **Datos de Salida:**
  - Lienzo cartográfico interactivo desplegando los marcadores dinámicos de cada bus, controles de zoom, escala métrica y barra de resumen operativo (Total Buses, En Ruta, Alertas Activas)[cite: 1, 3].
- **Flujo Principal:**
  1. El Coordinador de Operaciones accede a la vista principal "Centro de Monitoreo en Vivo" del software[cite: 1, 3].
  2. La aplicación web ejecuta una petición HTTP GET inicial a `/api/v1/monitoreo/flota-activa` para obtener la última posición conocida de todos los buses[cite: 1, 3].
  3. El frontend inicializa el mapa cartográfico y ubica los marcadores en las coordenadas provistas[cite: 1, 3].
  4. Establece una conexión WebSocket permanente con el backend, suscribiéndose a la sala de telemetría en vivo[cite: 1, 3].
  5. A cada segundo, al llegar eventos de telemetría (RF057), el cliente web intercepta las nuevas coordenadas[cite: 1, 3].
  6. Mediante funciones de interpolación geométrica y animación vectorial (ej. Turf.js / L.Marker.SlideTo), traslada suavemente los marcadores de los vehículos desde su coordenada previa a la nueva sin saltos bruscos[cite: 1, 3].
  7. El mapa reacciona a interacciones de paneo, zoom y conmutación de capas base sin pérdida de rendimiento[cite: 1, 3].
- **Flujos Alternativos:**
  - *6a. Pérdida temporal de enlace WebSocket en cliente:* Si la conexión del navegador se interrumpe, el frontend presenta un indicador discreto en la cabecera: "Reconectando con la flota..." e inicia sondeos cada 3 segundos hasta restaurar el flujo en tiempo real sin requerir acción manual del operador[cite: 1, 3].
- **Excepciones:**
  - *2a. Cero vehículos activos:* Si no hay buses en ruta, el mapa se centra automáticamente en la oficina principal de la empresa y despliega un mensaje amigable: "No se registran unidades vehiculares en tránsito en este momento"[cite: 1, 3].
- **Postcondiciones:**
  - El operador dispone de conciencia situacional total sobre la posición de la flota en las carreteras interprovinciales del país[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-01: El renderizado cartográfico en el cliente web debe optimizarse para mantener una tasa de refresco constante no inferior a 50 cuadros por segundo (FPS) con al menos 100 vehículos interactivos en pantalla simultánea.