### RF121: Registrar diagnóstico mecánico físico real realizado en taller
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Jefe de Taller / Mecánico Asignado[cite: 1, 3]
- **Actores Secundarios:** Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al personal técnico de taller redactar e ingresar en la Orden de Trabajo el dictamen técnico presencial tras efectuar el despiece, desmontaje o inspección visual y con instrumental de fosa sobre el vehículo, consignando las causas raíces físicas encontradas en la avería y contrastándolas contra la hipótesis emitida por el sistema predictivo[cite: 1, 3].
- **Precondiciones:**
  1. El mecánico cuenta con sesión activa en el sistema[cite: 1, 3].
  2. La Orden de Trabajo se encuentra en estado 'EN_PROCESO' con el vehículo ingresado físicamente en fosa (RF120)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_orden`: UUIDv4 de la Orden de Trabajo en curso[cite: 1, 3].
  - `diagnostico_mecanico_real`: Cadena de texto obligatoria (longitud entre 20 y 1000 caracteres) con la descripción técnica pormenorizada del daño real observado en taller[cite: 1, 3].
  - `sistema_afectado_real`: Selector del subsistema físico averiado ('SISTEMA_REFRIGERACION', 'RODAMIENTOS_TRANSMISION', 'CIRCUITO_LUBRICACION', 'SISTEMA_FRENOS', 'SISTEMA_SUSPENSION', 'MOTOR_COMBUSTION', 'OTRO')[cite: 1, 3].
  - `falla_catastrofica_evitada`: Booleano (`true` si la intervención impidió una parada forzosa en carretera; `false` si era un desgaste menor)[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - Registro de la Orden de Trabajo actualizado con el diagnóstico físico confirmado[cite: 1, 3].
- **Flujo Principal:**
  1. El mecánico accede a la Orden de Trabajo desde la terminal de taller o tablet de diagnóstico[cite: 1, 3].
  2. Revisa la sección "Predicción de IA y Variables Causales SHAP" para contrastar qué parámetros dispararon la alerta telemétrica (RF103, RF119)[cite: 1, 3].
  3. Ejecuta la inspección en la fosa y redacta en el campo de texto el diagnóstico real (ej. "Se constata desgaste severo en pista interna del rodamiento cónico de masa posterior derecha con desprendimiento de viruta metálica y fatiga térmica por falta de lubricante sintético")[cite: 1, 3].
  4. Selecciona el subsistema automotriz real afectado[cite: 1, 3].
  5. Marca si la intervención evitó una rotura en plena ruta[cite: 1, 3].
  6. Presiona "Guardar Diagnóstico Técnico"[cite: 1, 3].
  7. El frontend envía una solicitud HTTP PUT hacia `/api/v1/mantenimiento/ordenes/{id_orden}/diagnostico`[cite: 1, 3].
  8. El backend valida la presencia y longitud mínima del texto descriptivo[cite: 1, 3].
  9. Actualiza en la tabla `ORDEN_TRABAJO`:
     `diagnostico_real = :diagnostico_mecanico_real`,
     `subsistema_real = :sistema_afectado_real`,
     `mecanico_responsable_id = :auth_user_id`,
     `fecha_diagnostico = NOW()`[cite: 1, 3].
  10. Habilita los módulos de calificación de la IA (RF122) y registro de repuestos sustituidos (RF123)[cite: 1, 3].
  11. Responde con código HTTP 200 OK[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. No se encuentra anomalía mecánica:* Si el mecánico desmonta el componente y verifica que se encuentra en perfectas condiciones de operación, redacta: "Inspección conforme. El componente no presenta juego radial, desgaste ni anomalías físicas", habilitando la marcación de falsa alarma[cite: 1, 3].
- **Excepciones:**
  - *8a. Diagnóstico demasiado escueto o vacío:* Si el texto contiene menos de 20 caracteres (ej. "rodamiento roto"), el sistema bloquea el guardado requiriendo mayor nivel de detalle técnico[cite: 1, 3].
- **Postcondiciones:**
  - Queda documentada la realidad física del activo intervenido como base fundamental para la auditoría técnica y la retroalimentación de los algoritmos de Machine Learning[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-11: El campo de diagnóstico técnico real es de llenado mandatorio e ineludible; ninguna orden de trabajo podrá cerrarse sin el informe mecánico explícito[cite: 1, 3].