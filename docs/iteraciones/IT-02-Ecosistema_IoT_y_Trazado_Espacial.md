# Iteración 2: Ecosistema IoT y Trazado Espacial

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

## 1. Objetivo Estratégico y Técnico
Vincular el mundo físico al digital mediante el aprovisionamiento de dispositivos de hardware y la delimitación matemática de las zonas de operación. Se configurarán las restricciones espaciales mediante polígonos y trazados vectoriales (geocercas) sobre los cuales transitarán las unidades.

## 2. Alcance y Desglose de Tareas
**Módulos Cubiertos:** M03 (Dispositivos IoT), M04 (Rutas y Geocercas).
- **Épica 1: Aprovisionamiento IoT:** Registro de microcontroladores (MACs), generación de credenciales MQTT individuales, vinculación lógica `1:1` Dispositivo-Vehículo (RF025-RF034).
- **Épica 2: Motor Espacial y Rutas:** Carga de trazados GeoJSON, cálculo algorítmico del polígono del corredor de tolerancia, configuración geodésica de paradas autorizadas (RF035-RF048).
- **Tareas Técnicas:** 
  - Activación de extensión `PostGIS` en PostgreSQL.
  - Implementación de algoritmos `ST_Buffer` e índices `GiST`.
  - Asignación de itinerarios a unidades vehiculares.

## 3. Requerimientos No Funcionales Clave y Métricas de Éxito
- **Interoperabilidad Espacial (RNF052, RNF053):** Todo trazado y geocerca debe ingresar y salir del sistema en formato universal `GeoJSON` (EPSG:4326).
- **Escalabilidad (RNF035):** Las consultas espaciales deben ejecutarse en tiempo sub-logarítmico gracias a indexación R-Tree.

## 4. Reglas de Negocio Estrictas
- **RN-HW:** Unicidad obligatoria de la MAC address. Un vehículo no puede tener dos dispositivos activos, ni un dispositivo puede estar en dos vehículos.
- **RN-RUT:** Cálculo del buffer lateral (50m a 500m) debe realizarse sobre proyecciones métricas (UTM) antes de regresar a grados decimales WGS84 para evitar distorsiones del elipsoide terrestre. Las paradas autorizadas deben tener un tiempo máximo de permanencia lógico.

## 5. Entregables y Criterios de Aceptación
- Cumplimiento de **CA-03-Dispositivo_IoT.md**
- Cumplimiento de **CA-04-Rutas_geocercas.md**

## 6. Fundamentación Científica (Estado del Arte)
El aprovisionamiento seguro de dispositivos IoT es un pilar crítico analizado en implementaciones de VANETs (Vehicular Ad-hoc Networks). Por otro lado, la literatura sobre control logístico demuestra que la precisión de las geocercas está severamente afectada por el "ruido blanco" del GPS en carretera. Por ello, el uso de anchos de corredor dinámicos y funciones geoespaciales avanzadas mitiga drásticamente los falsos positivos de desvío de ruta.

## 7. Riesgos Técnicos y Mitigación
- **Riesgo:** Generación de polígonos con auto-intersecciones o geometrías inválidas al subir un GeoJSON corrupto.
- **Mitigación:** Aplicación de funciones topológicas validadoras (`ST_IsValid`, `ST_MakeValid`) al momento de ingestar el trazado (RF036).
