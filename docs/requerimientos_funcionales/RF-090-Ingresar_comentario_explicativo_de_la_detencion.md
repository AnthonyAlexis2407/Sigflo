### RF090: Ingresar comentario explicativo de la detención
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Teclado en Pantalla / Reconocimiento de Voz
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un campo de texto de edición multilínea en el formulario modal donde el conductor deba redactar de forma obligatoria una explicación clara, sucinta y detallada de la causa de la detención en carretera, imponiendo una longitud mínima de diez (10) caracteres para impedir el envío de descargos vacíos o monosilábicos[cite: 1, 3].
- **Precondiciones:**
  1. Conductor con el modal de justificación abierto y categoría seleccionada (RF089)[cite: 1, 3].
- **Datos de Entrada:**
  - `comentario_conductor`: Cadena de texto alfanumérica con longitud entre 10 y 300 caracteres, ingresada mediante el teclado virtual o dictado por voz del smartphone[cite: 1, 3].
- **Datos de Salida:**
  - Texto renderizado en el campo con contador dinámico de caracteres restantes (ej. "Carácter 45/300")[cite: 1, 3].
  - Habilitación del botón de envío si se cumplen los requisitos mínimos.
- **Flujo Principal:**
  1. El conductor toca el campo de texto "Detalle el motivo de la detención"[cite: 1, 3].
  2. El teclado virtual del teléfono se despliega en pantalla.
  3. El chofer introduce la explicación (ej. "Se reventó el neumático posterior derecho a la altura de Matucana. Procedo al cambio con el neumático de repuesto").
  4. El componente frontend cuenta a cada tecla pulsada la longitud de la cadena (`texto.trim().length`):
     - Si la longitud es < 10 caracteres: el contador se muestra en color rojo y el botón de envío permanece inactivo[cite: 1, 3].
     - Si la longitud es >= 10 caracteres: el contador conmuta a color verde y el botón de envío se activa visualmente[cite: 1, 3].
  5. El texto queda listo para ser empaquetado en la carga útil de justificación.
- **Flujos Alternativos:**
  - *1a. Entrada por dictado por voz:* Si el conductor tiene las manos sucias por inspección mecánica, pulsa el icono de micrófono junto a la caja de texto; el motor de reconocimiento de voz nativo de Android/iOS transcribe automáticamente sus palabras al campo de texto.
- **Excepciones:**
  - *4a. Ingreso de texto sin sentido o espacios continuos:* Si el chofer solo ingresa caracteres repetitivos idénticos (ej. "aaaaaaaaaa") o espacios en blanco, el validador rechaza la entrada requiriendo texto estructurado con al menos dos palabras legibles.
- **Postcondiciones:**
  - La explicación circunstancial de la parada queda formalizada en el formulario para su revisión por Operaciones (RF080)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-10: Queda prohibido el envío de comentarios vacíos; la longitud neta de texto explicativo no podrá ser inferior a diez caracteres con significado contextual.