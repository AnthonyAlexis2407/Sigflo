# Registro de Defectos Encontrados y Corregidos (SIGFLO)

Este registro clasifica los defectos identificados durante la auditoría técnica y funcional de acuerdo a los estándares de QA:
- **CRÍTICO:** Afecta la operatividad fundamental del sistema o causa excepciones no controladas (500) en flujos principales.
- **ALTO:** Incumplimiento directo de reglas de negocio críticas o endpoints de integración no disponibles (404/405).
- **MEDIO:** Falta de validación en casos límite o desalineación entre capas (Frontend / Backend).
- **BAJO:** Warnings de sintaxis, deprecaciones o inconsistencias menores de formato.

---

## Catálogo de Defectos

### DEF-001 [CRÍTICO]: Error 500 por Falla de Serialización Pydantic en Login de Conductor
- **Módulo:** Autenticación (`/auth`)
- **Requerimiento:** RF-081 (Iniciar sesión del conductor en cabina)
- **Archivo afectado:** `app/api/endpoints/auth.py`
- **Función afectada:** `login_conductor`
- **Descripción:** El endpoint `POST /api/v1/auth/login-conductor` retornaba un diccionario con `user: user` (instancia de modelo SQLAlchemy `Usuario`). Al no estar serializado mediante un schema Pydantic, FastAPI arrojaba `PydanticSerializationError: Unable to serialize unknown type: <class 'app.models.usuario.Usuario'>`, impidiendo el acceso a los conductores con error 500 Internal Server Error.
- **Corrección aplicada:** Se convirtió la instancia a modelo Pydantic explícito utilizando `UsuarioSchema.model_validate(user)`.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_api_auth_conductor_login` PASS).

---

### DEF-002 [ALTO]: Error 405 Method Not Allowed al Actualizar Rutas Interprovinciales
- **Módulo:** Geocercas y Rutas (`/geo`)
- **Requerimiento:** RF-038 (Editar trazado y parámetros de ruta)
- **Archivo afectado:** `app/api/endpoints/geo.py`
- **Descripción:** El frontend en `geoService.actualizarRuta(id, data)` realizaba peticiones `PUT /api/v1/geo/rutas/{id}` (por ejemplo `PUT /api/v1/geo/rutas/PE-22`). Sin embargo, el backend carecía por completo del handler `PUT /rutas/{id_or_codigo}`, generando respuestas 405 Method Not Allowed y bloqueando la persistencia de cambios en corredores y tolerancias.
- **Corrección aplicada:** Se implementó el endpoint `PUT /rutas/{id_or_codigo}` con soporte polimórfico para UUID y código alfanumérico (ej. `PE-22`), actualizando campos y persistiendo en base de datos.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_api_geo_ruta_actualizar_endpoint_existencia` PASS).

---

### DEF-003 [ALTO]: Error 404 Not Found al Reactivar Usuarios en Módulo de Roles
- **Módulo:** Usuarios y Roles (`/usuarios`)
- **Requerimiento:** RF-007 (Inactivar / Reactivar cuenta de usuario)
- **Archivo afectado:** `app/api/endpoints/usuarios.py`
- **Descripción:** El frontend en `usuariosService.activarUsuario(id)` invocaba `POST /api/v1/usuarios/{id}/activar`. El backend solo contaba con `desbloquear` e `inactivar`, respondiendo 404 Not Found cuando un Administrador intentaba reactivar una cuenta dada de baja.
- **Corrección aplicada:** Se creó el endpoint `POST /api/v1/usuarios/{id_usuario}/activar` que conmuta `user.activo = True` y genera el respectivo asiento en el registro de auditoría.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_api_usuarios_crud_endpoints` PASS).

---

### DEF-004 [ALTO]: Violación de RN-ACT-001 (Cardinalidad Estricta 1:1 Vehículo-IoT)
- **Módulo:** Flota e IoT (`/flota`)
- **Regla de Negocio:** RN-ACT-001
- **Archivo afectado:** `app/api/endpoints/flota.py`
- **Descripción:** `create_dispositivo` permitía vincular un nuevo hardware IoT a una unidad vehicular que ya tenía un dispositivo activo vinculado, violando la cardinalidad estricta 1:1 exigida por la tesis.
- **Corrección aplicada:** Se incorporó validación previa de existencia de vínculo activo en la base de datos, rechazando con `HTTP 409 Conflict` si la unidad ya se encuentra emparejada.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_rn_act_001_cardinalidad_vehiculo_dispositivo_iot` PASS).

---

### DEF-005 [ALTO]: Violación de RN-ACT-003 (Monotonía No Decreciente del Odómetro)
- **Módulo:** Flota Vehicular (`/flota`)
- **Regla de Negocio:** RN-ACT-003
- **Archivo afectado:** `app/api/endpoints/flota.py`
- **Descripción:** `update_unidad` permitía que peticiones manuales o manipulaciones de API redujeran el odómetro a un valor inferior al actual sin validación en backend.
- **Corrección aplicada:** Se añadió el filtro de validación matemática $Km_{\text{nuevo}} \ge Km_{\text{actual}}$, rechazando cualquier delta negativo con `HTTP 422 Unprocessable Content`.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_rn_act_003_monotonia_no_decreciente_odometro` PASS).

---

### DEF-006 [ALTO]: Violación de RN-ACT-004 (Mutabilidad no Permitida del VIN)
- **Módulo:** Flota Vehicular (`/flota`)
- **Regla de Negocio:** RN-ACT-004
- **Archivos afectados:** `app/schemas/flota.py` y `app/api/endpoints/flota.py`
- **Descripción:** El esquema `UnidadVehicularUpdate` exponía la propiedad `vin: Optional[str]`, permitiendo mutar el número de chasis del activo en la base de datos tras su registro inicial.
- **Corrección aplicada:** Se removió la propiedad `vin` del esquema de actualización y se filtró explícitamente en el backend con `update_data.pop('vin', None)` para garantizar su inmutabilidad pericial.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_rn_act_004_inmutabilidad_vin` PASS).

---

### DEF-007 [ALTO]: Violación de RN-MAN-002 (Cierre de OT Predictiva sin Calificación)
- **Módulo:** Operaciones y Mantenimiento (`/operaciones`)
- **Regla de Negocio:** RN-MAN-002
- **Archivo afectado:** `app/api/endpoints/operaciones.py`
- **Descripción:** `update_orden` permitía cambiar el estado de una Orden de Trabajo predictiva a "Cerrada" sin verificar que el Jefe de Taller hubiera calificado el resultado del modelo (Verdadero/Falso Positivo) ni documentado el diagnóstico real.
- **Corrección aplicada:** Se añadió una compuerta obligatoria en `update_orden` que exige que `calificacion_predictiva` y `diagnostico_real` estén presentes y no vacíos para toda orden predictiva que pase a "Cerrada", arrojando `HTTP 422` en caso contrario.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_rn_man_002_calificacion_supervisada_cierre_ot` PASS).

---

### DEF-008 [MEDIO]: Ausencia de Endpoint POST para Crear Usuarios
- **Módulo:** Usuarios y Roles (`/usuarios`)
- **Requerimiento:** RF-004 y RF-011
- **Archivo afectado:** `app/api/endpoints/usuarios.py`
- **Descripción:** `usuariosService.createUsuario` en frontend llamaba a `POST /usuarios`, pero el backend solo contaba con lectura y conmutaciones lógicas.
- **Corrección aplicada:** Se implementó `POST /api/v1/usuarios` con hasheo de contraseña bcrypt/PBKDF2, validación de unicidad de correo y auditoría automática.
- **Estado:** **CORREGIDO Y VERIFICADO** (`test_api_usuarios_crud_endpoints` PASS).

---

### DEF-009 [BAJO]: Deprecaciones de Pydantic V2 en Schemas Backend
- **Módulo:** Schemas (`app/schemas/`)
- **Archivos afectados:** `usuario.py`, `flota.py`, `geo.py`, `operaciones.py`, `analitica.py`
- **Descripción:** Se utilizaba la sintaxis obsoleta `class Config: from_attributes = True` que emitía múltiples `PydanticDeprecatedSince20` warnings.
- **Corrección aplicada:** Se refactorizaron todos los esquemas para utilizar `model_config = ConfigDict(from_attributes=True)`.
- **Estado:** **CORREGIDO Y VERIFICADO**.

---

## Integración y Verificación End-to-End (Frontend & Backend)

Todos los defectos fueron integrados y validados integralmente en la interfaz de usuario:

| Defecto | Módulo / Componente UI | Validación End-to-End Aplicada | Estado Final |
| :--- | :--- | :--- | :---: |
| **DEF-001** | `Login.tsx` / `authService.ts` | Enrutamiento automático a `/auth/login-conductor` con DNI de 8 dígitos (RF-081). Serialización Pydantic corregida. | **OK (100%)** |
| **DEF-002** | `RutasYGeocercas.tsx` / `geoService.ts` | `PUT /geo/rutas/{id}` actualiza tolerancia de corredor y coordenadas; `DELETE /geo/paradas/{id}` elimina puntos de control. | **OK (100%)** |
| **DEF-003** | `UsuariosYRoles.tsx` / `usuariosService.ts` | Activación de usuarios inactivos vía `POST /usuarios/{id}/activar` con registro en auditoría. | **OK (100%)** |
| **DEF-004** | `EditarUnidad.tsx` / `flotaService.ts` | Prevención de duplicidad de hardware telemático con HTTP 409 Conflict (RN-ACT-001). | **OK (100%)** |
| **DEF-005** | `EditarUnidad.tsx` | Validación reactiva en formulario y compuerta HTTP 422: el odómetro no puede disminuir ($Km_{new} \ge Km_{actual}$) (RN-ACT-003). | **OK (100%)** |
| **DEF-006** | `EditarUnidad.tsx` / `schemas/flota.py` | Campo VIN bloqueado (`readOnly`) con distintivo de inmutabilidad y remoción en DTO de actualización (RN-ACT-004). | **OK (100%)** |
| **DEF-007** | `OrdenesTrabajo.tsx` | Cierre de OT predictiva exige calificación supervisada (VP/FP) y dictamen presencial en taller; compuerta HTTP 422 activa (RN-MAN-002). | **OK (100%)** |
| **DEF-008** | `UsuariosYRoles.tsx` | Formulario modal conectado a `POST /usuarios` con hasheo bcrypt y feedback visual de duplicidad de correo. | **OK (100%)** |
| **DEF-009** | Backend `app/schemas/*` | `ConfigDict(from_attributes=True)` y fechas UTC; 0 warnings en ejecución de pytest. | **OK (100%)** |

---

## Resultados de Pruebas Automatizadas

### Backend (Pytest)
```bash
.\venv\Scripts\pytest.exe -v tests/
# Resultado: 31 passed in 0.97s, 0 warnings
```

### Frontend (Node Test Runner & Vite Build)
```bash
npm test
# Resultado: 7 passed in 139ms, 0 failed

npm run build
# Resultado: 0 TypeScript errors, build completado exitosamente (dist/ generado)
```

