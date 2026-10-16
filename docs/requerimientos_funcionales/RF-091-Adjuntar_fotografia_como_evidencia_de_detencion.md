### RF091: Adjuntar fotografía como evidencia de la detención no programada
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Sensor de Cámara Fotográfica del Teléfono, Almacén Local de Archivos
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El formulario de justificación de parada deberá permitir al conductor capturar y adjuntar directamente mediante la cámara física del smartphone una fotografía fidedigna que sirva como evidencia documental del motivo alegado (por ejemplo, captura del neumático destrozado, boleta de peaje manual, congestionamiento vial o acta policial), comprimiendo y georreferenciando la imagen localmente antes de su transferencia[cite: 1, 3].
- **Precondiciones:**
  1. El formulario de justificación se encuentra abierto en la app móvil[cite: 1, 3].
  2. La aplicación cuenta con permisos de acceso concedidos a la cámara física del terminal (`CAMERA_PERMISSION`).
- **Datos de Entrada:**
  - Captura óptica del sensor de cámara (archivo de imagen raw/bitmap).
- **Datos de Salida:**
  - `foto_comprimida`: Archivo binario JPEG con resolución máxima de 1280x720 píxeles y tamaño inferior a 500 KB, incorporando metadatos EXIF con coordenadas GPS y estampa de tiempo de captura.
  - Miniatura de previsualización (*thumbnail*) desplegada en el formulario con opción de eliminar o recapturar[cite: 1, 3].
- **Flujo Principal:**
  1. El conductor presiona el botón "Tomar Foto de Evidencia" (icono de cámara)[cite: 1, 3].
  2. La aplicación invoca el intent de cámara nativo del sistema operativo en modo de captura directa (bloqueando la selección de imágenes preexistentes desde la galería de fotos para evitar fraudes con imágenes antiguas).
  3. El conductor enfoca el desperfecto mecánico o la calzada y presiona el obturador[cite: 1, 3].
  4. La app recibe el mapa de bits crudo de la fotografía.
  5. Ejecuta una rutina de procesamiento en segundo plano:
     a) Escala la imagen a resolución estándar HD (1280x720).
     b) Comprime el archivo en formato JPEG con factor de calidad 75 % para asegurar que el peso sea inferior a 500 KB y viaje velozmente en redes celulares lentas de carretera.
     c) Incrusta en los metadatos de la imagen la fecha, hora y coordenadas GPS actuales de cabina.
  6. Guarda la foto en el directorio de almacenamiento privado de la app (`evidencias_paradas/`).
  7. Muestra la miniatura de la imagen en el formulario con un botón de borrado rápido por si la foto quedó borrosa[cite: 1, 3].
  8. El archivo queda listo para su transmisión adjunta con el formulario (RF092)[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Omitir fotografía:* Si la causa no amerita fotografía (ej. escala higiénica rápida) o es de noche cerrada sin luz, el conductor puede omitir el paso fotográfico, siendo este campo deseable pero opcional.
- **Excepciones:**
  - *2a. Permiso de cámara denegado:* Si el usuario deniega el permiso de cámara, la app muestra un cuadro informativo: "Para respaldar averías mecánicas se recomienda habilitar la cámara. Puede continuar solo con comentario de texto".
- **Postcondiciones:**
  - Se genera un respaldo probatorio visual inmutable que audita la veracidad del motivo declarado por el chofer ante el Coordinador (RF080)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-11: Se prohíbe explícitamente cargar imágenes provenientes de la galería de almacenamiento del teléfono; toda foto de evidencia debe ser capturada en vivo en el instante de la detención.