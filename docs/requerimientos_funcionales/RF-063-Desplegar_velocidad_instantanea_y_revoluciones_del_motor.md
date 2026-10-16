### RF063: Desplegar velocidad instantánea y revoluciones por minuto del motor
- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones / Jefe de Taller
- **Actores Secundarios:** Panel Flotante Telemétrico[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Dentro del panel flotante de telemetría de una unidad vehicular, el sistema deberá visualizar mediante widgets instrumentales dedicados (indicadores de aguja digitales o tacómetros circulares) la velocidad instantánea de desplazamiento en km/h y el régimen de giro del motor en revoluciones por minuto (RPM), actualizando los valores dinámicamente cada segundo y alertando visualmente si se superan los límites de velocidad permitidos por SUTRAN en carretera interprovincial (90 km/h)[cite: 1, 3].
- **Precondiciones:**
  1. El panel telemétrico de la unidad se encuentra abierto (RF062)[cite: 1, 3].
  2. Se están recibiendo paquetes de telemetría activos de la unidad (RF057)[cite: 1, 3].
- **Datos de Entrada:**
  - `spd`: Velocidad en km/h (Decimal)[cite: 1, 3].
  - `rpm`: Giro del motor en revoluciones por minuto (Integer)[cite: 1, 3].
- **Datos de Salida:**
  - Tacómetro digital circular (0 a 3000 RPM) con arco coloreado por zonas (Verde: régimen económico 1100-1500 RPM, Amarillo: régimen alto 1500-2100 RPM, Rojo: sobre-revolución > 2200 RPM)[cite: 1, 3].
  - Velocímetro numérico destacado en tipografía de gran formato (km/h) con alerta visual de color rojo si `spd > 90 km/h`[cite: 1, 3].
- **Flujo Principal:**
  1. El componente frontend de cuadro de instrumentos recibe el evento WebSocket de la unidad seleccionada[cite: 1, 3].
  2. Extrae los valores de velocidad y RPM[cite: 1, 3].
  3. Ejecuta la animación de transición de los punteros o gráficos SVG reflejando los nuevos valores[cite: 1, 3].
  4. Si `spd > 90.0`, activa una etiqueta intermitente de alerta: "Exceso de Velocidad en Carretera (> 90 km/h)" conforme a la fiscalización de SUTRAN.
  5. Si `rpm > 2200`, resalta el tacómetro en rojo indicando mala praxis de conducción o forzamiento de marcha en pendientes de altura[cite: 1, 3].
  6. Mantiene el refresco continuo mientras la ventana continúe visible.
- **Flujos Alternativos:**
  - *2a. Unidad detenida con motor encendido (Ralentí):* Si `spd == 0` y `rpm > 500`, el sistema muestra el velocímetro en 0 y una etiqueta informativa: "Vehículo en ralentí (Motor en marcha sin desplazamiento)"[cite: 1, 3].
- **Excepciones:**
  - *2b. Pérdida del PID de RPM en bus CAN:* Si el cable OBD se desconecta parcialmente y solo reporta GPS, el tacómetro muestra guiones (`-- RPM`) y el velocímetro continúa operando por cálculo satelital[cite: 1, 3].
- **Postcondiciones:**
  - Fiscalización operativa de seguridad vial y control del régimen de trabajo mecánico del motor en ruta[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-OPER-03: El límite máximo legal de velocidad configurado para ómnibus de transporte interprovincial de pasajeros en carreteras peruanas es de 90 km/h; cualquier registro sostenido por más de 10 segundos por encima de este valor debe generar automáticamente una incidencia operativa de exceso de velocidad.