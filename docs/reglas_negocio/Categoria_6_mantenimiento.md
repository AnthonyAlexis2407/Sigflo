### RN-MAN-001: Inmutabilidad Correlativa de la Orden de Trabajo (OT)
- **Categoría:** Trazabilidad Legal / Auditoría
- **Descripción:** El código de la Orden de Trabajo técnica debe generarse con numeración correlativa estricta anual (`OT-YYYY-XXXXXX`) de forma automática e incremental en base de datos. No se admiten saltos de correlativo, eliminación de órdenes ni reasignación de códigos a otros vehículos.
- **Sustento en Tesis:** Ficha de análisis documental de bitácoras de taller (Tabla 30) y trazabilidad del proceso TO-BE (Figura 13).
- **Implementación Técnica:**
  - Base de Datos: Secuencia bloqueante `CREATE SEQUENCE sec_ot_correlativo_anual;` vinculada a trigger generador de código alfanumérico.

### RN-MAN-002: Calificación Supervisada Mandatoria para Cierre de OT
- **Categoría:** Calidad de Datos / Retroalimentación de IA
- **Descripción:** Ninguna Orden de Trabajo originada por una predicción automática de Machine Learning podrá cerrarse formalmente sin que el Jefe de Taller califique de forma binaria el resultado del modelo como 'Verdadero Positivo' o 'Falso Positivo', documentando el diagnóstico real confirmado en fosa y los componentes sustituidos.
- **Sustento en Tesis:** Lazo de retroalimentación del modelo predictivo (Figura 14) y matriz de confusión (Figura 9).
- **Implementación Técnica:**
  - Backend: El endpoint `POST /api/v1/mantenimiento/ordenes/{id}/cerrar` valida que `resultado_predictivo IN ('VERDADERO_POSITIVO', 'FALSO_POSITIVO')` y `diagnostico_real IS NOT NULL`, retornando HTTP 422 si falta la calificación.

### RN-MAN-003: Bloqueo de Despacho Comercial de Unidades en Taller
- **Categoría:** Restricción Operativa / Seguridad Vial
- **Descripción:** Una unidad vehicular que mantenga una Orden de Trabajo abierta o figure en estado 'EN_TALLER' queda inhabilitada de forma automática para la programación o despacho de viajes comerciales interprovinciales en el módulo de operaciones.
- **Sustento en Tesis:** Delimitación de unidades aptas (Tabla 2) y matriz metodológica de procesos (Tabla 34).
- **Implementación Técnica:**
  - Backend Operaciones: El servicio de despacho de itinerarios consulta el estado de la unidad; si `estado != 'DISPONIBLE'` o existe una OT en estado `ABIERTA` o `EN_PROCESO`, rechaza la asignación con HTTP 412 Precondition Failed.

### RN-MAN-004: Trazabilidad Contable Estricta de Costos Directos
- **Categoría:** Integridad Financiera / Cálculo de Indicadores
- **Descripción:** Todo cierre de Orden de Trabajo debe liquidar y desglosar obligatoriamente los costos directos de la intervención expresados en moneda nacional (Soles - PEN): costo de repuestos, costo de mano de obra mecánica y costo de auxilio de grúa/viáticos (si aplicó). Si la reparación fue cubierta por garantía del fabricante, el costo neto registrado será S/. 0.00 con la justificación contractual adjunta.
- **Sustento en Tesis:** Dimensión Y2 (Impacto económico, Tabla 4) y Ficha de análisis documental (Tabla 30).
- **Implementación Técnica:**
  - Base de Datos: `CHECK (costo_repuestos >= 0 AND costo_mano_obra >= 0 AND costo_auxilio_vial >= 0)`.
  - Backend: Cálculo forzado de `costo_total = costo_repuestos + costo_mano_obra + costo_auxilio_vial`.