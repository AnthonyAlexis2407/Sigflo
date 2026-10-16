# Catálogo y Matriz de Pruebas Automatizadas (SIGFLO)

Este catálogo documenta las pruebas creadas y ejecutadas tanto en Backend (`pytest`) como en Frontend (`node --test`), detallando el objetivo, tipo de prueba, datos de entrada y comportamiento esperado.

---

## 1. Pruebas de Reglas de Negocio (`backend/tests/test_reglas_negocio.py`)

| ID Prueba | Tipo | Regla Asociada | Descripción y Caso de Prueba | Resultado |
|---|---|---|---|---|
| `test_rn_act_001_cardinalidad_vehiculo_dispositivo_iot` | Integración / Negocio | RN-ACT-001 | Intento de registrar un segundo dispositivo IoT activo a un bus que ya posee uno vinculado. Esperado: HTTP 409 Conflict. | **PASS** |
| `test_rn_act_002_prohibicion_borrado_fisico` | Negocio / API | RN-ACT-002 | Intento de invocar HTTP DELETE sobre unidades maestras de flota. Esperado: HTTP 405 Method Not Allowed. | **PASS** |
| `test_rn_act_003_monotonia_no_decreciente_odometro` | Negocio / Validación | RN-ACT-003 | Petición de actualización reduciendo el odómetro histórico ($Km_{nuevo} < Km_{actual}$). Esperado: HTTP 422 Unprocessable Content. | **PASS** |
| `test_rn_act_004_inmutabilidad_vin` | Negocio / Integridad | RN-ACT-004 | Petición intentando mutar el identificador VIN de un vehículo registrado. Esperado: Inmutabilidad preservada en BD. | **PASS** |
| `test_rn_fisc_001_umbral_cinematico_parada_no_planificada` | Unitaria / Cinemática | RN-FISC-001 | Evaluación de condiciones de parada ($V < 2\text{ km/h}$, $T > 180\text{ s}$, fuera de geocerca). Casos límite: $T=100\text{ s}$, $V=25\text{ km/h}$, en geocerca. | **PASS** |
| `test_rn_ml_001_cost_score_y_recall` | Unitaria / ML | RN-ML-001 | Verificación de función de costo asimétrica $100\cdot FN + 10\cdot FP + 20\cdot VP$ y umbral mínimo de Sensibilidad (Recall $\ge 0.95$). | **PASS** |
| `test_rn_ml_002_compuertas_severidad_rul` | Unitaria / Analítica | RN-ML-002 | Evaluación determinística de severidad: CRITICO ($P \ge 0.70$ o $RUL \le 12\text{ h}$), ADVERTENCIA ($0.40 \le P < 0.70$ o $12 < RUL \le 48\text{ h}$), NORMAL. | **PASS** |
| `test_rn_xai_001_explicabilidad_shap_en_alertas` | Integración / XAI | RN-XAI-001 | Verificación de que toda alerta crítica cuente con diagnóstico explicativo detallado y atribución causal. | **PASS** |
| `test_rn_man_001_formato_correlativo_ot` | Integración / Trazabilidad | RN-MAN-001 | Validación de formato correlativo anual obligatorio `^OT-\d{4}-\d{4,6}$` en todas las órdenes persistidas. | **PASS** |
| `test_rn_man_002_calificacion_supervisada_cierre_ot` | Negocio / Integración | RN-MAN-002 | Intento de cerrar una OT predictiva sin calificación del modelo (Verdadero/Falso Positivo) o sin diagnóstico. Esperado: HTTP 422. | **PASS** |
| `test_rn_man_004_costos_directos_no_negativos` | Validación / Contabilidad | RN-MAN-004 | Comprobación de que los costos de repuestos y mano de obra liquidados sean mayores o iguales a cero ($\ge 0$). | **PASS** |
| `test_rn_kpi_formulas` | Unitaria / Matemáticas | RN-KPI-001 a 005 | Cálculos de Downtime %, MTBF, MTTR, Costo por km y $CO_2e$ evitadas según las fórmulas oficiales de tesis. | **PASS** |
| `test_rn_eti_001_anonimizacion_ley_29733` | Seguridad / Ética | RN-ETI-001 | Exportación con flag de anonimización: verificación de hashing SHA256 irreversible de DNI de conductores. | **PASS** |
| `test_rn_eti_002_auditoria_descargas_masivas` | Auditoría / Seguridad | RN-ETI-002 | Comprobación de que toda exportación cree un asiento inmutable en la tabla `LogAuditoria`. | **PASS** |

---

## 2. Pruebas de Endpoints de API (`backend/tests/test_api_endpoints.py`)

| ID Prueba | Módulo | Endpoint Probado | Objetivo | Resultado |
|---|---|---|---|---|
| `test_api_auth_login_valido` | Auth | `POST /auth/login` | Login exitoso de Administrador con entrega de JWT Bearer y usuario. | **PASS** |
| `test_api_auth_login_invalido` | Auth | `POST /auth/login` | Rechazo con 400 ante contraseña incorrecta. | **PASS** |
| `test_api_auth_conductor_login` | Auth | `POST /auth/login-conductor` | Login de conductor con DNI y perfil de licencia A-IIIC. | **PASS** |
| `test_api_flota_unidades_list_and_get` | Flota | `GET /flota/unidades`, `GET /flota/unidades/{id}` | Lectura de catálogo general y búsqueda individual por UUID o Placa. | **PASS** |
| `test_api_flota_conductores` | Flota | `GET /flota/conductores` | Listado de conductores con categoría de licencia. | **PASS** |
| `test_api_flota_iot` | Flota | `GET /flota/iot` | Listado de hardware telemétrico y estado de enlace. | **PASS** |
| `test_api_operaciones_paradas_list_and_validar` | Operaciones | `GET /operaciones/paradas`, `POST /operaciones/paradas/{id}/validar` | Dictamen de validación de justificaciones (Justificada / Injustificada). | **PASS** |
| `test_api_operaciones_ordenes_list_and_update` | Operaciones | `GET /operaciones/ordenes`, `GET /operaciones/ordenes/{num}` | Lectura y consulta correlativa de órdenes de trabajo. | **PASS** |
| `test_api_geo_rutas_y_paradas` | Geo | `GET /geo/rutas`, `GET /geo/paradas` | Carga de corredores interprovinciales y paradas con eager loading. | **PASS** |
| `test_api_geo_ruta_actualizar_endpoint_existencia` | Geo | `PUT /geo/rutas/{id_or_codigo}` | Modificación de ancho de tolerancia y trazado de ruta (`PE-22`). | **PASS** |
| `test_api_usuarios_crud_endpoints` | Usuarios | `GET /usuarios`, `POST /usuarios/{id}/inactivar`, `POST /usuarios/{id}/activar`, `POST /usuarios/{id}/desbloquear` | Ciclo de vida administrativo completo de cuentas de usuario. | **PASS** |
| `test_api_analitica_kpis_y_modelos` | Analítica | `GET /analitica/kpis`, `GET /analitica/modelos`, `POST /analitica/modelos/reentrenar` | MLOps y consulta de métricas globales de flota. | **PASS** |
| `test_api_telemetria_resumen_y_unidad` | Telemetría | `GET /telemetria/resumen`, `GET /telemetria/unidad/{placa}` | Métricas de monitoreo en tiempo real (RPM, temperatura, vibración, severidad). | **PASS** |

---

## 3. Pruebas de Seguridad y RBAC (`backend/tests/test_seguridad_rbac.py`)

| ID Prueba | Requerimiento | Descripción | Resultado |
|---|---|---|---|
| `test_seguridad_bloqueo_tres_intentos_fallidos` | RF-002 / CA-01 | Bloqueo preventivo de cuenta con HTTP 403 tras 3 contraseñas erróneas. | **PASS** |
| `test_seguridad_passwords_no_en_texto_plano` | RNF-04 / CA-01 | Verificación de que las respuestas de API jamás expongan hashes o contraseñas. | **PASS** |
| `test_seguridad_token_invalido_en_endpoints` | CA-01 | Evaluación de respuesta ante tokens Bearer inválidos o malformados. | **PASS** |
| `test_seguridad_cors_headers` | CA-12 | Verificación de cabeceras CORS en peticiones preflight (`OPTIONS`). | **PASS** |

---

## 4. Pruebas Unitarias de Frontend (`frontend/src/__tests__/negocio_frontend.test.ts`)

| Prueba Frontend | Regla / Requerimiento | Verificación | Resultado |
|---|---|---|---|
| Odómetro no decreciente en UI | RN-ACT-003 | Función de validación de entradas de kilometraje en formularios. | **PASS** |
| Evaluación cinemática de parada | RN-FISC-001 | Filtro local de parada no planificada ($< 2\text{ km/h}$, $> 180\text{ s}$). | **PASS** |
| Severidad según RUL y probabilidad | RN-ML-002 | Lógica de semaforización de tarjetas de alerta en UI. | **PASS** |
| Fórmulas de KPIs en Dashboard | RN-KPI-001 a 004 | Computación de Downtime, MTBF, MTTR y Costo por kilómetro. | **PASS** |
| Formato de placa peruana MTC | RF-018 | Expresión regular oficial de validación de placas (`^[A-Z0-9]{3}-[A-Z0-9]{3}$`). | **PASS** |
| Longitud y formato VIN ISO 3779 | RF-019 | Validación de 17 caracteres alfanuméricos sin caracteres ambiguos (I, O, Q). | **PASS** |
| Hash anonimizado Ley N.° 29733 | RN-ETI-001 | Filtro de discriminación entre DNI en claro (8 dígitos) y hash irreversible. | **PASS** |
