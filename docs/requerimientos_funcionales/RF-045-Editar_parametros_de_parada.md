### RF045: Editar parámetros de una parada autorizada
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Motor Espacial PostGIS, Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir modificar el nombre, coordenadas geográficas, radio de tolerancia métrico, tiempos máximos o número de orden secuencial de una parada autorizada existente, recalculando inmediatamente la geocerca poligonal asociada en la base de datos espacial.
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `rutas:configurar_paradas`.
  2. La parada autorizada existe en el sistema.
- **Datos de Entrada:**
  - `id_parada`: UUIDv4 de la parada (en la ruta URL).
  - Campos a actualizar: `nombre_parada`, `latitud`, `longitud`, `radio_tolerancia_metros`, `tiempo_maximo_minutos`, `orden_secuencia`.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `parada_actualizada`: Objeto JSON con los nuevos atributos y geometría recalculada.
- **Flujo Principal:**
  1. El Administrador accede a la lista de paradas de una ruta y hace clic en "Editar Parada".
  2. El frontend precarga los valores actuales en el formulario y sitúa el mapa interactivo sobre la geocerca vigente.
  3. El usuario efectúa los cambios (ej. expande el radio de 150 m a 250 m por ampliación de andenes).
  4. Presiona "Guardar Modificaciones".
  5. El cliente despacha una solicitud HTTP PUT hacia `/api/v1/rutas/paradas/{id_parada}`.
  6. El backend valida los nuevos campos y comprueba la consistencia de coordenadas y radios.
  7. Si las coordenadas o el radio cambiaron, ejecuta la función `ST_Buffer` en PostGIS para regenerar el polígono de la geocerca.
  8. Ejecuta la sentencia SQL de actualización registrando fecha de modificación.
  9. Asienta el evento en la bitácora de auditoría.
  10. El backend responde con HTTP 200 OK y la ficha de parada actualizada.
- **Flujos Alternativos:**
  - *3a. Cambio exclusivo de orden secuencial:* Si solo se permuta la secuencia de dos paradas, el sistema actualiza ambos registros en una única transacción sin regenerar geometrías.
- **Excepciones:**
  - *6a. Parada no encontrada:* Retorna HTTP 404 Not Found.
- **Postcondiciones:**
  - Los nuevos parámetros geométricos y operativos entran en vigencia de inmediato para la fiscalización de los buses en ruta.
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-10: La actualización de la geocerca de una parada no invalidará retrospectivamente eventos de detención previamente cerrados y archivados en el histórico.