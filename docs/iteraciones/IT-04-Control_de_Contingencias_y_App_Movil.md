# Iteración 4: Control de Contingencias y Aplicación Móvil

## 1. Objetivo Estratégico y Técnico
Cerrar el ciclo operativo comunicando directamente el sistema central con la cabina del bus. Esta iteración automatiza la fiscalización espacial (desvíos y detenciones largas) y habilita a los conductores para recibir instrucciones y justificar incidencias operativas a través de una aplicación nativa.

## 2. Alcance y Desglose de Tareas
**Módulos Cubiertos:** M07 (Gestión de Paradas), M08 (Aplicación Móvil).
- **Épica 1: Fiscalización Espacial Automática:** Algoritmos que determinan si una detención de >3 minutos ocurrió dentro o fuera de una geocerca permitida, detonando alertas de "Parada No Planificada" (RF069-RF080).
- **Épica 2: Interfaz en Cabina (App Móvil):** Login del conductor, velocímetro digital offline, recepción de notificaciones Push, subida de evidencia fotográfica para justificar detenciones (RF081-RF095).
- **Tareas Técnicas:** 
  - Integración espacial en tiempo real `ST_Contains`.
  - Desarrollo de App Móvil (Kotlin/Flutter).
  - Implementación de Firebase Cloud Messaging (FCM) y base local (SQLite/Room).

## 3. Requerimientos No Funcionales Clave y Métricas de Éxito
- **Batería y Rendimiento (RNF050, RNF051):** Consumo RAM de la App < 150MB, y drenaje de batería < 5% por hora de uso con pantalla encendida.
- **Compatibilidad (RNF048):** Funcionalidad garantizada desde Android 9.0 (API 28).
- **Funcionamiento Offline (RNF053):** La app debe almacenar fotos y justificaciones de manera local si no hay internet y subirlas automáticamente al reconectar.

## 4. Reglas de Negocio Estrictas
- **RN-FISC:** Ningún usuario (ni conductor ni supervisor) puede anular una Parada No Planificada detectada algorítmicamente. Solo puede ser "Justificada" o "Confirmada como Infracción" formalmente.
- **RN-APP:** Interfaz de Alto Contraste para la noche. Imposibilidad de evadir la ventana emergente de justificación de parada.

## 5. Entregables y Criterios de Aceptación
- Cumplimiento de **CA-07-Gestión_de_Paradas_No_Planificadas.md**
- Cumplimiento de **CA-08-Aplicacion_Movil_del_Conductor.md**

## 6. Fundamentación Científica (Estado del Arte)
Los artículos centrados en *Driver Management* establecen que las distracciones en cabina (HMI) reducen severamente la seguridad vial. SIGFLO adopta un paradigma de Interfaz Móvil Pasiva ("Distraction-Free"): el conductor solo interactúa cuando el vehículo está a velocidad 0 km/h y bloqueado por un evento de contingencia, delegando toda la fiscalización geolocalizada al backend en la nube.

## 7. Riesgos Técnicos y Mitigación
- **Riesgo:** Falsas alarmas por pérdida momentánea de satélites o velocidad a 0 km/h en congestiones de tráfico.
- **Mitigación:** Umbral mínimo de inmovilidad (180 segundos ininterrumpidos a < 2km/h) y filtro de persistencia temporal para confirmar el abandono del corredor (exigencia de múltiples puntos GPS sucesivos fuera de la zona legal).
