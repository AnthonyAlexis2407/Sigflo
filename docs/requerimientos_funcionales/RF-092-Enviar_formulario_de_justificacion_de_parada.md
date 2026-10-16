### RF092: Enviar formulario de justificación de parada a Operaciones
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Servicio de Backend de Fiscalización, Almacén de Objetos en Nube[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al presionar "Enviar Justificación", la aplicación móvil deberá empaquetar la categoría seleccionada, el comentario redactado, las coordenadas satelitales del smartphone y el archivo fotográfico adjunto, transmitiéndolos hacia el backend mediante una solicitud HTTP multipart/form-data cifrada y, al recibir la confirmación de recepción del servidor, desbloquear la pantalla del conductor retornando al cuadro de instrumentos[cite: 1, 3].
- **Precondiciones:**
  1. El formulario de parada cuenta con motivo seleccionado (RF089) y comentario válido (RF090)[cite: 1, 3].
  2. Existe enlace de red móvil celular disponible[cite: 1, 3].
- **Datos de Entrada:**
  - `id_evento_parada`: UUIDv4 del expediente de detención (RF074)[cite: 1, 3].
  - `motivo_categoria`: Enumerador del motivo (RF089)[cite: 1, 3].
  - `comentario`: Cadena de texto descriptiva (RF090)[cite: 1, 3].
  - `lat_movil`, `lon_movil`: Coordenadas del sensor GPS del smartphone al momento de enviar[cite: 1, 3].
  - `foto_archivo`: Archivo binario JPEG comprimido (opcional) (RF091)[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - Mensaje de confirmación: "Justificación transmitida exitosamente a Operaciones"[cite: 1, 3].
  - Desbloqueo y cierre automático del modal en la app móvil[cite: 1, 3].
- **Flujo Principal:**
  1. El conductor presiona el botón activo "Enviar Justificación a Operaciones"[cite: 1, 3].
  2. La app cambia el estado del botón a "Enviando..." y despliega un indicador de progreso circular (*spinner*).
  3. Si hay fotografía adjunta, el cliente construye una petición HTTP POST `multipart/form-data` hacia `/api/v1/operaciones/paradas/{id_evento_parada}/justificar`[cite: 1, 3].
  4. El backend recibe los datos:
     a) Sube la fotografía al almacén de objetos en la nube (S3 / Cloud Storage) y obtiene la URL segura del archivo[cite: 1, 3].
     b) Inicia una transacción SQL en la tabla `EVENTO_PARADA`:
        `UPDATE EVENTO_PARADA SET`
        `motivo_categoria = :motivo,`
        `justificacion_conductor = :comentario,`
        `foto_evidencia_url = :url_foto,`
        `latitud_conductor = :lat_movil,`
        `longitud_conductor = :lon_movil,`
        `estado_justificacion = 'JUSTIFICADO_POR_CONDUCTOR',`
        `fecha_justificacion = NOW()`
        `WHERE id_evento_parada = :id_evento_parada`[cite: 1, 3].
     c) Publica un evento en tiempo real en Redis para actualizar la consola del Coordinador de turno (RF079)[cite: 1, 3].
  5. El backend responde al móvil con código HTTP 200 OK[cite: 1, 3].
  6. La aplicación móvil muestra una notificación temporal de éxito: "Justificación enviada a Operaciones"[cite: 1, 3].
  7. El modal bloqueante se cierra y se restaura el cuadro de instrumentos de cabina con el velocímetro activo (RF083)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Ausencia temporal de red celular:* Si la petición falla por falta de cobertura de datos móviles, el sistema invoca de forma automática e inmediata el protocolo de resguardo local offline (RF093)[cite: 1, 3].
- **Excepciones:**
  - *4a. Expediente de parada inexistente:* Si el `id_evento_parada` no existe en la base de datos, el servidor retorna HTTP 404 Not Found; la app almacena el descargo en local para sincronización manual posterior.
- **Postcondiciones:**
  - La detención queda formalmente justificada desde cabina y lista para la auditoría y dictamen final por parte del Coordinador (RF080)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-12: El envío de la justificación desbloquea de inmediato la interfaz de cabina para no retener indebidamente la visualización del velocímetro telemétrico si el chofer debe reanudar la marcha.