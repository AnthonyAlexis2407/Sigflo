### RF124: Registrar costos de repuestos y mano de obra de la intervención
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Jefe de Taller / Administrador / Responsable de Costos[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá consolidar y registrar en la Orden de Trabajo el desglose económico formal de la intervención de mantenimiento en moneda nacional (Soles - PEN), cuantificando el costo total de los repuestos y consumibles utilizados, el costo de las horas-hombre de mano de obra mecánica y los gastos auxiliares de auxilio vial (grúa o viáticos de cuadrilla), calculando el costo total de la intervención para la evaluación del Costo por Kilómetro (Y2)[cite: 1, 3].
- **Precondiciones:**
  1. Existe una Orden de Trabajo con diagnóstico y repuestos registrados (RF121, RF123)[cite: 1, 3].
  2. El usuario cuenta con permiso de gestión de costos de mantenimiento (`mantenimiento:costos`)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_orden`: UUIDv4 de la Orden de Trabajo[cite: 1, 3].
  - `costo_repuestos_pen`: Decimal no negativo representativo del valor acumulado de las piezas cambiadas[cite: 1, 3].
  - `costo_mano_obra_pen`: Decimal no negativo correspondiente a las horas-hombre facturadas por el personal de taller[cite: 1, 3].
  - `costo_auxilio_grua_pen`: Decimal no negativo por servicios externos de remolque en carretera (si aplicó)[cite: 1, 3].
  - `numero_factura_comprobante`: Cadena alfanumérica opcional con la referencia contable/factura del taller externo[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `costo_total_intervencion_pen`: Decimal calculado automáticamente por el sistema como:
    $\text{Costo Total} = \text{costo\_repuestos} + \text{costo\_mano\_obra} + \text{costo\_auxilio}$[cite: 1, 3].
  - Registro de costos asentado en la tabla `ORDEN_TRABAJO`[cite: 1, 3].
- **Flujo Principal:**
  1. El responsable de costos o Jefe de Taller accede a la pestaña "Liquidación Económica" de la Orden de Trabajo[cite: 1, 3].
  2. Si los repuestos fueron seleccionados del catálogo (RF123), el sistema precarga el costo unitario multiplicado por la cantidad; de lo contrario, el usuario introduce el costo de repuestos según la cotización/factura[cite: 1, 3].
  3. Ingresa el costo de mano de obra y eventuales gastos de auxilio de grúa[cite: 1, 3].
  4. El frontend calcula y muestra en tiempo real la suma total en Soles[cite: 1, 3].
  5. Presiona el botón "Guardar Liquidación de Costos"[cite: 1, 3].
  6. Se despacha una solicitud HTTP POST a `/api/v1/mantenimiento/ordenes/{id_orden}/costos`[cite: 1, 3].
  7. El backend valida que todos los importes sean valores numéricos mayores o iguales a cero[cite: 1, 3].
  8. Inicia una transacción SQL actualizando en la tabla `ORDEN_TRABAJO`:
     `costo_repuestos = :costo_repuestos_pen`,
     `costo_mano_obra = :costo_mano_obra_pen`,
     `costo_auxilio_vial = :costo_auxilio_grua_pen`,
     `costo_total = (:costo_repuestos_pen + :costo_mano_obra_pen + :costo_auxilio_grua_pen)`,
     `comprobante_factura = :numero_factura_comprobante`[cite: 1, 3].
  9. Registra el evento en la bitácora de auditoría financiera[cite: 1, 3].
  10. Consolida la transacción (COMMIT)[cite: 1, 3].
  11. El backend responde con HTTP 200 OK y el resumen financiero de la reparación[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Costo Cero por garantía:* Si la pieza o el vehículo se encuentra bajo garantía del concesionario fabricante (ej. Scania o Volvo), el usuario marca la casilla "Cubierto por Garantía Oficial", registrando costo neto cero para la empresa pero documentando el valor comercial de referencia de la pieza para auditoría de TCO[cite: 1, 3].
- **Excepciones:**
  - *7a. Valores negativos o formato monetario erróneo:* El sistema rechaza la solicitud con HTTP 422 Unprocessable Entity indicando: "Los importes de costos no pueden ser negativos"[cite: 1, 3].
- **Postcondiciones:**
  - Cuantificación monetaria estricta de la intervención que alimenta directamente el cálculo del indicador Costo de Mantenimiento por Kilómetro Recorrido (Y2) en RF131[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-14: Todo gasto de mantenimiento debe registrarse en moneda nacional peruana (Soles - PEN); si una factura externa se emite en Dólares (USD), el sistema debe exigir el tipo de cambio oficial del día de la SUNAT para la conversión exacta[cite: 1, 3].