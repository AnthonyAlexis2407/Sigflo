### RF062: Acceder a panel flotante de telemetría instantánea al hacer clic en un vehículo

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Motor Cartográfico Web, Servicio de Telemetría[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al interactuar el usuario (mediante clic o toque) sobre cualquier vehículo en el mapa cartográfico, el sistema deberá desplegar de forma instantánea una ventana modal flotante (*Drawer* lateral o *Card* interactiva) mostrando la información operativa consolidada del bus, datos del conductor al volante, servicio interprovincial que cumple, últimos parámetros telemétricos de motor recibidos y un acceso directo a la justificación causal de IA explicable en caso de anomalía[cite: 1, 3].
- **Precondiciones:**
  1. El mapa cartográfico de monitoreo se encuentra activo con unidades visibles (RF059)[cite: 1, 3].
- **Datos de Entrada:**
  - Evento de clic sobre el marcador del vehículo portando el `id_unidad`[cite: 1, 3].
- **Datos de Salida:**
  - Panel lateral flotante renderizado conteniendo:
    - Cabecera: Placa vehicular, Marca/Modelo, Estado operativo actual[cite: 1, 3].
    - Tripulación: Nombres del Conductor Titular y Copiloto con fotografía y enlace de llamada directa[cite: 1, 3].
    - Servicio: Ruta asignada, hora de partida, terminal de destino y porcentaje de trayecto completado[cite: 1, 3].
    - Cuadro telemétrico en vivo: Velocidad, RPM, Temperatura de motor, Presión de aceite y Nivel de vibración (RF063, RF064, RF065)[cite: 1, 3].
    - Acciones rápidas: "Ver Diagnóstico XAI" (RF011), "Contactar Conductor", "Declarar Emergencia"[cite: 1, 3].
- **Flujo Principal:**
  1. El Coordinador hace clic sobre el icono de un ómnibus en el mapa[cite: 1, 3].
  2. El mapa centra suavemente la cámara sobre el vehículo seleccionado (*panTo*)[cite: 1, 3].
  3. El frontend abre el panel lateral derecho con una animación de deslizamiento.
  4. Recupera del estado local los últimos datos consolidados de telemetría de esa unidad[cite: 1, 3].
  5. Si el bus presenta una alerta activa de mantenimiento predictivo, resalta una tarjeta de advertencia en la parte superior del panel indicando: "Riesgo de degradación mecánica detectado por Machine Learning"[cite: 1, 3].
  6. El panel queda en escucha activa de los eventos WebSocket de esa unidad en particular, actualizando los indicadores numéricos a cada segundo en tiempo real mientras el panel permanezca abierto[cite: 1, 3].
  7. El usuario puede cerrar el panel haciendo clic fuera de él o sobre el botón de cierre.
- **Flujos Alternativos:**
  - *1a. Selección desde lista lateral:* Si el operador selecciona un vehículo desde la lista de texto de la flota, el sistema ejecuta la misma acción: centra el mapa sobre el bus y abre su panel telemétrico flotante[cite: 1, 3].
- **Excepciones:**
  - *4a. Unidad sin datos telemétricos históricos:* Si es un vehículo recién registrado que aún no emite tramas, el panel se despliega mostrando sus datos de catálogo y la leyenda: "Sin telemetría registrada hasta el momento"[cite: 1, 3].
- **Postcondiciones:**
  - Inspección técnica y operativa profunda de una unidad en ruta sin abandonar la vista cartográfica general[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MON-04: La apertura y renderizado del panel flotante no debe provocar una recarga de la capa cartográfica ni congelar las animaciones de los demás vehículos en el mapa.