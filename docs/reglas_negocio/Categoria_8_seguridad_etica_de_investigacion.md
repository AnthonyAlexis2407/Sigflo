### RN-ETI-001: Disociación de Identidad y Consentimiento Informado
- **Categoría:** Ética de Investigación / Cumplimiento Normativo (Ley N° 29733)
- **Descripción:** Los datos telemétricos vehiculares capturados en carretera deben analizarse y almacenarse asociados estrictamente a la unidad vehicular (activo físico) y no como instrumento de fiscalización o control laboral invasivo del conductor individual. Toda exportación o divulgación de datos para la tesis de grado debe procesarse con identificadores seudónimos anónimos irreversibles (`COND-HASH-XXXX`).
- **Sustento en Tesis:** Consideraciones éticas de la investigación (Capítulo III, apartado 3.4.2) y Modelo de acta de consentimiento informado (Anexo 08).
- **Implementación Técnica:**
  - Script de Exportación: Aplicación mandatoria de función hash HMAC-SHA256 con salt del servidor sobre los campos DNI y nombres antes de emitir archivos CSV o Excel (RF139).

### RN-ETI-002: Inmutabilidad y Auditoría de Descargas Masivas
- **Categoría:** Seguridad de la Información / Rendición de Cuentas
- **Descripción:** Toda operación de exportación masiva de series temporales telemétricas o historiales de costos debe generar un asiento automático e inmutable en la tabla `LOG_AUDITORIA_EXPORTACIONES`, registrando el usuario solicitante, la dirección IP de origen, la cantidad de filas extraídas y la marca temporal precisa, impidiendo la extracción no controlada de datos corporativos.
- **Sustento en Tesis:** Requerimiento RNF-04 (Tabla 15) y gobernanza de datos para jurados evaluadores (Anexo 06).
- **Implementación Técnica:**
  - Middleware de Exportación: Inserción de auditoría obligatoria en la misma transacción de despacho del archivo descargable.