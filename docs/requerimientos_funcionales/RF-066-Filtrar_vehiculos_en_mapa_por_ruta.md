### RF066: Filtrar vehículos en el mapa por ruta interprovincial
- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Motor Cartográfico Web
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir al Coordinador de Operaciones aplicar un filtro selectivo por corredor interprovincial sobre el Dashboard Cartográfico, ocultando temporalmente del mapa los vehículos de otros servicios para focalizar la supervisión y control exclusivamente sobre las unidades asignadas a una ruta determinada (por ejemplo, visualizar únicamente la flota que transita en la ruta "Lima - Huancayo")[cite: 1, 3].
- **Precondiciones:**
  1. El mapa de monitoreo general se encuentra activo con la flota total visible (RF059)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_ruta_seleccionada`: UUIDv4 de la ruta a aislar (o selector "Todas las Rutas").
- **Datos de Salida:**
  - Capa cartográfica actualizada mostrando únicamente los marcadores de las unidades asignadas a la ruta filtrada y la polilínea del corredor correspondiente[cite: 1, 3].
- **Flujo Principal:**
  1. El Coordinador hace clic en el menú desplegable "Filtrar por Corredor" situado en la barra de herramientas del mapa[cite: 1, 3].
  2. El sistema despliega la lista de rutas interprovinciales activas con la cantidad de unidades en tránsito en cada una (ej. "Lima - Huancayo (8 buses)", "Lima - Ayacucho (5 buses)")[cite: 1, 3].
  3. El usuario selecciona una ruta específica[cite: 1, 3].
  4. El frontend evalúa el arreglo de marcadores en memoria:
     - Aquellos marcadores cuyo `id_ruta` no coincida son ocultados del lienzo (`marker.setOpacity(0)` o removidos de la capa activa)[cite: 1, 3].
     - Los marcadores coincidentes permanecen visibles[cite: 1, 3].
  5. El mapa ajusta automáticamente su encuadre geográfico (*fitBounds*) para abarcar el polígono del corredor de la ruta seleccionada y sus vehículos activos[cite: 1, 3].
  6. La barra superior de estadísticas recalcula los totales para mostrar únicamente los indicadores de la ruta seleccionada[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Restablecimiento general:* El usuario selecciona la opción "Ver Toda la Flota"; el mapa restaura la visibilidad de todos los vehículos y devuelve el zoom al ámbito nacional.
- **Excepciones:**
  - *3b. Ruta sin vehículos en tránsito:* Si la ruta seleccionada no tiene buses en servicio en ese momento, el mapa muestra el trazado de la carretera vacío con una notificación informativa: "No hay unidades vehiculares operando actualmente en este corredor".
- **Postcondiciones:**
  - Focalización visual de la supervisión operativa sin alterar la persistencia de datos.
- **Reglas de Negocio y Validaciones:**
  - RN-MON-05: El filtrado debe ejecutarse íntegramente en la memoria del cliente frontend para garantizar una respuesta instantánea (< 100 ms) sin reconsultar el servidor.