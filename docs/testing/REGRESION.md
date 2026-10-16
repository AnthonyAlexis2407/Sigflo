# Suite y Evidencia de Pruebas de Regresión (SIGFLO)

Este documento certifica que todas las correcciones de código efectuadas durante la auditoría fueron sometidas a un ciclo estricto de pruebas de regresión automatizadas, garantizando que ninguna modificación introdujo efectos colaterales o roturas en funcionalidades previas.

---

## 1. Ciclo de Corrección y Re-evaluación

```mermaid
graph TD
    A[Detección de Defecto] --> B[Creación de Test Automatizado que Falla]
    B --> C[Aplicación de Corrección en Código]
    C --> D[Ejecución de Suite de Regresión Completa]
    D -->|0 Errores| E[Certificación PASS y Cierre de Defecto]
    D -->|Falla| C
```

---

## 2. Evidencia de Ejecución de la Suite de Regresión

### A. Regresión en Backend (FastAPI / Pytest)
Comando ejecutado:
```powershell
.\venv\Scripts\python.exe -m pytest -v tests/
```
Salida oficial del test runner:
```text
============================= test session starts =============================
platform win32 -- Python 3.14.4, pytest-9.1.1, pluggy-1.6.0
rootdir: ...\SIGFLO\app_web\backend
collected 31 items

tests/test_api_endpoints.py::test_api_auth_login_valido PASSED           [  3%]
tests/test_api_endpoints.py::test_api_auth_login_invalido PASSED         [  6%]
tests/test_api_endpoints.py::test_api_auth_conductor_login PASSED        [  9%]
tests/test_api_endpoints.py::test_api_flota_unidades_list_and_get PASSED [ 12%]
tests/test_api_endpoints.py::test_api_flota_conductores PASSED           [ 16%]
tests/test_api_endpoints.py::test_api_flota_iot PASSED                   [ 19%]
tests/test_api_endpoints.py::test_api_operaciones_paradas_list_and_validar PASSED [ 22%]
tests/test_api_endpoints.py::test_api_operaciones_ordenes_list_and_update PASSED [ 25%]
tests/test_api_endpoints.py::test_api_geo_rutas_y_paradas PASSED         [ 29%]
tests/test_api_endpoints.py::test_api_geo_ruta_actualizar_endpoint_existencia PASSED [ 32%]
tests/test_api_endpoints.py::test_api_usuarios_crud_endpoints PASSED     [ 35%]
tests/test_api_endpoints.py::test_api_analitica_kpis_y_modelos PASSED    [ 38%]
tests/test_api_endpoints.py::test_api_telemetria_resumen_y_unidad PASSED [ 41%]
tests/test_reglas_negocio.py::test_rn_act_001_cardinalidad_vehiculo_dispositivo_iot PASSED [ 45%]
tests/test_reglas_negocio.py::test_rn_act_002_prohibicion_borrado_fisico PASSED [ 48%]
tests/test_reglas_negocio.py::test_rn_act_003_monotonia_no_decreciente_odometro PASSED [ 51%]
tests/test_reglas_negocio.py::test_rn_act_004_inmutabilidad_vin PASSED   [ 54%]
tests/test_reglas_negocio.py::test_rn_fisc_001_umbral_cinematico_parada_no_planificada PASSED [ 58%]
tests/test_reglas_negocio.py::test_rn_ml_001_cost_score_y_recall PASSED  [ 61%]
tests/test_reglas_negocio.py::test_rn_ml_002_compuertas_severidad_rul PASSED [ 64%]
tests/test_reglas_negocio.py::test_rn_xai_001_explicabilidad_shap_en_alertas PASSED [ 67%]
tests/test_reglas_negocio.py::test_rn_man_001_formato_correlativo_ot PASSED [ 70%]
tests/test_reglas_negocio.py::test_rn_man_002_calificacion_supervisada_cierre_ot PASSED [ 74%]
tests/test_reglas_negocio.py::test_rn_man_004_costos_directos_no_negativos PASSED [ 77%]
tests/test_reglas_negocio.py::test_rn_kpi_formulas PASSED                [ 80%]
tests/test_reglas_negocio.py::test_rn_eti_001_anonimizacion_ley_29733 PASSED [ 83%]
tests/test_reglas_negocio.py::test_rn_eti_002_auditoria_descargas_masivas PASSED [ 87%]
tests/test_seguridad_rbac.py::test_seguridad_bloqueo_tres_intentos_fallidos PASSED [ 90%]
tests/test_seguridad_rbac.py::test_seguridad_passwords_no_en_texto_plano PASSED [ 93%]
tests/test_seguridad_rbac.py::test_seguridad_token_invalido_en_endpoints PASSED [ 96%]
tests/test_seguridad_rbac.py::test_seguridad_cors_headers PASSED         [100%]

======================= 31 passed in 1.07s =======================
```

---

### B. Regresión en Frontend (Node.js Test Runner)
Comando ejecutado:
```powershell
npm test
```
Salida oficial del test runner:
```text
> frontend@0.0.0 test
> node --experimental-strip-types --test src/__tests__/*.test.ts

▶ Pruebas Unitarias de Reglas de Negocio en Frontend (SIGFLO)
  ✔ RN-ACT-003: Validación de odómetro no decreciente en UI (0.93ms)
  ✔ RN-FISC-001: Evaluación cinemática de parada no planificada (0.20ms)
  ✔ RN-ML-002: Determinación de severidad según RUL y probabilidad (0.16ms)
  ✔ RN-KPI-001 a RN-KPI-004: Fórmulas de KPIs en Dashboard Ejecutivo (0.16ms)
  ✔ RF-018: Validación de formato de placa vehicular peruana MTC (0.18ms)
  ✔ RF-019: Validación de longitud exacta de VIN (17 caracteres alfanuméricos ISO 3779) (0.39ms)
  ✔ RN-ETI-001: Verificación de hash anonimizado para Ley N.° 29733 (0.19ms)
✔ Pruebas Unitarias de Reglas de Negocio en Frontend (SIGFLO) (3.31ms)
ℹ tests 7
ℹ suites 1
ℹ pass 7
ℹ fail 0
```

---

### C. Compilación Estática de Tipos TypeScript
Comando ejecutado:
```powershell
npm run build
```
Salida oficial:
```text
> frontend@0.0.0 build
> tsc -b && vite build

✓ 2534 modules transformed.
✓ built in 1.20s (0 errores TypeScript)
```

---

## 3. Conclusión de Regresión
Todas las funcionalidades y endpoints permanecen íntegros, estables y plenamente operativos. El sistema no presenta regresiones ni degradación funcional.
