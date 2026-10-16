### RF138: Exportar reporte de Órdenes de Trabajo y costos de taller a Excel
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Jefe de Mantenimiento / Tesista[cite: 1, 3]
- **Actores Secundarios:** Generador de Hojas de Cálculo[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá consolidar y exportar en un libro de cálculo Microsoft Excel (.xlsx) el registro íntegro de las Órdenes de Trabajo ejecutadas en la flota vehicular durante el periodo experimental, detallando para cada una el código de OT, unidad intervenida, taller ejecutor, tipo de mantenimiento, diagnóstico físico real, piezas sustituidas, horas de inactividad técnica (downtime) y liquidación de costos directos (repuestos y mano de obra), sirviendo de sustento documental contable para la tesis[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con rol administrativo o técnico y permiso `exportar:mantenimiento`[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango de fechas de las intervenciones[cite: 1, 3].
  - `tipo_filtro`: Selector ('TODAS_LAS_OTS', 'SOLO_PREDICTIVAS', 'SOLO_CORRECTIVAS')[cite: 1, 3].
- **Datos de Salida:**
  - Archivo `.xlsx` estructurado conteniendo las hojas: "Órdenes de Trabajo Consolidadas", "Detalle de Repuestos Utilizados" y "Resumen Económico por Unidad"[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario accede a la sección de reportería económica y selecciona "Exportar Libro de Órdenes de Trabajo"[cite: 1, 3].
  2. Ajusta el rango de meses del proyecto y presiona "Descargar Reporte Excel"[cite: 1, 3].
  3. El frontend emite una solicitud HTTP GET hacia `/api/v1/exportaciones/ordenes-trabajo.xlsx`[cite: 1, 3].
  4. El backend recupera las tuplas de `ORDEN_TRABAJO` cruzando con `UNIDAD_VEHICULAR`, `CENTRO_MECANICO` y `PREDICCION_FALLA`[cite: 1, 3].
  5. Estructura el libro Excel con columnas estandarizadas:
     - Código OT, Placa, Tipo Mantenimiento, Fecha Ingreso, Fecha Liberación, Horas Fuera de Servicio, Diagnóstico Real Taller, Calificación IA (VP/FP), Repuestos Cambiados, Costo Repuestos (S/.), Costo Mano de Obra (S/.), Costo Total (S/.)[cite: 1, 3].
  6. Agrega una segunda pestaña detallando cada repuesto instalado con su número de parte y cantidad[cite: 1, 3].
  7. Inserta fórmulas dinámicas de suma en las celdas inferiores para totalizar las horas de inactividad técnica y los costos financieros acumulados[cite: 1, 3].
  8. Serializa el archivo binario y lo envía con cabecera de descarga adjunta[cite: 1, 3].
  9. Registra el evento de descarga en la bitácora de auditoría (RF140)[cite: 1, 3].
  10. El cliente completa la recepción del archivo en su equipo de cómputo[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Exportación con formato específico de ficha documental:* El usuario selecciona "Formato Ficha Documental Anexo 04 de Tesis"; el sistema exporta una versión adaptada exactamente a la estructura de campos requerida por los instrumentos de recolección de datos de la universidad[cite: 1, 3].
- **Excepciones:**
  - *4a. Base de datos sin órdenes registradas:* El sistema descarga el archivo con cabeceras y muestra el mensaje informativo de periodo sin actividad en taller[cite: 1, 3].
- **Postcondiciones:**
  - Respaldo documental auditado que certifica los valores ingresados al contraste estadístico de hipótesis económicas (Y2) de la investigación[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-EXP-03: Los montos económicos en la hoja de cálculo deben exportarse como valores numéricos puros con formato de celda monetaria en Soles (`S/. #,##0.00`) para posibilitar sumatorias y cálculos directos en Excel sin requerir conversiones de texto a número[cite: 1, 3].