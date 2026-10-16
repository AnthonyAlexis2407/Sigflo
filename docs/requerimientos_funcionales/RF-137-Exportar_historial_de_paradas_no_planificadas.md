### RF137: Exportar historial de paradas no planificadas e incidencias a formato Excel
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Coordinador de Operaciones / Tesista[cite: 1, 3]
- **Actores Secundarios:** Generador de Hojas de Cálculo (OpenXML / SheetJS / Python openpyxl)[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir la generación y descarga de un archivo de hoja de cálculo estructurado en formato Microsoft Excel (.xlsx) con el historial completo de eventos de paradas no planificadas, desvíos de ruta e incidencias operativas registradas durante el periodo de estudio, incluyendo fechas, duraciones de inmovilidad, justificaciones de cabina, coordenadas y resoluciones de auditoría[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de exportación de incidencias[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango de fechas a extraer[cite: 1, 3].
  - `estado_validacion`: Selector ('TODOS', 'SOLO_JUSTIFICADAS', 'SOLO_INFRACCIONES_CONFIRMADAS')[cite: 1, 3].
- **Datos de Salida:**
  - Archivo binario `.xlsx` con estilo corporativo descargado al navegador, conteniendo pestañas tabulares: "Paradas No Planificadas", "Desvíos de Ruta" y "Resumen Ejecutivo de Incidencias"[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario accede al menú de exportaciones y selecciona "Reporte de Fiscalización de Paradas e Incidencias"[cite: 1, 3].
  2. Ajusta el rango temporal y presiona "Exportar a Excel (.xlsx)"[cite: 1, 3].
  3. El frontend envía la solicitud HTTP GET a `/api/v1/exportaciones/paradas-incidencias.xlsx`[cite: 1, 3].
  4. El backend recupera de la base de datos relacional todos los registros de la tabla `EVENTO_PARADA` e `INCIDENCIA_OPERATIVA` en dicho rango[cite: 1, 3].
  5. Instancia el motor de generación de hojas de cálculo OpenXML estructurando las columnas formales:
     - ID Evento, Placa Unidad, Ruta Asignada, Conductor al Volante, Hora Inicio, Hora Fin, Tiempo Inmovilizado (Minutos), Latitud, Longitud, Motivo Declarado, Comentario del Chofer, Dictamen del Supervisor, Fecha Resolución[cite: 1, 3].
  6. Aplica estilos visuales a la hoja: cabeceras en color azul corporativo, tipografía Calibri, autofiltros en todas las columnas y formato numérico para tiempos[cite: 1, 3].
  7. Aplica la opción de anonimización de identidad si fue solicitada por el usuario (RF139)[cite: 1, 3].
  8. Serializa el libro de trabajo en memoria y responde con cabecera `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`[cite: 1, 3].
  9. Registra el evento en la auditoría inmutable de exportaciones (RF140)[cite: 1, 3].
  10. El navegador completa la descarga del archivo Excel en la estación del usuario[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Descarga por viaje específico:* El Coordinador puede pulsar "Descargar Hoja de Incidencias del Viaje" desde la ficha de un itinerario finalizado, exportando exclusivamente los eventos ocurridos en ese servicio en particular.
- **Excepciones:**
  - *4a. Cero incidencias en el periodo:* Si no se registraron infracciones en el rango seleccionado, el sistema genera la hoja con las cabeceras intactas y una fila informativa: "No se registraron paradas no planificadas en el intervalo seleccionado"[cite: 1, 3].
- **Postcondiciones:**
  - Documento estructurado listo para auditorías de gerencia, fiscalizaciones de SUTRAN o anexos metodológicos de la tesis de grado[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-EXP-02: Las fechas y horas exportadas a hojas de cálculo deben formatearse en zona horaria local de Perú (UTC-5) para facilitar la lectura administrativa del personal de operaciones[cite: 1].