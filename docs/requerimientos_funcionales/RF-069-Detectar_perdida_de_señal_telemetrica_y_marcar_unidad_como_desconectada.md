### RF069: Detectar pérdida de señal telemétrica y marcar unidad como desconectada

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Servicio de Monitoreo de Presencia (Backend / Tarea Asíncrona)
- **Actores Secundarios:** Servidor de Caché (Redis), Canal WebSocket, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá ejecutar una rutina continua de vigilancia de presencia que verifique la antigüedad de la última trama telemétrica recibida de cada vehículo activo; si una unidad en servicio no emite lecturas durante un periodo continuo superior a 120 segundos, el sistema deberá conmutar automáticamente su estado telemétrico a 'DESCONECTADO', transformar el color de su icono en el mapa a Gris y emitir una advertencia de entrada en zona de sombra celular prolongada[cite: 1, 3].
- **Precondiciones:**
  1. La unidad vehicular se encuentra en estado 'EN_RUTA' o 'DISPONIBLE' con dispositivo IoT asignado[cite: 1, 3].
- **Datos de Entrada:**
  - Marca de tiempo del último contacto telemétrico (`ultimo_contacto_ts`) persistida en Redis[cite: 1, 3].
  - Temporizador de ciclo de sondeo del backend (ejecución cada 15 segundos)[cite: 1, 3].
- **Datos de Salida:**
  - Estado del dispositivo actualizado a `estado_conexion = 'DESCONECTADO'` en base de datos y caché[cite: 1, 3].
  - Evento WebSocket `vehiculo_desconectado` emitido al Dashboard de Operaciones[cite: 1, 3].
- **Flujo Principal:**
  1. La tarea periódica en segundo plano consulta en Redis la lista de vehículos activos y su marca de tiempo de última trama recibida[cite: 1, 3].
  2. Calcula para cada bus el tiempo de silencio: $\Delta t = \text{timestamp\_actual} - \text{ultimo\_contacto\_ts}$[cite: 1, 3].
  3. Si $\Delta t > 120\text{ segundos}$ y el estado actual del dispositivo figura como 'ONLINE':
     a) Actualiza en Redis el estado a `DESCONECTADO`[cite: 1, 3].
     b) Actualiza en la tabla `DISPOSITIVO_IOT` el campo `estado_conexion = 'DESCONECTADO'`[cite: 1, 3].
     c) Emite a través de WebSocket el evento con la placa y la última coordenada GPS conocida[cite: 1, 3].
  4. El frontend intercepta el evento:
     - Cambia el icono del bus a color **Gris (#757575)** (RF061)[cite: 1, 3].
     - Añade en el popup del vehículo la leyenda: "Sin señal hace [X] minutos. Unidad en zona de sombra celular o túnel"[cite: 1, 3].
  5. Al recibir una nueva trama posterior, el sistema revierte automáticamente el estado a 'ONLINE' y restaura el color operativo en el mapa (Verde/Ámbar/Rojo según salud física)[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Desconexión prolongada (> 60 minutos):* Si el tiempo de silencio supera una hora en una unidad que debía estar en ruta, el sistema eleva la severidad a alerta operativa, notificando al Coordinador para confirmar el estado de la unidad mediante llamada satelital o reporte radial a la Policía de Carreteras.
- **Excepciones:**
  - *1a. Vehículo apagado en terminal de forma legítima:* Si el bus concluyó su viaje y tiene motor apagado (`rpm == 0` y `estado == 'DISPONIBLE'`), la ausencia de tramas se clasifica como reposo programado y no genera alertas de pérdida de señal en ruta[cite: 1, 3].
- **Postcondiciones:**
  - Representación veraz del estado de conectividad de la flota sin confundir una unidad detenida con una unidad sin cobertura celular[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-08: El umbral de conmutación a estado desconectado está fijado en 120 segundos para absorber parpadeos habituales de handover entre radiobases celulares en carreteras de montaña sin emitir falsas alarmas de desconexión[cite: 1, 3].