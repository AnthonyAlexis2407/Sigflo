### RF067: Filtrar vehículos en el mapa por nivel de severidad / alerta
- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones / Jefe de Taller
- **Actores Secundarios:** Motor Cartográfico Web
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir conmutar filtros rápidos por nivel de riesgo y estado de alerta en el mapa de control, permitiendo al operador aislar en pantalla únicamente aquellos vehículos que requieran atención urgente (ej. unidades en color Rojo con alertas críticas de Machine Learning o paradas no planificadas activas)[cite: 1, 3].
- **Precondiciones:**
  1. El Centro de Control se encuentra activo con la flota desplegada (RF059)[cite: 1, 3].
- **Datos de Entrada:**
  - Selector de severidad en cabecera: Botones de alternancia (*Toggle Buttons*) con opciones: 'TODOS', 'SOLO_CRITICOS_ROJO', 'SOLO_ADVERTENCIAS_AMBAR', 'SOLO_DESCONECTADOS_GRIS'[cite: 1, 3].
- **Datos de Salida:**
  - Lienzo del mapa filtrado exhibiendo exclusivamente los vehículos que coinciden con el nivel de severidad activado y panel lateral listando los incidentes correspondientes[cite: 1, 3].
- **Flujo Principal:**
  1. El operador pulsa el botón rápido "Alertas Críticas" (icono de campana roja con contador de incidencias)[cite: 1, 3].
  2. El frontend filtra los marcadores vehiculares:
     - Oculta todos los buses en estado Verde ('NORMAL')[cite: 1, 3].
     - Mantiene visibles únicamente aquellos con estado Rojo ('CRITICO' o 'PARADA_NO_PLANIFICADA')[cite: 1, 3].
  3. Si existen vehículos críticos, el mapa se encuadra automáticamente sobre ellos.
  4. El panel lateral se abre desplegando la lista de unidades en emergencia, ordenadas de mayor a menor gravedad para facilitar el despacho de asistencia (RF012)[cite: 1, 3].
  5. El operador puede hacer clic en cualquiera de ellas para iniciar la gestión del auxilio mecánico o contactar a cabina[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Filtro de unidades desconectadas:* El técnico de soporte IoT pulsa el botón "Offline (Gris)" para visualizar únicamente los buses que llevan más de 2 minutos sin emitir telemetría y auditar fallas de antena o cobertura (RF030)[cite: 1, 3].
- **Excepciones:**
  - *2a. Cero unidades en el nivel seleccionado:* Si no hay alertas críticas, el sistema muestra el mensaje de satisfacción: "Excelente: Toda la flota opera en parámetros normales sin alertas activas".
- **Postcondiciones:**
  - Optimización del tiempo de respuesta del Centro de Control ante situaciones de riesgo en carretera[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-06: Los botones de filtro rápido de severidad deben incluir contadores numéricos reactivos que se actualicen en tiempo real conforme se disparan o resuelven eventos de alerta.