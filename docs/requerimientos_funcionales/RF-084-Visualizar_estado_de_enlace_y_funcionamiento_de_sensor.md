### RF084: Visualizar estado de enlace y funcionamiento del sensor IoT vehicular

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Dispositivo IoT Embebido (Borde)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** La aplicación móvil deberá desplegar de forma permanente en la esquina superior del panel de conducción un testigo gráfico que informe al conductor si el módulo de telemetría físico instalado en el chasis/motor del ómnibus se encuentra operando, capturando variables y comunicándose correctamente con los sensores internos (puerto OBD-II, GPS y vibración)[cite: 1, 3].
- **Precondiciones:**
  1. Conductor con sesión activa en modo ruta (RF083)[cite: 1, 3].
- **Datos de Entrada:**
  - Señal de latido telemétrico (*heartbeat*) emitida por el módulo IoT o estado devuelto por el socket: `estado_hardware` ('OPERATIVO', 'FALLA_SENSOR_CAN', 'SIN_SENAL_GPS', 'DESCONECTADO')[cite: 1, 3].
- **Datos de Salida:**
  - Icono indicador visual en pantalla:
    - **Verde fijo:** Sensor IoT funcionando con captura completa de CAN y GPS[cite: 1, 3].
    - **Amarillo fijo:** Sensor operativo pero con pérdida parcial de subsistema (ej. sin bloqueo de satélites GPS en túnel o cable CAN desconectado)[cite: 1, 3].
    - **Rojo parpadeante:** Hardware telemétrico apagado, desconectado de la energía del bus o con falla crítica de procesador[cite: 1, 3].
- **Flujo Principal:**
  1. La app móvil monitoriza la recepción de paquetes procedentes del dispositivo IoT emparejado[cite: 1, 3].
  2. Si las tramas llegan a la periodicidad esperada (1 Hz) conteniendo datos de motor y coordenadas válidas:
     - Mantiene el testigo en color Verde con la etiqueta "Sensor IoT: OK"[cite: 1, 3].
  3. Si transcurren más de 30 segundos sin que el hardware emita señal alguna:
     - El icono conmuta a color Rojo parpadeante y muestra el texto "Sensor IoT: Sin Comunicación"[cite: 1, 3].
  4. Al pulsar sobre el icono con el vehículo completamente detenido (`spd == 0`), se abre un cuadro de diálogo técnico de autodiagnóstico:
     - Alimentación eléctrica: 24V Conforme.
     - Enlace OBD CAN: Activo.
     - Antena GNSS/GPS: 9 satélites bloqueados.
     - Memoria MicroSD local: 95 % disponible[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Recuperación de señal:* Al restablecerse el flujo de datos del hardware, el icono retorna automáticamente a Verde sin intervención del conductor[cite: 1, 3].
- **Excepciones:**
  - *2a. Falla de puerto de diagnóstico:* Si el hardware reporta error de lectura CAN (trama sin RPM ni temperatura), el icono se tiñe de amarillo indicando: "Revisar acople físico de puerto OBD-II en taller"[cite: 1, 3].
- **Postcondiciones:**
  - El conductor conoce el estado de la instrumentación de su vehículo y puede reportar oportunamente anomalías técnicas del hardware a la empresa[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-04: El conductor no debe iniciar viaje interprovincial si el testigo del sensor IoT permanece en color rojo tras encender el contacto del vehículo.