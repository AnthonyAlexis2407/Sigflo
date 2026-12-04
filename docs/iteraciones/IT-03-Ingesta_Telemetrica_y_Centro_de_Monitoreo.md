# Iteración 3: Ingesta Telemétrica y Centro de Monitoreo

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

## 1. Objetivo Estratégico y Técnico
Implementar el "corazón reactivo" del sistema. Esta iteración debe resolver la alta disponibilidad y la concurrencia masiva para procesar, validar, persistir y emitir en vivo miles de mensajes telemétricos por segundo provenientes de la flota interprovincial.

## 2. Alcance y Desglose de Tareas
**Módulos Cubiertos:** M05 (Ingesta Telemétrica y Persistencia), M06 (Monitoreo Cartográfico).
- **Épica 1: Stream Processing:** Recepción MQTT, deserialización JSON, validación de rangos físicos, y persistencia (RF049-RF058).
- **Épica 2: Sincronización Offline:** Gestión de telemetría represada por falta de señal móvil (RF053-RF055).
- **Épica 3: Centro de Control Reactivo:** Mapa en tiempo real, WebSockets, semaforización de estados y paneles de telemetría viva (RF059-RF068).
- **Tareas Técnicas:** 
  - Despliegue de Broker MQTT (ej. EMQX).
  - Implementación de TimescaleDB para hypertablas de series temporales.
  - Implementación de Redis Pub/Sub y servidor WebSocket (ej. Socket.io).

## 3. Requerimientos No Funcionales Clave y Métricas de Éxito
- **Rendimiento UI (RNF001):** Latencia de renderizado en el navegador web < 1 segundo para animar los buses a 50 FPS.
- **Latencia de Red (RNF002):** Tiempo extremo a extremo (Sensor -> UI) inferior a 5.0 segundos bajo red celular 4G.
- **Persistencia de Alto Volumen (RNF020):** La base de datos debe insertar tramas sin bloqueos utilizando hipertablas.

## 4. Reglas de Negocio Estrictas
- **RN-ING:** Prohibido usar reloj del servidor (`NOW()`) para registrar tramas; la "marca de tiempo" debe ser la del sensor físico GPS. 
- **RN-MON:** Tramas históricas (enviadas tras recuperar señal) NO deben enviarse por WebSockets al panel en vivo para no causar "saltos en el tiempo" en el mapa del coordinador.

## 5. Entregables y Criterios de Aceptación
- Cumplimiento de **CA-05-Ingesta_Telemetrica_y_Persistencia.md**
- Cumplimiento de **CA-06-Monitoreo_Cartografico_y_Centro_de_Control.md**

## 6. Fundamentación Científica (Estado del Arte)
Diversos estudios sobre estimación de consumo energético y desempeño de sensores (como *Estimating Energy Consumption of BEVs Using Vehicle Sensor Data*) evidencian la criticidad de mantener una alta frecuencia de muestreo (1Hz). El uso de MQTT con QoS=1 y el patrón de "Suscripción Compartida" (*Shared Subscriptions*) es el estándar industrial académico para distribuir la carga de lectura de miles de sensores hacia múltiples contenedores backend sin perder ni duplicar paquetes.

## 7. Riesgos Técnicos y Mitigación
- **Riesgo:** Caída del backend por "Tormenta de Red" cuando decenas de buses recuperan señal simultáneamente y envían su historial completo.
- **Mitigación:** Desacoplamiento de la ingesta y la base de datos utilizando colas en memoria e hilos independientes para no bloquear el Event Loop (Node.js/FastAPI).
