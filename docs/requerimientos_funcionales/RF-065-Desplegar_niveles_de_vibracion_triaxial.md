### RF065: Desplegar niveles de vibración triaxial en vivo

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones / Analista de Mantenimiento Predictivo
- **Actores Secundarios:** Panel Flotante Telemétrico[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá graficar en el panel de detalle telemétrico del bus un oscilograma o gráfico de barras en tiempo real con las componentes cuadráticas medias (Root Mean Square - RMS) de aceleración y vibración mecánica en los ejes ortogonales X (longitudinal), Y (lateral) y Z (vertical) capturadas por el sensor inercial montado en el chasis/motor, permitiendo identificar patrones anómalos de oscilación mecánica en el rodamiento o transmisión[cite: 1, 3].
- **Precondiciones:**
  1. Panel flotante de la unidad vehicular abierto (RF062)[cite: 1, 3].
  2. El hardware IoT embarcado cuenta con sensor acelerómetro/vibración activo (ej. MPU6050 / ADXL345)[cite: 1, 3].
- **Datos de Entrada:**
  - `vib_x`: Aceleración RMS en m/s² (Decimal)[cite: 1, 3].
  - `vib_y`: Aceleración RMS en m/s² (Decimal)[cite: 1, 3].
  - `vib_z`: Aceleración RMS en m/s² (Decimal)[cite: 1, 3].
- **Datos de Salida:**
  - Gráfico en tiempo real de tres barras verticales o líneas de tendencia temporal (ejes X, Y, Z) expresadas en m/s² con líneas de umbral normalizado según norma ISO 10816 de severidad de vibración de maquinaria[cite: 1, 3].
- **Flujo Principal:**
  1. El frontend recibe los tres valores de vibración de la trama telemétrica en vivo[cite: 1, 3].
  2. Grafica las magnitudes en el widget correspondiente:
     - Eje X (Aceleraciones bruscas y cabeceo longitudinal)[cite: 1, 3].
     - Eje Y (Fuerzas centrífugas, balanceo lateral y estabilidad de curva)[cite: 1, 3].
     - Eje Z (Impactos verticales, baches de calzada y vibraciones de alta frecuencia del bloque de motor/transmisión)[cite: 1, 3].
  3. Si la vibración en el eje Z supera el umbral de ingeniería (ej. > 15.0 m/s² sostenida en calzada regular):
     - La barra del eje Z conmuta a color ámbar o rojo[cite: 1, 3].
     - Muestra la advertencia: "Nivel de vibración mecánica elevado. Posible desbalance de cardán, soporte de motor o degradación de rodamiento"[cite: 1, 3].
  4. La gráfica mantiene un buffer deslizante mostrando los últimos 60 segundos de oscilaciones mecánicas del vehículo[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Discriminación por estado de la carretera:* Si la vibración en Z se incrementa simultáneamente a una disminución de la velocidad (`spd < 30 km/h`), el sistema clasifica el patrón como "Vibración por pavimento en mal estado / Afirmado" en lugar de falla de componente mecánico.
- **Excepciones:**
  - *1a. Sonda inercial descalibrada:* Si los tres ejes marcan 0.0 constante en movimiento, el sistema advierte: "Sensor de vibración no reporta variaciones dinámicas (Revisar fijación física del sensor)"[cite: 1, 3].
- **Postcondiciones:**
  - Visibilidad de la signatura de vibración que alimenta las capas de preprocesamiento del modelo de Machine Learning (RF096)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MEC-02: Las señales de vibración deben reportarse preprocesadas en el borde mediante valor RMS calculado sobre ventanas móviles para no saturar el canal de comunicación telemétrico con señales de muestreo en bruto[cite: 1, 3].