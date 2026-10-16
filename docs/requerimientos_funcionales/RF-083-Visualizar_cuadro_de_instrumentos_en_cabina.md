### RF083: Visualizar cuadro de instrumentos en cabina (velocímetro telemétrico)
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Módulo IoT en Borde (Bluetooth BLE / WiFi local o WebSocket Celular)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** La aplicación móvil deberá ofrecer una pantalla principal de soporte ergonómico ("Modo Cuadro de Instrumentos") diseñada bajo principios de baja distracción y alto contraste para cabina de conducción, visualizando en dígitos de gran formato la velocidad instantánea telemétrica, el límite máximo legal de la vía (90 km/h), el tacómetro de RPM y las alertas técnicas de motor en tiempo real[cite: 1, 3].
- **Precondiciones:**
  1. El conductor ha confirmado la unidad vehicular a operar (RF082)[cite: 1, 3].
  2. El teléfono se encuentra colocado en el soporte fijo del parabrisas/tablero de cabina.
- **Datos de Entrada:**
  - Flujo telemétrico recibido vía socket local o WebSocket de nube: `spd` (velocidad), `rpm`, `temp` (refrigerante), límite de velocidad del tramo vial[cite: 1, 3].
- **Datos de Salida:**
  - Interfaz de usuario con velocímetro digital de gran tamaño (números de al menos 72 pt), barra perimetral de RPM y testigos luminosos de estado de enlace y temperatura de motor[cite: 1, 3].
- **Flujo Principal:**
  1. La aplicación activa la vista de cuadro de instrumentos y adquiere bloqueo de suspensión de pantalla (*WakeLock*) para impedir que el panel del teléfono se apague durante el viaje.
  2. Se suscribe al flujo de telemetría de su propia unidad vehicular[cite: 1, 3].
  3. A cada segundo, el velocímetro digital refresca su lectura numérica con la velocidad satelital provista por el hardware IoT (`spd`)[cite: 1, 3].
  4. Si la velocidad se mantiene por debajo de 90.0 km/h:
     - El indicador numérico permanece en color blanco o verde sobre fondo negro oscuro.
  5. Si la velocidad excede los 90.0 km/h:
     - Los dígitos cambian a color rojo intenso, el teléfono emite una vibración continua en cabina y una advertencia acústica sintetizada ("Atención: Reduzca la velocidad").
  6. En la parte inferior de la pantalla se despliega de forma permanente el estado de conexión del sensor IoT (RF084) y la conectividad de red (RF085)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Enlace directo local Bluetooth BLE con el sensor:* Si el microcontrolador del bus cuenta con Bluetooth BLE y se encuentra emparejado con el smartphone, la app lee la velocidad y RPM directamente por radiofrecuencia local de corto alcance con latencia inferior a 50 milisegundos, operando con fluidez incluso en zonas de cero cobertura celular[cite: 1, 3].
- **Excepciones:**
  - *2b. Pérdida total de datos telemétricos:* Si no se reciben tramas en más de 10 segundos, el velocímetro muestra guiones parpadeantes (`-- km/h`) y activa el testigo de fallo de enlace con el sensor[cite: 1, 3].
- **Postcondiciones:**
  - El conductor dispone de un panel visual de asistencia que fomenta la conducción segura y el respeto a la normativa de velocidad interprovincial.
- **Reglas de Negocio y Validaciones:**
  - RN-APP-03: La pantalla de cuadro de instrumentos debe bloquear totalmente cualquier botón de configuración o menú interactivo mientras el vehículo registre una velocidad superior a 5.0 km/h para evitar distracciones operativas al volante.