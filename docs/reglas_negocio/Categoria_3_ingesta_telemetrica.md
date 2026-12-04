### RN-TEL-001: Inmutabilidad y Soberanía del Timestamp de Captura

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Categoría:** Integridad de Datos / Series Temporales
- **Descripción:** Toda lectura telemétrica debe indexarse en la base de datos de series temporales utilizando la estampa de tiempo UTC original generada por el microcontrolador en el instante exacto de la medición física del sensor (`ts`). Bajo ninguna circunstancia se permitirá utilizar el reloj del servidor de ingesta como marca de tiempo de la serie temporal, garantizando la consistencia analítica de los datos sincronizados en diferido tras pérdidas de red.
- **Sustento en Tesis:** Definición conceptual de Serie de Tiempo (Tabla 12), soporte a entornos de conectividad intermitente (Capítulo II) y Anexo 03.
- **Implementación Técnica:**
  - Base de Datos (TimescaleDB): Clave primaria compuesta obligatoria `PRIMARY KEY (id_dispositivo, marca_tiempo)`.
  - Ingesta Backend: La columna temporal se puebla estrictamente con `to_timestamp(payload.ts / 1000.0)`.

### RN-TEL-002: Autonomía Local y Política de Vaciado de Buffer Offline
- **Categoría:** Tolerancia a Fallos / Hardware en Borde
- **Descripción:** Ante la pérdida de señal celular, el hardware embarcado deberá almacenar localmente la telemetría continua a 1 Hz garantizando una autonomía mínima de doce (12) horas. Al restablecerse la red, los datos deberán enviarse en paquetes por lotes marcados con el flag `offline_sync = true`, y ningún dato local podrá ser purgado de la memoria física hasta que el broker MQTT emita la confirmación formal de recepción (PUBACK en QoS 1).
- **Sustento en Tesis:** Requerimiento RNF-03 (Tabla 15), cómputo en el borde ante intermitencia 4G (Capítulo II, bases teóricas) y Tabla 7.
- **Implementación Técnica:**
  - Firmware Borde: Puntero de lectura en tarjeta MicroSD/Flash que solo avanza tras la recepción del ACK del broker.
  - Backend Ingesta: Despacho de tramas con `offline_sync = true` hacia la base de datos sin disparar eventos reactivos de visualización en vivo en el mapa.

### RN-TEL-003: Filtrado de Ruido y Validación de Rango Físico
- **Categoría:** Calidad de Datos / Validación de Ingeniería
- **Descripción:** El sistema descartará lecturas aisladas con magnitudes incompatibles con la física automotriz de vehículos comerciales pesados: velocidad $> 140\text{ km/h}$, temperatura de motor fuera del rango $[-20^\circ\text{C}, 130^\circ\text{C}]$, RPM $> 4500$, o coordenadas fuera del elipsoide territorial peruano extendido. Dichas lecturas se aislarán en un registro de anomalías sin incorporarse al entrenamiento de modelos.
- **Sustento en Tesis:** Preprocesamiento y filtrado de señales en el borde (Figura 14) e Indicador X1.1 (Anexo 02).
- **Implementación Técnica:**
  - Pipeline de Ingesta: Validador de rangos que conmuta el atributo `calidad_dato` a `DESCARTADO_RANGO` ante variables incoherentes, impidiendo su almacenamiento en las series limpias.