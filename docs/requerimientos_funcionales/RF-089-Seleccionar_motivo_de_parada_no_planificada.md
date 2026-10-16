### RF089: Seleccionar motivo de parada no planificada desde catálogo predefinido
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Formulario Modal de Justificación[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Dentro de la pantalla de justificación obligatoria, el sistema deberá proveer una lista de opciones gráficas con botones táctiles de gran tamaño (diseñados para ser pulsados fácilmente con un solo toque) conteniendo el catálogo formal de motivos operativos y de fuerza mayor predefinidos por la empresa para clasificar el origen de la detención en carretera[cite: 1, 3].
- **Precondiciones:**
  1. Modal de justificación de parada desplegado en cabina (RF088)[cite: 1, 3].
- **Datos de Entrada:**
  - Pulsación táctil del conductor sobre una de las categorías del catálogo:
    1. **"Falla Mecánica / Neumático"** (Avería de motor, recalentamiento, pinchazo de rueda)[cite: 1, 3].
    2. **"Bloqueo de Vía / Tráfico"** (Congestión vehicular, huayco, derrumbe o corte de carretera)[cite: 1, 3].
    3. **"Control Policial / SUTRAN"** (Intervención de fiscalización de autoridades en ruta)[cite: 1, 3].
    4. **"Emergencia Médica de Pasajero"** (Descompensación de salud, necesidad de auxilio)[cite: 1, 3].
    5. **"Accidente de Terceros en Carretera"** (Siniestro ajeno que obstruye la calzada)[cite: 1, 3].
    6. **"Necesidad Fisiológica Urgente"** (Escala higiénica no programada)[cite: 1, 3].
    7. **"Otro Motivo"** (Especificar obligatoriamente en texto)[cite: 1, 3].
- **Datos de Salida:**
  - Variable interna `categoria_motivo` asignada con el valor seleccionado (String tipado)[cite: 1, 3].
  - Resaltado visual del botón seleccionado con borde azul grueso y check de confirmación.
- **Flujo Principal:**
  1. El conductor visualiza la cuadrícula de botones táctiles en la pantalla del teléfono[cite: 1, 3].
  2. Presiona sobre la causal que describe la realidad de la detención (ej. "Falla Mecánica / Neumático")[cite: 1, 3].
  3. El botón pulsado cambia su color de fondo a azul oscuro (#1565C0) y muestra una marca de verificación.
  4. Los demás botones se atenúan para evidenciar la selección exclusiva (selección única).
  5. El sistema asigna el valor al formulario y desplaza automáticamente el foco hacia el campo de texto descriptivo (RF090)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Rectificación de selección:* El conductor pulsa un botón erróneo por equivocación; puede pulsar sobre cualquier otro botón para cambiar la categoría antes de enviar el formulario.
- **Excepciones:**
  - *5a. Envío sin selección:* Si el conductor intenta presionar "Enviar Justificación" sin haber seleccionado ningún motivo, la app agita visualmente la cuadrícula de opciones y resalta en rojo el texto: "Seleccione obligatoriamente el motivo de la parada"[cite: 1, 3].
- **Postcondiciones:**
  - Categorización técnica estandarizada de la contingencia para análisis estadístico posterior en reportes de flota (RF137)[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-09: La selección de la categoría del motivo es estrictamente excluyente; cada evento de parada solo puede registrar una única causa primaria de detención.