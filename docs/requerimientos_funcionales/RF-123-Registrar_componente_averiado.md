### RF123: Registrar componente averiado sustituido
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Jefe de Taller / Mecánico Asignado[cite: 1, 3]
- **Actores Secundarios:** Catálogo de Repuestos y Almacén, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al personal de taller registrar el desglose de los componentes mecánicos, repuestos o consumibles que hayan sido efectivamente desmontados y sustituidos durante la intervención en el ómnibus, vinculándolos a códigos estandarizados de catálogo automotriz (ej. rodamientos, inyectores, turbocompresores, sensores, fajas, mangueras o lubricantes) para documentar la trazabilidad técnica del activo[cite: 1, 3].
- **Precondiciones:**
  1. Existe una Orden de Trabajo en estado 'EN_PROCESO' (RF119)[cite: 1, 3].
  2. El catálogo de componentes y repuestos vehiculares se encuentra poblado en el sistema[cite: 1, 3].
- **Datos de Entrada:**
  - `id_orden`: UUIDv4 de la Orden de Trabajo[cite: 1, 3].
  - Arreglo de repuestos utilizados, cada uno conteniendo:
    - `id_repuesto`: UUID o código SKU del catálogo de repuestos[cite: 1, 3].
    - `cantidad`: Entero positivo (ej. 2)[cite: 1, 3].
    - `numero_parte_fabricante`: Cadena alfanumérica del componente instalado (ej. "SKF-VKBA-5412" o "SCANIA-2194590")[cite: 1, 3].
    - `estado_pieza_retirada`: Selector ('DESTRUCCION_TOTAL', 'DESGASTE_CRITICO', 'DESGASTE_MODERADO_PREVENTIVO', 'BUEN_ESTADO')[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 201 Created.
  - Lista de repuestos asociados a la OT persistida en la tabla `ORDEN_TRABAJO_DETALLE_REPUESTOS`[cite: 1, 3].
- **Flujo Principal:**
  1. El mecánico pulsa el botón "Agregar Repuesto Sustituido" dentro de la Orden de Trabajo[cite: 1, 3].
  2. El sistema despliega un buscador con autocompletado enlazado al catálogo de repuestos de ómnibus pesados[cite: 1, 3].
  3. El mecánico digita el nombre o código de parte (ej. "Rodamiento cónico de rueda") y selecciona el ítem[cite: 1, 3].
  4. Ingresa la cantidad de unidades sustituidas y el número de parte exacto instalado[cite: 1, 3].
  5. Califica el estado de la pieza averiada retirada de la unidad[cite: 1, 3].
  6. Presiona "Confirmar Inserción"[cite: 1, 3].
  7. El frontend envía una solicitud HTTP POST hacia `/api/v1/mantenimiento/ordenes/{id_orden}/repuestos`[cite: 1, 3].
  8. El backend valida que la cantidad sea un entero mayor a cero[cite: 1, 3].
  9. Inserta los registros en la tabla relacional `ORDEN_TRABAJO_DETALLE_REPUESTOS`[cite: 1, 3].
  10. Invoca internamente al acumulador de costos de materiales (RF124)[cite: 1, 3].
  11. El servidor responde con HTTP 201 Created y actualiza la tabla de repuestos en la vista de la OT[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Intervención sin sustitución de piezas (Solo ajuste/calibración):* Si el trabajo no demandó recambio de partes (ej. purga de aire en refrigeración o reapriete de abrazaderas), el usuario marca la casilla "Intervención de solo mano de obra / Sin sustitución de repuestos", omitiendo este paso[cite: 1, 3].
- **Excepciones:**
  - *8a. Repuesto no catalogado:* Si el taller de convenio utilizó una pieza de emergencia que no figura en el catálogo central, el sistema permite registrar un ítem libre seleccionando "Repuesto Genérico No Catalogado", exigiendo adjuntar foto de la factura de compra[cite: 1, 3].
- **Postcondiciones:**
  - Registro pormenorizado de las partes cambiadas que alimenta el historial técnico del vehículo y el inventario de almacén[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-13: Toda pieza retirada con calificación 'DESGASTE_CRITICO' o 'DESTRUCCION_TOTAL' debe correlacionarse obligatoriamente con una calificación de 'Verdadero Positivo' en RF122[cite: 1, 3].