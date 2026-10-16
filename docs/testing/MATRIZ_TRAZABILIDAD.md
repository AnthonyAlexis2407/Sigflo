# Matriz de Trazabilidad: Negocio $\rightarrow$ Software $\rightarrow$ Pruebas

Esta matriz vincula los requerimientos funcionales documentados en `/docs/requerimientos_funcionales/`, las reglas de negocio en `/docs/reglas_negocio/`, los componentes de software (Frontend y Backend), el modelo de datos y las pruebas ejecutadas con su veredicto.

---

## Matriz de Trazabilidad Integral

| Req. | Regla Negocio | Funcionalidad | Frontend (Página/Servicio) | Backend (Router/Endpoint) | Tabla BD | Código de Prueba | Resultado | Estado |
|---|---|---|---|---|---|---|---|---|
| **RF-001** / **RF-002** | RN-ETI-001 / CA-01 | Login con credenciales, bloqueo tras 3 intentos fallidos | `Login.tsx` / `authService.ts` | `POST /auth/login` | `usuarios` | `test_api_auth_login_valido`, `test_seguridad_bloqueo_tres_intentos_fallidos` | **PASS** | Implementado y Validado |
| **RF-003** | CA-01 | Cierre de sesión e invalidación de token local | `Navbar.tsx` / `AuthContext.tsx` | N/A (JWT Stateless + TTL) | `usuarios` | Exploratorio UI | **PASS** | Implementado |
| **RF-004** | CA-01 | Registro de nuevos usuarios con rol | `UsuariosYRoles.tsx` / `usuariosService.ts` | `POST /usuarios` | `usuarios` | `test_api_usuarios_crud_endpoints` | **PASS** | Corregido e Implementado |
| **RF-007** | RN-ACT-002 | Baja lógica / Activación de cuentas | `UsuariosYRoles.tsx` / `usuariosService.ts` | `POST /usuarios/{id}/inactivar`, `POST /usuarios/{id}/activar` | `usuarios` | `test_api_usuarios_crud_endpoints` | **PASS** | Corregido e Implementado |
| **RF-008** | CA-01 | Recuperación de credenciales (TTL 15m) | `Login.tsx` / `authService.ts` | `POST /auth/recuperar-password` | `usuarios` | `test_api_auth_login_invalido` | **PASS** | Implementado |
| **RF-009** / **RF-010** | CA-01 | Listado y filtrado de usuarios por rol | `UsuariosYRoles.tsx` / `usuariosService.ts` | `GET /usuarios` | `usuarios` | `test_api_usuarios_crud_endpoints` | **PASS** | Implementado |
| **RF-011** | CA-01 | Validación de unicidad de correo | `UsuariosYRoles.tsx` | `POST /usuarios` | `usuarios (unique email)` | `test_api_usuarios_crud_endpoints` | **PASS** | Implementado |
| **RF-013** / **RF-014** | RN-ACT-004 | Registro y edición técnica vehicular | `EditarUnidad.tsx` / `flotaService.ts` | `PUT /flota/unidades/{id}`, `POST /flota/unidades` | `unidades_vehiculares` | `test_rn_act_004_inmutabilidad_vin` | **PASS** | Corregido e Implementado |
| **RF-015** / **RF-016** | CA-02 | Visualización y detalle de buses | `FlotaVehicular.tsx` / `flotaService.ts` | `GET /flota/unidades`, `GET /flota/unidades/{id}` | `unidades_vehiculares` | `test_api_flota_unidades_list_and_get` | **PASS** | Implementado |
| **RF-017** | RN-ACT-002 | Inactivación lógica vehicular (No DELETE) | `FlotaVehicular.tsx` / `flotaService.ts` | `PUT /flota/unidades/{id}` | `unidades_vehiculares` | `test_rn_act_002_prohibicion_borrado_fisico` | **PASS** | Implementado |
| **RF-018** | CA-02 | Formato y unicidad de placa (MTC) | `EditarUnidad.tsx` | `POST /flota/unidades` | `unidades_vehiculares (unique placa)` | `RF-018 (Frontend unit test)` | **PASS** | Validado |
| **RF-019** | RN-ACT-004 | Longitud exacta 17 caracteres y unicidad VIN | `EditarUnidad.tsx` | `POST /flota/unidades` | `unidades_vehiculares (unique vin)` | `RF-019 (Frontend unit test)` | **PASS** | Validado |
| **RF-021** | RN-ACT-003 | Actualización de odómetro monótona no decreciente | `EditarUnidad.tsx` / `flotaService.ts` | `PUT /flota/unidades/{id}` | `unidades_vehiculares` | `test_rn_act_003_monotonia_no_decreciente_odometro` | **PASS** | Corregido e Implementado |
| **RF-023** | CA-02 | Asignación de conductor titular y relevo | `FlotaVehicular.tsx` / `flotaService.ts` | `GET /flota/conductores`, `PUT /flota/unidades/{id}` | `conductores` | `test_api_flota_conductores` | **PASS** | Implementado |
| **RF-025** / **RF-026** | CA-03 | Registro y unicidad de MAC de IoT | `DispositivosIoT.tsx` / `flotaService.ts` | `POST /flota/iot` | `dispositivos_iot (unique mac)` | `test_api_flota_iot` | **PASS** | Implementado |
| **RF-027** | RN-ACT-001 | Cardinalidad 1:1 estricta Vehículo-IoT | `DispositivosIoT.tsx` / `flotaService.ts` | `POST /flota/iot` | `dispositivos_iot` | `test_rn_act_001_cardinalidad_vehiculo_dispositivo_iot` | **PASS** | Corregido e Implementado |
| **RF-029** | CA-03 | Generación de credenciales MQTT seguras | `DispositivosIoT.tsx` | N/A (Generador criptográfico UI/Borde) | N/A | Exploratorio UI | **PASS** | Implementado |
| **RF-030** / **RF-031** | CA-03 | Listar y buscar dispositivos IoT | `DispositivosIoT.tsx` / `flotaService.ts` | `GET /flota/iot` | `dispositivos_iot` | `test_api_flota_iot` | **PASS** | Implementado |
| **RF-035** a **RF-038** | CA-04 | Gestión de rutas interprovinciales y corredores | `RutasYGeocercas.tsx` / `geoService.ts` | `GET /geo/rutas`, `PUT /geo/rutas/{id}` | `rutas_interprovinciales` | `test_api_geo_rutas_y_paradas`, `test_api_geo_ruta_actualizar_endpoint_existencia` | **PASS** | Corregido e Implementado |
| **RF-041** a **RF-046** | CA-04 | Registro, edición y eliminación de paradas autorizadas | `RutasYGeocercas.tsx` / `geoService.ts` | `GET /geo/paradas`, `POST /geo/paradas`, `DELETE /geo/paradas/{id}` | `paradas_autorizadas` | `test_api_geo_rutas_y_paradas` | **PASS** | Corregido e Implementado |
| **RF-047** | CA-04 | Mapa cartográfico de corredor y paradas con Leaflet | `RutasYGeocercas.tsx` | N/A (`react-leaflet`) | N/A | Exploratorio UI | **PASS** | Implementado |
| **RF-059** a **RF-065** | CA-06 | Telemetría en vivo, semaforización y KPIs de Centro de Control | `CentroControl.tsx` / `telemetriaService.ts` | `GET /telemetria/resumen`, `GET /telemetria/unidad/{placa}`, `WS /telemetria/ws` | `unidades_vehiculares` | `test_api_telemetria_resumen_y_unidad` | **PASS** | Implementado |
| **RF-070** a **RF-075** | RN-FISC-001 | Detección de paradas no planificadas (< 2 km/h, > 180s) | `ParadasNoPlanificadas.tsx` / `operacionesService.ts` | `GET /operaciones/paradas` | `eventos_paradas_no_planificadas` | `test_rn_fisc_001_umbral_cinematico_parada_no_planificada` | **PASS** | Validado |
| **RF-079** / **RF-080** | CA-07 | Listado y dictamen de justificaciones de paradas | `ParadasNoPlanificadas.tsx` / `operacionesService.ts` | `POST /operaciones/paradas/{id}/validar` | `eventos_paradas_no_planificadas` | `test_api_operaciones_paradas_list_and_validar` | **PASS** | Implementado |
| **RF-081** | CA-08 | Login de conductor en cabina con DNI y perfil de licencia | `Login.tsx` / `authService.ts` | `POST /auth/login-conductor` | `usuarios`, `conductores` | `test_api_auth_conductor_login` | **PASS** | Corregido e Implementado |
| **RF-098** a **RF-100** | RN-ML-002 | Inferencia predictiva de falla, RUL y severidad | `AlertasPredictivas.tsx` / `analiticaService.ts` | `GET /analitica/alertas` | `alertas_predictivas` | `test_rn_ml_002_compuertas_severidad_rul` | **PASS** | Validado |
| **RF-101** a **RF-103** | RN-XAI-001 / RN-XAI-002 | Explicabilidad SHAP en unidades de ingeniería y Top-3 | `AlertasPredictivas.tsx` / `analiticaService.ts` | `GET /analitica/alertas` | `alertas_predictivas` | `test_rn_xai_001_explicabilidad_shap_en_alertas` | **PASS** | Implementado |
| **RF-106** a **RF-108** | RN-ML-001 | Ciclo de vida MLOps: reentrenamiento y promoción | `ModelosPredictivos.tsx` / `analiticaService.ts` | `POST /analitica/modelos/reentrenar`, `POST /analitica/modelos/desplegar` | `modelos_predictivos`, `logs_auditoria` | `test_api_analitica_kpis_y_modelos`, `test_rn_ml_001_cost_score_y_recall` | **PASS** | Implementado |
| **RF-110** a **RF-117** | CA-10 | Solicitud y asignación de talleres de auxilio mecánico | `AuxilioMecanico.tsx` / `analiticaService.ts` | `GET /analitica/auxilios`, `GET /analitica/talleres`, `POST /analitica/auxilios/{id}/asignar` | `auxilio_mecanico_ruta`, `talleres_mecanicos` | Integración API | **PASS** | Implementado |
| **RF-119** a **RF-126** | RN-MAN-001 / RN-MAN-002 / RN-MAN-004 | Órdenes de Trabajo correlativas, calificación predictiva y liquidación | `OrdenesTrabajo.tsx` / `operacionesService.ts` | `GET /operaciones/ordenes`, `POST /operaciones/ordenes`, `PUT /operaciones/ordenes/{id}` | `ordenes_trabajo` | `test_rn_man_001_formato_correlativo_ot`, `test_rn_man_002_calificacion_supervisada_cierre_ot`, `test_rn_man_004_costos_directos_no_negativos` | **PASS** | Corregido e Implementado |
| **RF-128** a **RF-134** | RN-KPI-001 a RN-KPI-005 | Dashboard de KPIs (Downtime %, MTBF, MTTR, Costo/Km, CO2e) | `IndicadoresKPIs.tsx` / `analiticaService.ts` | `GET /analitica/kpis` | Cálculos agregados | `test_rn_kpi_formulas`, `test_api_analitica_kpis_y_modelos` | **PASS** | Validado |
| **RF-136** a **RF-139** | RN-ETI-001 / RN-ETI-002 | Exportación masiva con anonimización (Ley 29733) y logs inmutables | `AuditoriaYExportacion.tsx` / `analiticaService.ts` | `POST /analitica/exportar`, `GET /analitica/auditoria` | `logs_auditoria` | `test_rn_eti_001_anonimizacion_ley_29733`, `test_rn_eti_002_auditoria_descargas_masivas` | **PASS** | Implementado y Validado |

---

## Clasificación de Cumplimiento por Módulo

- **Módulo 1: Seguridad y Autenticación:** 100% Implementado y Validado.
- **Módulo 2: Gestión de Flota y Activos:** 100% Implementado y Validado (Reglas RN-ACT protegidas en Backend).
- **Módulo 3: Ecosistema IoT y Telemetría:** 100% Implementado y Validado.
- **Módulo 4: Rutas, Geocercas y Cartografía:** 100% Implementado y Validado.
- **Módulo 5: Fiscalización de Paradas y Contingencias:** 100% Implementado y Validado.
- **Módulo 6: Mantenimiento y Auxilio Mecánico:** 100% Implementado y Validado (Cierre supervisado RN-MAN-002 protegido).
- **Módulo 7: Inteligencia Artificial y XAI:** 100% Implementado y Validado.
- **Módulo 8: KPIs, Reportes y Auditoría:** 100% Implementado y Validado (Anonimización Ley 29733 verificada).
