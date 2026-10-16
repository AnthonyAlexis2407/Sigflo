### RF075: Emitir alerta sonora y visual en el Dashboard de Operaciones por parada no planificada
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Pasarela WebSocket, Dashboard Web de Control[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al generarse un evento de Parada No Planificada, el sistema deberá emitir de forma inmediata una señal acústica de advertencia en el navegador del Centro de Control y desplegar una ventana modal emergente de alta prioridad (*Alert Banner / Toast emergente*), resaltando el vehículo en el mapa cartográfico con un borde rojo intermitente y abriendo el expediente técnico del incidente[cite: 1, 3].
- **Precondiciones:**
  1. El Coordinador de Operaciones se encuentra con sesión abierta en la consola web de monitoreo[cite: 1, 3].
  2. El backend ha registrado un evento de parada no planificada (RF073, RF074)[cite: 1, 3].
- **Datos de Entrada:**
  - Evento WebSocket `alerta_parada_no_planificada` conteniendo: `id_evento_parada`, `id_unidad`, `placa`, `conductor_nombre`, `lat`, `lon`, `tiempo_detenido_seg`, `referencia_carretera`[cite: 1, 3].
- **Datos de Salida:**
  - Reproducción de archivo de audio de advertencia en el cliente web (frecuencia de tono agudo para captar atención en sala de control)[cite: 1, 3].
  - Notificación modal desplegada en la esquina superior derecha con botón de acción rápida "Enfocar Unidad en Mapa"[cite: 1, 3].
- **Flujo Principal:**
  1. La consola web del operador recibe el evento WebSocket en tiempo real[cite: 1, 3].
  2. Si el operador tiene activado el audio de alertas, el navegador reproduce el sonido de notificación de emergencia[cite: 1, 3].
  3. Despliega la tarjeta emergente en pantalla:
     - Título: "¡ALERTA OPERATIVA: Parada No Planificada Detectada!"[cite: 1, 3]
     - Contenido: "Unidad [Placa] detenida hace más de 3 minutos en km [XX] fuera de paradero autorizado. Conductor: [Nombre]"[cite: 1, 3].
  4. El marcador del bus en el mapa de monitoreo conmuta su clase a rojo intermitente (RF061)[cite: 1, 3].
  5. Si el operador hace clic en "Enfocar Unidad":
     - La cámara del mapa se traslada automáticamente al punto geográfico de la parada y amplía el zoom a nivel de calle (RF078)[cite: 1, 3].
     - Abre el panel lateral con la bandeja de fiscalización de paradas (RF079)[cite: 1, 3].
  6. La notificación permanece en pantalla hasta que el operador presiona "Enterado" o el conductor transmite su justificación (RF080)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Silenciamiento temporal de alarma acústica:* El operador pulsa el botón "Silenciar Alarma", el cual detiene el sonido en su estación de trabajo pero mantiene la advertencia visual y el parpadeo en el mapa.
- **Excepciones:**
  - *2b. Política de auto-reproducción bloqueada por navegador:* Si el navegador web bloquea el audio automático por falta de interacción previa del usuario, el sistema despliega un banner de alto contraste exigiendo un clic de confirmación para habilitar el subsistema de audio.
- **Postcondiciones:**
  - Notificación inmediata y fehaciente al personal de control para toma de decisiones operativas urgentes[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-09: Las alertas sonoras de parada no planificada no se desactivarán automáticamente hasta que un operador humano interactúe con el panel o el bus reanude marcha confirmada.