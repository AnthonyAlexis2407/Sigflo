### RF093: Almacenar justificación en modo local si no hay cobertura celular
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Sistema (App Móvil / Proceso en Borde de Cabina)[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Local (SQLite / Room / CoreData)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Si al momento de presionar enviar la justificación de parada la unidad vehicular se encuentra en un tramo carretero sin cobertura celular (red móvil desconectada), la app móvil no deberá abortar el proceso ni perder los datos; deberá persistir el formulario y la fotografía en su base de datos SQLite interna cifrada, desbloquear la pantalla del chofer e iniciar un servicio en segundo plano con reintentos continuos para transferir el expediente automáticamente al restablecerse la señal[cite: 1, 3].
- **Precondiciones:**
  1. El conductor diligenció el formulario modal de justificación (RF089, RF090)[cite: 1, 3].
  2. La llamada HTTP hacia el backend falla por excepción de red (`SocketTimeoutException`, `UnknownHostException` o ausencia de datos móviles activos)[cite: 1, 3].
- **Datos de Entrada:**
  - Carga útil del formulario de justificación y ruta local de la fotografía comprimida[cite: 1, 3].
- **Datos de Salida:**
  - Fila insertada en la tabla local `JUSTIFICACIONES_PENDIENTES_OFFLINE` de SQLite[cite: 1, 3].
  - Mensaje en pantalla: "Sin cobertura móvil. Justificación guardada en el dispositivo; se transmitirá automáticamente al recuperar señal"[cite: 1, 3].
  - Pantalla modal desbloqueada exitosamente[cite: 1, 3].
- **Flujo Principal:**
  1. El cliente móvil detecta el fallo de socket o la ausencia de conexión a Internet durante el intento de envío (RF092)[cite: 1, 3].
  2. Captura los datos ingresados por el chofer y la referencia física de la foto guardada en el almacenamiento flash[cite: 1, 3].
  3. Inserta un registro en la tabla interna SQLite `JUSTIFICACIONES_PENDIENTES_OFFLINE`:
     - `id_evento_parada`: UUID del incidente[cite: 1, 3].
     - `motivo`: Categoría elegida[cite: 1, 3].
     - `comentario`: Texto explicativo[cite: 1, 3].
     - `ruta_foto_local`: Ruta de archivo en disco[cite: 1, 3].
     - `timestamp_creacion`: Hora exacta del guardado[cite: 1, 3].
     - `intentos_sincronizacion`: 0[cite: 1, 3].
  4. Encola una tarea periódica de sincronización en el administrador de trabajos del sistema operativo (Android `WorkManager` / iOS `BackgroundTasks`)[cite: 1, 3].
  5. Despliega un diálogo amigable al conductor confirmando el resguardo local: "Su justificación ha sido registrada localmente de forma segura. Puede continuar su servicio"[cite: 1, 3].
  6. Desbloquea la interfaz de usuario y devuelve el foco al velocímetro ordinario (RF083)[cite: 1, 3].
  7. Al detectar el sistema operativo que el módem celular recupera enlace de datos estable con acceso a Internet:
     a) El `WorkManager` despierta en segundo plano[cite: 1, 3].
     b) Lee la fila pendiente en SQLite[cite: 1, 3].
     c) Reintenta la solicitud HTTP multipart hacia `/api/v1/operaciones/paradas/{id_evento}/justificar` (RF092)[cite: 1, 3].
     d) Confirmada la respuesta HTTP 200 OK del servidor, elimina el registro de la tabla SQLite y purga la foto temporal para liberar memoria física[cite: 1, 3].
- **Flujos Alternativos:**
  - *7a. Falla persistente tras 10 intentos:* El registro se conserva intacto en la base SQLite interna hasta que el bus arribe al terminal de destino y se conecte a la red WiFi de la empresa, garantizando que el descargo nunca se extravíe.
- **Excepciones:**
  - *3a. Memoria de almacenamiento del smartphone llena:* La app purga archivos temporales de caché antiguos para asegurar el espacio mínimo necesario para el registro de texto y la imagen de evidencia.
- **Postcondiciones:**
  - Resiliencia y tolerancia absoluta a fallas de conectividad en ruta interprovincial; el conductor no queda atrapado en un bucle de bloqueo de pantalla por causas atribuibles a la cobertura geográfica[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-13: La justificación guardada offline mantendrá inalterada la estampa de tiempo de captura original para certificar ante el Coordinador que el conductor justificó el evento dentro de los minutos posteriores a la detención física[cite: 1, 3].