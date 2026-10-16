### RN-FISC-001: Umbral Cinemático y Temporal de Parada No Planificada
- **Categoría:** Detección / Automatización de Reglas
- **Descripción:** Se declarará de forma automática una 'Parada No Planificada' cuando un vehículo en estado 'EN_RUTA' mantenga una velocidad sostenida inferior a 2.0 km/h durante un lapso continuo superior a 180 segundos (3 minutos) en una ubicación geográfica que no intersecte la geocerca de ninguna de las paradas autorizadas de la ruta asignada.
- **Sustento en Tesis:** Diagrama del proceso AS-IS vs. TO-BE (Figuras 12 y 13) y antecedente MoviGestion sobre fragmentación de coordinación en carretera.
- **Implementación Técnica:**
  - Motor de Eventos (Backend): Acumulador en Redis con ventana deslizante.
  - Consulta Espacial PostGIS: `ST_Contains(geocerca_poligono, ST_SetSRID(ST_MakePoint(lon, lat), 4326)) = false` para todas las paradas activas de la ruta.
  - Al superar los 180 s, se dispara el evento transaccional `DECLARAR_PARADA_NO_PLANIFICADA`.

### RN-FISC-002: Bloqueo de Interfaz Móvil y Obligatoriedad de Justificación
- **Categoría:** Flujo de Proceso / Control Operativo
- **Descripción:** La aplicación móvil del conductor no permitirá cerrar el aviso modal de parada no planificada ni reanudar la visualización ordinaria hasta que se transmita o almacene localmente (modo offline) un descargo con motivo catalogado y comentario explicativo mínimo de 10 caracteres.
- **Sustento en Tesis:** Automatización del reporte de incidencias en canal único frente a la informalidad de WhatsApp (Capítulo I, planteamiento del problema).
- **Implementación Técnica:**
  - Frontend Móvil: Modal bloqueante `setCancelable(false)`, interceptor de evento `onBackPressed` y validación local de formulario antes de liberar la pantalla de navegación.

### RN-FISC-003: Tolerancia Geográfica del Corredor Interprovincial (Geocerca de Vía)
- **Categoría:** Validación Espacial / Restricción
- **Descripción:** Una unidad se considerará fuera de ruta cuando su coordenada satelital diste más de 200 metros en línea perpendicular del eje central de la polilínea autorizada del corredor interprovincial. El evento de desvío solo se consolidará si la condición persiste por al menos tres (3) lecturas telemétricas consecutivas para filtrar desvíos aparentes por reflexiones de señal en cañones montañosos.
- **Sustento en Tesis:** Requerimiento funcional RF-11 (Tabla 14) y restricciones técnicas de conectividad en tramos de altura (Capítulo I, delimitación espacial).
- **Implementación Técnica:**
  - Base de Datos: `ST_DWithin(geometria_trazado::geography, ST_SetSRID(ST_MakePoint(lon, lat), 4326)::geography, 200) = false`.
  - Filtrado Temporal: Contador de persistencia temporal $N \ge 3$ antes de conmutar el estado del vehículo a 'DESVIO_DE_RUTA'.

### RN-FISC-004: Descanso Mínimo Obligatorio de Conducción en Asignaciones
- **Categoría:** Restricción / Seguridad Vial
- **Descripción:** El sistema bloqueará el despacho comercial de un conductor si este no acredita un intervalo de reposo ininterrumpido de al menos ocho (8) horas continuas entre la culminación de su último viaje interprovincial y el inicio del nuevo itinerario, en concordancia con la normativa del Reglamento Nacional de Administración de Transporte (RNAT - SUTRAN).
- **Sustento en Tesis:** Indicador de accidentabilidad de la flota (Dimensión Y3, Tabla 11) y mapa de procesos misionales (Figura 11).
- **Implementación Técnica:**
  - Backend: Al intentar invocar `POST /api/v1/operaciones/viajes`, el servicio verifica en `VIAJE_OPERATIVO` que `NOW() - MAX(fecha_llegada_real) >= INTERVAL '8 HOURS'` para el conductor titular y copiloto.