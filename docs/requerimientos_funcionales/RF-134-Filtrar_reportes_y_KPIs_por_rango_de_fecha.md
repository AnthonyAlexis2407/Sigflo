### RF134: Filtrar reportes y KPIs por rango de fechas, unidad o ruta interprovincial
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Coordinador de Operaciones[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir parametrizar y acotar de forma transversal todos los reportes, cuadros de mando y gráficos de KPIs mediante controles interactivos de filtrado por rango de fechas de calendario, unidad vehicular específica (o modelo de carrocería) y corredor interprovincial, recalculando dinámicamente las métricas analíticas en pantalla[cite: 1, 3].
- **Precondiciones:**
  1. El usuario se encuentra en cualquier vista de reportes o analítica de la plataforma[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_desde`, `fecha_hasta`: Selector de calendario de fechas[cite: 1, 3].
  - `filtro_unidad`: Selector desplegable con lista de placas o 'TODAS'[cite: 1, 3].
  - `filtro_ruta`: Selector desplegable con lista de corredores autorizados o 'TODAS'[cite: 1, 3].
  - `filtro_tipo_mantenimiento`: Selector ('TODOS', 'SOLO_PREDICTIVOS', 'SOLO_CORRECTIVOS')[cite: 1, 3].
- **Datos de Salida:**
  - Componentes gráficos y tablas de KPIs recalculados de forma reactiva en el cliente web[cite: 1, 3].
- **Flujo Principal:**
  1. El operador ingresa al panel de control de reportes[cite: 1, 3].
  2. Ajusta los parámetros en la barra superior de filtros (ej. selecciona "Ruta Lima - Huancayo", rango "Julio 2026 - Septiembre 2026")[cite: 1, 3].
  3. Pulsa el botón "Aplicar Filtros"[cite: 1, 3].
  4. El frontend construye los parámetros de consulta URL parametrizados y despacha peticiones concurrentes a los endpoints de KPIs (RF128, RF129, RF130, RF131)[cite: 1, 3].
  5. El backend incorpora dinámicamente las cláusulas `WHERE` correspondientes en las consultas SQL:
     `AND (viaje.id_ruta = :filtro_ruta OR :filtro_ruta IS NULL)`
     `AND (ot.id_unidad = :filtro_unidad OR :filtro_unidad IS NULL)`[cite: 1, 3].
  6. La base de datos resuelve las consultas utilizando índices compuestos optimizados[cite: 1, 3].
  7. El frontend recibe los nuevos agregados y redibuja las gráficas y tarjetas estadísticas en menos de 1.5 segundos[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Filtros preconfigurados rápidos:* El usuario puede hacer clic en botones de rango predefinido: "Últimos 7 días", "Mes actual", "Trimestre piloto", "Año completo", agilizando la selección temporal sin abrir el selector de calendario.
- **Excepciones:**
  - *2b. Rango temporal invertido:* Si `fecha_desde` es posterior a `fecha_hasta`, el sistema bloquea la consulta y advierte: "La fecha inicial debe ser anterior a la fecha final"[cite: 1, 3].
- **Postcondiciones:**
  - Segmentación analítica granular que permite identificar qué rutas o modelos de vehículo presentan mayor índice de fallas mecánicas en la operación[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-09: El cambio de filtros en la interfaz debe conservar el estado de los selectores en los parámetros de la URL del navegador (*Query Params*) para posibilitar compartir enlaces de reportes específicos entre usuarios autorizados.