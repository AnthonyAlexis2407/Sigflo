### RF122: Calificar resultado predictivo (Verdadero Positivo / Falso Positivo)
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Jefe de Taller / Supervisor de Mantenimiento[cite: 1, 3]
- **Actores Secundarios:** Pipeline de MLOps, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá exigir obligatoriamente al Jefe de Taller, previo al cierre de toda Orden de Trabajo originada por una predicción de Machine Learning, emitir una calificación binaria formal sobre la veracidad del modelo algorítmico, catalogando el evento como 'Verdadero Positivo' (la avería o degradación pronosticada existía realmente en el bus) o 'Falso Positivo' (alerta innecesaria; componente en buen estado), asentando la etiqueta supervisada real (Ground Truth) que gobernará la matriz de confusión y los futuros reentrenamientos[cite: 1, 3].
- **Precondiciones:**
  1. La Orden de Trabajo tiene su origen vinculado a una `id_prediccion` (RF119)[cite: 1, 3].
  2. Se ha registrado previamente el diagnóstico físico real en taller (RF121)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_orden`: UUIDv4 de la Orden de Trabajo[cite: 1, 3].
  - `calificacion_modelo`: Selector obligatorio ('VERDADERO_POSITIVO', 'FALSO_POSITIVO', 'FALLA_DISTINTA_NO_ANTICIPADA')[cite: 1, 3].
  - `justificacion_calificacion`: Cadena de texto obligatoria si se selecciona Falso Positivo (mínimo 20 caracteres) argumentando por qué la alarma fue espuria[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - Registro de la Orden de Trabajo y de la Predicción actualizados con la etiqueta real supervisada (`etiqueta_real = 1` o `etiqueta_real = 0`)[cite: 1, 3].
- **Flujo Principal:**
  1. El Jefe de Taller ingresa a la sección de cierre de la Orden de Trabajo[cite: 1, 3].
  2. El sistema despliega un formulario destacado de evaluación del modelo predictivo con dos tarjetas de selección excluyente:
     - **Verdadero Positivo:** "La predicción fue certera. El componente presentaba daño físico o fatiga inminente y requirió intervención/sustitución"[cite: 1, 3].
     - **Falso Positivo:** "Alarma falsa. El componente inspeccionado se encuentra en óptimas condiciones y no requería reparación"[cite: 1, 3].
  3. El usuario selecciona la opción correspondiente según el hallazgo físico real (RF121)[cite: 1, 3].
  4. Si marca 'Falso Positivo', se despliega de inmediato un campo de texto obligatorio requiriendo documentar la causa aparente del error (ej. "Sensor de temperatura descalibrado marcando 10°C por encima del valor real de fosa")[cite: 1, 3].
  5. Presiona "Confirmar Calificación del Modelo"[cite: 1, 3].
  6. El frontend envía una solicitud HTTP POST hacia `/api/v1/mantenimiento/ordenes/{id_orden}/calificar-prediccion`[cite: 1, 3].
  7. El backend inicia una transacción SQL:
     a) Actualiza en `ORDEN_TRABAJO` el campo `resultado_predictivo = :calificacion_modelo`[cite: 1, 3].
     b) Localiza la tupla asociada en la tabla `PREDICCION_FALLA` y actualiza la columna `etiqueta_real_confirmada = (calificacion_modelo == 'VERDADERO_POSITIVO' ? 1 : 0)`[cite: 1, 3].
     c) Marca la predicción con el flag `etiquetado_para_reentrenamiento = true` para que sea consumida automáticamente por el pipeline de MLOps (RF106, RF127)[cite: 1, 3].
  8. Consolida la transacción (COMMIT)[cite: 1, 3].
  9. Responde con código HTTP 200 OK[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Falla Distinta:* Si el modelo predijo falla de rodamientos pero en taller se encontró que la vibración provenía de un neumático deformado sin daño en ejes, el mecánico selecciona 'FALLA_DISTINTA_NO_ANTICIPADA', lo cual registra un falso positivo para rodamientos y añade una etiqueta de anomalía de rodadura.
- **Excepciones:**
  - *4a. Omisión de justificación en Falso Positivo:* Si se selecciona Falso Positivo sin ingresar la explicación requerida, el sistema bloquea el guardado con HTTP 422 indicando: "Debe ingresar una justificación técnica detallada para registrar un Falso Positivo"[cite: 1, 3].
- **Postcondiciones:**
  - Generación del Ground Truth fidedigno para el cálculo de la matriz de confusión, el cómputo de la métrica Cost-Score de la tesis y el reentrenamiento supervisado[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-12: Toda orden de trabajo derivada de una predicción automática de Machine Learning no podrá cerrarse administrativamente sin contar con la calificación expresa de Verdadero o Falso Positivo[cite: 1, 3].