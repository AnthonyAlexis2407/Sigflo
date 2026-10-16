### RF077: Emitir alerta por abandono no autorizado de ruta
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Pasarela WebSocket, Dashboard Web[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al confirmarse que una unidad vehicular ha abandonado el corredor interprovincial asignado fuera de los márgenes de tolerancia espacial (RF076), el sistema deberá emitir de forma inmediata una alerta operativa en la consola de control, dibujando en el mapa la trayectoria del desvío en color naranja y calculando la distancia en kilómetros a la que el bus se ha apartado de su recorrido formal[cite: 1, 3].
- **Precondiciones:**
  1. El motor de reglas espaciales detectó el abandono de ruta en RF076[cite: 1, 3].
- **Datos de Entrada:**
  - Evento WebSocket conteniendo: `id_unidad`, `placa`, `id_viaje`, `id_ruta`, `distancia_desvio_metros`, `lat`, `lon`[cite: 1, 3].
- **Datos de Salida:**
  - Registro en la tabla `INCIDENCIA_OPERATIVA` con categoría 'DESVIO_DE_RUTA'[cite: 1, 3].
  - Notificación visual destacada en el Dashboard de Operaciones y trazo de desvío dibujado sobre el mapa[cite: 1, 3].
- **Flujo Principal:**
  1. El backend persiste el incidente en la tabla `INCIDENCIA_OPERATIVA` con severidad 'ALTA'[cite: 1, 3].
  2. Publica el evento en el bus Redis hacia los WebSockets de operaciones[cite: 1, 3].
  3. El Dashboard del Coordinador recibe el evento y emite una alerta visual en pantalla:
     - "¡ADVERTENCIA: Unidad [Placa] fuera de ruta autorizada!"[cite: 1, 3]
     - Detalle: "Distancia del eje de vía: [X] metros. Conductor: [Nombre]"[cite: 1, 3].
  4. En el lienzo del mapa cartográfico:
     - Dibuja la línea de puntos recorridos fuera de la carretera oficial en color naranja grueso (#FF6D00)[cite: 1, 3].
     - Traza una línea recta discontinua entre la posición actual del bus y el punto más cercano de reincorporación a la carretera[cite: 1, 3].
  5. Habilita un botón de contacto inmediato con el conductor para indagar las causas del cambio de trayectoria[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Reincorporación a la ruta autorizada:* Cuando el bus retorna al interior del corredor poligonal (`ST_Contains == true`), el sistema actualiza el incidente marcando `fecha_fin = NOW()`, registra la distancia máxima alcanzada en el desvío y normaliza el estado visual de la unidad[cite: 1, 3].
- **Excepciones:**
  - *1a. Ingreso a estación de servicio autorizada a la orilla de la vía:* Si el punto del desvío intersecta la geocerca de un grifo o restaurante con convenio de la empresa, el sistema reclasifica el evento como 'ESCALA_TECNICA' y no como abandono de ruta.
- **Postcondiciones:**
  - Documentación integral y oportuna de cualquier alteración en los trayectos de los ómnibus interprovinciales[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-07: Toda alerta de abandono de ruta persistirá visible en la consola de monitoreo hasta que el Coordinador confirme verbalmente con el conductor la justificación del desvío y asiente el dictamen en el sistema[cite: 1, 3].