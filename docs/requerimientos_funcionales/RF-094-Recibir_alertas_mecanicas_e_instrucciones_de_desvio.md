### RF094: Recibir alertas mecánicas e instrucciones de auxilio o desvío a taller
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Coordinador de Operaciones, Servicio de Notificaciones Push / WebSocket[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** La aplicación móvil deberá actuar como receptor y canalizador directo de instrucciones técnicas y operativas de auxilio despachadas por el Centro de Control ante la predicción de fallas mecánicas críticas por Machine Learning (RF012), mostrando en cabina avisos sonoros de precaución, el nombre y teléfono del centro mecánico asignado y una ruta guiada en mapa para ordenar el desvío preventivo de la unidad hacia el taller de auxilio más próximo[cite: 1, 3].
- **Precondiciones:**
  1. La app móvil se encuentra enlazada y operando en la unidad vehicular (RF082)[cite: 1, 3].
  2. Operaciones ha emitido o derivado una Solicitud de Auxilio Mecánico hacia un taller (RF012, RF013, RF017)[cite: 1, 3].
- **Datos de Entrada:**
  - Paquete de comando recibido vía push o socket:
    `{"tipo": "ORDEN_AUXILIO_MECANICO", "id_solicitud": "UUID", "subsistema_afectado": "Sistema de Frenos / Rodamiento", "severidad": "CRITICO", "taller_nombre": "Taller Autorizado San Mateo", "taller_lat": -11.75, "taller_lon": -76.30, "telefono_contacto": "964123456", "instruccion": "Reduzca velocidad a máx 40 km/h y desvíese a taller en km 92"}`[cite: 1, 3].
- **Datos de Salida:**
  - Tarjeta de aviso de auxilio en cabina con colores de alta visibilidad (Ámbar o Rojo según severidad)[cite: 1, 3].
  - Emisión de aviso sonoro sintetizado: "Atención: Instrucción técnica de operaciones recibida"[cite: 1, 3].
  - Botón táctil "Ver Ruta hacia Taller de Auxilio" que lanza el trazado cartográfico en la app móvil o enlaza con el navegador GPS (Google Maps / Waze)[cite: 1, 3].
- **Flujo Principal:**
  1. La app móvil recibe la instrucción técnica de auxilio despachada desde el Centro de Control[cite: 1, 3].
  2. Reproduce una señal acústica distintiva de atención técnica en cabina[cite: 1, 3].
  3. Despliega en la mitad superior de la pantalla una tarjeta de alerta con tipografía grande:
     - "INSTRUCCIÓN MECÁNICA PREVENTIVA DE OPERACIONES"[cite: 1, 3]
     - Diagnóstico anticipado: "Degradación detectada en [Subsistema]"[cite: 1, 3].
     - Instrucción: "Diríjase de inmediato al [Nombre del Taller]"[cite: 1, 3].
     - Distancia proyectada: "A [X] km de su posición actual"[cite: 1, 3].
  4. Muestra un botón directo para llamar al jefe de turno del taller asignado con un solo toque[cite: 1, 3].
  5. Muestra el botón "Navegar a Taller", el cual, al ser presionado, despliega el trazado de desvío hacia las coordenadas geográficas del centro de asistencia asignado[cite: 1, 3].
  6. El conductor presiona el botón "Confirmar Recepción de Instrucción", el cual despacha un acuse de recibo inmediato a la consola del Coordinador informando que el chofer ya está informado del desvío[cite: 1, 3].
- **Flujos Alternativos:**
  - *5a. Navegación externa:* Al presionar "Navegar a Taller", si el chofer prefiere navegación paso a paso con voz, la app genera un Intent geográfico estándar (`geo:lat,lon?q=Taller`) abriendo la aplicación de mapas preferida en el dispositivo.
- **Excepciones:**
  - *1a. Recepción en zona sin red vía canal de contingencia:* Si no hay internet móvil en el teléfono pero el hardware IoT del bus recibió un comando de auxilio por paquete SMS satelital o canal de datos celular dedicado, el microcontrolador transmite el aviso a la tablet de cabina por conexión Bluetooth local garantizando la entrega de la orden de desvío[cite: 1, 3].
- **Postcondiciones:**
  - El conductor recibe oportunamente el soporte técnico y la orden de detención preventiva antes de que una degradación incipiente se traduzca en una rotura catastrófica de motor o accidente en carretera[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-14: La alerta de instrucción mecánica en cabina permanecerá anclada visualmente en el panel del conductor hasta que la unidad arribe físicamente al taller asignado o el Coordinador de Operaciones cancele la orden desde el Centro de Control[cite: 1, 3].