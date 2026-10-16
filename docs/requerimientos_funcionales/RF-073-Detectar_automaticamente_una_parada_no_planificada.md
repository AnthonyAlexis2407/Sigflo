### RF073: Detectar automáticamente evento de parada no planificada (> 180 s fuera de parada)
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Motor de Reglas Espaciales (Backend / Sistema Automático)[cite: 1, 3]
- **Actores Secundarios:** Servicio de Notificaciones, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al confirmarse que una unidad vehicular en ruta permanece inmovilizada por más de 180 segundos continuos en una ubicación que no intersecta ninguna parada autorizada de su itinerario, el sistema deberá declarar formal y automáticamente el evento operativo de 'Parada No Planificada', disparando las alarmas de control, bloqueando la app móvil de cabina y creando el expediente de justificación correspondiente[cite: 1, 3].
- **Precondiciones:**
  1. El evaluador espacial determinó `es_parada_autorizada == false` tras 180 segundos de inmovilidad (RF072)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del bus vehicular[cite: 1, 3].
  - `id_viaje`: UUIDv4 del servicio en curso[cite: 1, 3].
  - `id_conductor`: UUIDv4 del conductor titular al volante[cite: 1, 3].
  - `lat`, `lon`: Coordenadas de la infracción espacial[cite: 1, 3].
  - `hora_inicio`: Timestamp de inicio de la detención[cite: 1, 3].
- **Datos de Salida:**
  - Registro creado en la entidad de persistencia `EVENTO_PARADA` con estado 'NO_PLANIFICADA' y 'PENDIENTE_JUSTIFICACION'[cite: 1, 3].
  - Disparo de eventos en cadena hacia RF074, RF075 y RF087[cite: 1, 3].
- **Flujo Principal:**
  1. El motor de reglas confirma la condición de infracción espacial: vehículo inmovilizado por más de 180 segundos en carretera fuera de parada oficial[cite: 1, 3].
  2. Cambia en Redis el estado del vehículo a `ALERTA_PARADA_NO_PLANIFICADA`[cite: 1, 3].
  3. Invoca a RF074 para crear formalmente el registro auditable del evento en base de datos[cite: 1, 3].
  4. Invoca a RF075 para disparar la alarma sonora/visual en el Centro de Control de Operaciones[cite: 1, 3].
  5. Despacha una notificación push de alta prioridad e interactiva hacia la aplicación móvil del conductor asignado al bus para activar el bloqueo de pantalla obligatorio (RF087 y RF088)[cite: 1, 3].
  6. Conmuta el color del marcador del vehículo en el mapa de monitoreo a Rojo intermitente (RF061)[cite: 1, 3].
  7. El sistema inicia la contabilización de la duración total del incidente hasta que el bus reanude marcha o el operador valide una justificación[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Detección en zona de sombra celular (Modo Offline):* Si el evento ocurre en un sector sin señal, el firmware del dispositivo IoT detecta la condición en el borde y guarda la infracción etiquetada localmente; al recuperar cobertura, el backend recibe el evento retrospectivamente, crea el registro en base de datos y exige la justificación correspondiente si aún no se había formulado[cite: 1, 3].
- **Excepciones:**
  - *2a. Unidad con falla mecánica crítica preexistente:* Si la unidad ya tenía una Solicitud de Auxilio Mecánico emitida (RF012), el sistema asocia automáticamente la detención a la avería mecánica, marcando `motivo_preliminar = 'DETENCION_POR_AVERIA_PREDICTIVA'` sin eximir al conductor de registrar observaciones[cite: 1, 3].
- **Postcondiciones:**
  - Se formaliza la contingencia operativa; el conductor queda obligado a justificar la parada y el operador cuenta con evidencia en tiempo real para descartar asaltos, averías o malas prácticas[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-04: La declaración de Parada No Planificada es completamente automática e independiente de la voluntad del conductor o del operador; ningún usuario puede suprimir o silenciar el disparo inicial del evento[cite: 1, 3].