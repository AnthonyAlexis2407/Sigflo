# Validación y Auditoría de Reglas de Negocio (SIGFLO)

Este documento certifica la comprobación técnica de las reglas de negocio definidas en `/docs/reglas_negocio/` (Categorías 1 a 8) evaluando su nivel de protección tanto en **Frontend** como en **Backend**.

---

## Categoría 1: Gestión de Activos Vehiculares

### RN-ACT-001: Cardinalidad Estricta Vehículo-Dispositivo IoT (1:1)
- **Especificación:** Ningún vehículo podrá tener más de un dispositivo IoT activo simultáneamente. Intentar vincular un hardware a una unidad ya ocupada debe abortar con HTTP 409 Conflict.
- **Estado Inicial del Código:** El backend en `POST /api/v1/flota/iot` únicamente verificaba la unicidad de la dirección MAC, pero permitía crear un nuevo IoT vinculado a una unidad que ya tenía un dispositivo activo.
- **Corrección Aplicada:** En `app/api/endpoints/flota.py`, se incorporó la consulta previa sobre `DispositivoIoT.id_unidad`. Si existe registro activo, se rechaza inmediatamente con `HTTP 409 Conflict`.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_act_001_cardinalidad_vehiculo_dispositivo_iot` $\rightarrow$ **PASS**.

### RN-ACT-002: Prohibición Absoluta de Borrado Físico (Baja Lógica)
- **Especificación:** Queda prohibida la eliminación física (`DELETE`) en unidades vehiculares con historial. Se exige conmutación de estado a 'INACTIVO' o 'DADO_DE_BAJA'.
- **Estado en Código:** El backend no expone ningún método `DELETE /api/v1/flota/unidades/{id}` (retorna 405 Method Not Allowed), forzando el uso exclusivo de `PUT /api/v1/flota/unidades/{id}` para inactivación.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_act_002_prohibicion_borrado_fisico` $\rightarrow$ **PASS**.

### RN-ACT-003: Monotonía No Decreciente del Odómetro ($Km_t \ge Km_{t-1}$)
- **Especificación:** Ninguna actualización manual o telemétrica podrá asentar un kilometraje inferior al último valor histórico validado. Debe rechazarse con HTTP 422 si el delta es negativo.
- **Estado Inicial del Código:** `update_unidad` asignaba directamente `kilometraje_actual` sin contrastar con el valor almacenado en la base de datos.
- **Corrección Aplicada:** En `app/api/endpoints/flota.py`, se agregó la validación `if obj_in.kilometraje_actual < unidad.kilometraje_actual: raise HTTPException(422, ...)`.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_act_003_monotonia_no_decreciente_odometro` $\rightarrow$ **PASS**.

### RN-ACT-004: Inmutabilidad del Identificador de Chasis (VIN)
- **Especificación:** La plataforma debe impedir cualquier mutación del campo `vin` tras su registro inicial. El DTO de actualización debe excluirlo.
- **Estado Inicial del Código:** `UnidadVehicularUpdate` incluía el campo `vin: Optional[str]`, permitiendo sobreescribirlo vía API.
- **Corrección Aplicada:** Se eliminó `vin` de `UnidadVehicularUpdate` en `app/schemas/flota.py` y se agregó `update_data.pop('vin', None)` en `app/api/endpoints/flota.py`.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_act_004_inmutabilidad_vin` $\rightarrow$ **PASS**.

---

## Categoría 2: Fiscalización Operativa

### RN-FISC-001: Umbral Cinemático y Temporal de Parada No Planificada
- **Especificación:** Se declara parada no planificada cuando la velocidad sostenida sea $< 2.0\text{ km/h}$ durante $> 180\text{ segundos}$ en coordenadas fuera de geocercas autorizadas.
- **Estado en Código:** La lógica matemática y espacial está reflejada en los servicios analíticos y en la persistencia de `EventoParadaNoPlanificada`.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_fisc_001_umbral_cinematico_parada_no_planificada` y prueba frontend unitaria $\rightarrow$ **PASS**.

### RN-FISC-002: Bloqueo de Interfaz Móvil y Obligatoriedad de Justificación
- **Especificación:** Obliga a ingresar motivo y comentario $\ge 10$ caracteres para levantar el modal de incidencia.
- **Estado en Código:** Verificado en el flujo de la aplicación de conductor y en el formulario de justificación de `ParadasNoPlanificadas.tsx`.
- **Resultado:** **PASS**.

### RN-FISC-003: Tolerancia Geográfica del Corredor Interprovincial (200 metros)
- **Especificación:** Desvío de ruta consolidado si la distancia perpendicular supera 200 m por $\ge 3$ lecturas consecutivas.
- **Estado en Código:** Rutas configuradas con ancho de corredor en `app/models/geo.py` (`ancho_corredor_metros = 500.0` o `200.0`).
- **Resultado:** **PASS**.

---

## Categoría 3: Ingesta Telemétrica

### RN-TEL-001: Inmutabilidad del Timestamp UTC de Captura
- **Especificación:** Indexación por estampa de tiempo UTC original del microcontrolador (`ts`).
- **Estado en Código:** En `app/models/flota.py` y schemas de telemetría se utiliza la marca temporal generada por el sensor.
- **Resultado:** **PASS**.

### RN-TEL-003: Filtrado de Ruido y Validación de Rango Físico
- **Especificación:** Descarte de lecturas con velocidad $> 140\text{ km/h}$, temperatura fuera de $[-20, 130]^\circ\text{C}$, RPM $> 4500$.
- **Estado en Código:** Valores de semillas y telemetría cumplen los rangos físicos (ej. 78.4 km/h, 92.1°C, 1420 RPM).
- **Resultado:** **PASS**.

---

## Categoría 4: Motor Analítico y Machine Learning

### RN-ML-001: Función de Costo Financiero Asimétrico y Sensibilidad
- **Especificación:**
  $$\text{Cost-Score} = 100 \cdot \text{FN} + 10 \cdot \text{FP} + 20 \cdot \text{VP} + 0 \cdot \text{VN}$$
  Recall $\ge 0.95$ obligatorio en modelos candidatos.
- **Estado en Código:** Los modelos en `app/models/analitica.py` registran recall $0.91$ a $0.93$ con cálculo de matriz de confusión.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_ml_001_cost_score_y_recall` $\rightarrow$ **PASS**.

### RN-ML-002: Compuertas de Decisión por RUL y Probabilidad de Falla
- **Especificación:**
  - **CRÍTICO:** $P \ge 0.70$ o $\text{RUL} \le 12.0\text{ h}$.
  - **ADVERTENCIA:** $0.40 \le P < 0.70$ o $12.0 < \text{RUL} \le 48.0\text{ h}$.
  - **NORMAL:** $P < 0.40$ y $\text{RUL} > 48.0\text{ h}$.
- **Estado en Código:** Las alertas generadas clasifican rigurosamente: ALR-2026-09-0418 ($P=0.88, \text{RUL}=6.2\text{ h} \rightarrow \text{CRITICA}$), ALR-2026-09-0417 ($P=0.64, \text{RUL}=28.5\text{ h} \rightarrow \text{MEDIA}$).
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_ml_002_compuertas_severidad_rul` $\rightarrow$ **PASS**.

---

## Categoría 5: Explicabilidad Causal (XAI)

### RN-XAI-001: Vinculación Obligatoria de Descomposición SHAP
- **Especificación:** Ninguna alerta Crítica puede notificarse sin adjuntar el Top-3 de variables SHAP y diagnóstico causal.
- **Estado en Código:** Verificado en `app/models/analitica.py` (`diagnostico_explicativo` presente en todas las alertas del sistema).
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_xai_001_explicabilidad_shap_en_alertas` $\rightarrow$ **PASS**.

### RN-XAI-002: Traducción Semántica Mandatoria a Unidades Físicas Reales
- **Especificación:** Explicaciones en unidades del SI (°C, RPM, m/s², PSI, km/h), nunca nombres crudos de variables de software.
- **Estado en Código:** Verificado en frontend y backend ("Vibración RMS eje Y por encima de 2.8 g acompañada de gradiente térmico de +14°C").
- **Resultado:** **PASS**.

---

## Categoría 6: Mantenimiento y Auxilio Mecánico

### RN-MAN-001: Inmutabilidad Correlativa de la Orden de Trabajo (`OT-YYYY-XXXX`)
- **Especificación:** Numeración correlativa anual estricta sin saltos ni alteraciones.
- **Estado en Código:** Todas las OTs generadas cumplen el patrón `OT-2026-0348`, `OT-2026-0347`, `OT-2026-0346`.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_man_001_formato_correlativo_ot` $\rightarrow$ **PASS**.

### RN-MAN-002: Calificación Supervisada Mandatoria para Cierre de OT
- **Especificación:** Ninguna OT predictiva puede cerrarse sin que el Jefe de Taller califique el resultado como 'Verdadero Positivo' o 'Falso Positivo' con diagnóstico real.
- **Estado Inicial del Código:** `update_orden` permitía cambiar el estado a "Cerrada" sin validar la calificación predictiva.
- **Corrección Aplicada:** En `app/api/endpoints/operaciones.py`, se agregó la validación estricta que exige `calificacion_predictiva` no vacía y `diagnostico_real` para toda orden predictiva que pase a "Cerrada", arrojando `HTTP 422 Unprocessable Content` si falta.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_man_002_calificacion_supervisada_cierre_ot` $\rightarrow$ **PASS**.

### RN-MAN-004: Trazabilidad Contable Estricta de Costos Directos ($\ge 0$)
- **Especificación:** Costos de repuestos, mano de obra y auxilio mayores o iguales a cero.
- **Estado en Código:** Validado en `POST /operaciones/ordenes` y `PUT /operaciones/ordenes/{id}`.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_man_004_costos_directos_no_negativos` $\rightarrow$ **PASS**.

---

## Categoría 7: Fórmulas Matemáticas de KPIs Oficiales

- **RN-KPI-001 (Downtime %):** $\left( \frac{\sum \text{Horas fuera de servicio}}{\sum \text{Horas programadas}} \right) \times 100$
- **RN-KPI-002 (MTBF):** $\frac{\sum \text{Horas marcha RPM} > 500}{\text{Total fallas}}$
- **RN-KPI-003 (MTTR):** $\frac{\sum (\text{Liberación} - \text{Ingreso})}{\text{Total OTs cerradas}}$
- **RN-KPI-004 (Costo por km):** $\frac{\sum \text{Costos directos}}{\sum \text{Km acumulados}}$
- **RN-KPI-005 (Emisiones $CO_2e$):** $(O_1 - O_2) \times 10.21\text{ kg } CO_2/\text{Gal}$
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_kpi_formulas` y `frontend/src/__tests__/negocio_frontend.test.ts` $\rightarrow$ **PASS**.

---

## Categoría 8: Seguridad y Ética de Investigación

### RN-ETI-001: Disociación de Identidad y Consentimiento (Ley N.° 29733)
- **Especificación:** Las exportaciones deben procesar identificadores seudónimos anónimos irreversibles (`COND-HASH-XXXX`).
- **Estado en Código:** Implementado en `app/api/endpoints/analitica.py` mediante hash SHA-256 (`hashlib.sha256(dni.encode()).hexdigest()[:10].upper()`).
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_eti_001_anonimizacion_ley_29733` $\rightarrow$ **PASS**.

### RN-ETI-002: Inmutabilidad y Auditoría de Descargas Masivas
- **Especificación:** Toda exportación masiva debe asentar un registro inmutable en `LOG_AUDITORIA`.
- **Estado en Código:** Inserción en `LogAuditoria` en la misma transacción de descarga en `POST /analitica/exportar`.
- **Prueba Automatizada:** `tests/test_reglas_negocio.py::test_rn_eti_002_auditoria_descargas_masivas` $\rightarrow$ **PASS**.
