### RF061: Visualizar estado del vehículo mediante semaforización en el icono del mapa
- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Motor Predictivo de Machine Learning, Motor de Reglas Operativas[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá dinamizar la apariencia cromática del marcador de cada vehículo en el mapa cartográfico conforme a un código unificado de semaforización operativo y de salud mecánica: Verde (Salud normal y viaje conforme), Ámbar (Advertencia predictiva leve o desvío de itinerario), Rojo (Alerta crítica de falla mecánica inminente o parada no planificada grave) y Gris (Unidad desconectada o en zona de sombra celular prolongada)[cite: 1, 3].
- **Precondiciones:**
  1. El vehículo se encuentra renderizado en el mapa de monitoreo (RF060)[cite: 1, 3].
- **Datos de Entrada:**
  - `estado_salud_mecanica`: Enumerador derivado de la inferencia ML ('NORMAL', 'ADVERTENCIA', 'CRITICO')[cite: 1, 3].
  - `evento_operativo`: Enumerador derivado de reglas espaciales ('EN_RUTA_OK', 'PARADA_NO_PLANIFICADA', 'DESVIO_RUTA')[cite: 1, 3].
  - `ultimo_contacto_segundos`: Entero indicando el tiempo transcurrido desde la última trama telemétrica recibida[cite: 1, 3].
- **Datos de Salida:**
  - Marcador vehicular con estilo visual y color SVG dinámico:
    - **Verde (#2E7D32):** Operación conforme y sin riesgos mecánicos[cite: 1, 3].
    - **Ámbar (#F57F17):** Riesgo moderado de degradación mecánica o retraso en parada autorizada[cite: 1, 3].
    - **Rojo parpadeante (#C62828):** Inferencia de falla crítica (RF100) o parada no planificada detectada (RF073)[cite: 1, 3].
    - **Gris (#757575):** Desconectado (tiempo sin datos > 120 segundos)[cite: 1, 3].
- **Flujo Principal:**
  1. El frontend recibe la actualización de estado del bus a través del WebSocket[cite: 1, 3].
  2. Evalúa en cascada las condiciones de prioridad:
     a) ¿`ultimo_contacto_segundos > 120`? $\rightarrow$ Asigna color **Gris**[cite: 1, 3].
     b) ¿Existe `PARADA_NO_PLANIFICADA` activa o `estado_salud == 'CRITICO'`? $\rightarrow$ Asigna color **Rojo** y activa animación CSS de pulso parpadeante[cite: 1, 3].
     c) ¿Existe advertencia preventiva de taller o exceso de permanencia en escala? $\rightarrow$ Asigna color **Ámbar**[cite: 1, 3].
     d) Si no se cumple ninguna de las anteriores $\rightarrow$ Asigna color **Verde**[cite: 1, 3].
  3. Modifica la clase de estilo SVG del marcador del vehículo en el DOM del mapa.
  4. Si el estado cambia a Rojo, emite un aviso sonoro configurable en la consola del Centro de Control y sitúa la unidad en el tope del panel lateral de atención prioritaria.
- **Flujos Alternativos:**
  - *2a. Normalización de estado:* Al confirmarse la atención de una parada o subsanarse una alerta, el color conmuta automáticamente de Rojo a Verde sin intervención del operador.
- **Excepciones:**
  - *1a. Datos de estado inconsistentes:* En caso de ambigüedad de banderas, el sistema prioriza por defecto el estado de mayor severidad (criterio de seguridad defensiva *Fail-Safe*).
- **Postcondiciones:**
  - El Centro de Control identifica visualmente en milisegundos qué unidades requieren intervención prioritaria en toda la red nacional de transporte[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-03: La severidad de seguridad mecánica y las paradas no planificadas tendrán siempre prioridad visual absoluta por sobre el estado de conectividad (un bus con falla crítica desconectado se representará con un borde rojo intermitente sobre fondo gris)[cite: 1, 3].