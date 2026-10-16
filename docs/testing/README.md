# SIGFLO — Suite Integral de Testing, Auditoría y Calidad (QA)

Este directorio consolida la documentación formal, matrices de trazabilidad, catálogo de pruebas y reportes de ejecución de la auditoría técnica y funcional de **SIGFLO (Sistema Inteligente de Gestión de Flotas)**.

---

## 1. Alcance de la Auditoría
La auditoría fue ejecutada bajo los roles combinados de **QA Senior, Analista Funcional, Ingeniero de Software, Arquitecto y Especialista en Automatización de Pruebas**, contrastando la implementación real del código contra la documentación del negocio en:
- `/docs/reglas_negocio/` (Categorías 1 a 8)
- `/docs/requerimientos_funcionales/` (RF-001 a RF-140)
- `/docs/criterios_de_aceptacion/` (CA-01 a CA-12)
- `/docs/herramientas_tecnologicas/` (Arquitectura Políglota y Stack)
- `/docs/RESUMEN_FRONTEND.md` y Mockups de diseño

---

## 2. Estructura de Documentación de Calidad

| Documento | Descripción |
|---|---|
| [MATRIZ_TRAZABILIDAD.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/MATRIZ_TRAZABILIDAD.md) | Trazabilidad completa: Requerimiento $\rightarrow$ Regla $\rightarrow$ Frontend $\rightarrow$ Backend $\rightarrow$ BD $\rightarrow$ Prueba $\rightarrow$ Resultado |
| [MATRIZ_PRUEBAS.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/MATRIZ_PRUEBAS.md) | Inventario formal de casos de prueba automatizados y exploratorios |
| [REGLAS_NEGOCIO_VALIDACION.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/REGLAS_NEGOCIO_VALIDACION.md) | Validación técnica detallada de las 8 categorías de reglas de negocio |
| [DEFECTOS_ENCONTRADOS.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/DEFECTOS_ENCONTRADOS.md) | Registro de bugs detectados, severidad, impacto y solución aplicada |
| [REPORTE_RESULTADOS.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/REPORTE_RESULTADOS.md) | Métricas y estadísticas de ejecución de pruebas (PASS/FAIL/BLOCKED) |
| [RIESGOS.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/RIESGOS.md) | Evaluación de riesgos arquitectónicos, de datos y de despliegue |
| [REGRESION.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/REGRESION.md) | Evidencia de pruebas de regresión tras la aplicación de correcciones |
| [CHECKLIST_ACEPTACION.md](file:///c:/Users/Victus/Documents/SEGUNDO%20PROYECTO%20DE%20TESIS%20-%20PEREZ%20-%20FERNANDEZ/SIGFLO/docs/testing/CHECKLIST_ACEPTACION.md) | Verificación formal de criterios y dictamen final de cumplimiento |

---

## 3. Instrucciones de Ejecución de Pruebas

### Pruebas de Backend (Python / Pytest)
```powershell
cd "c:\Users\Victus\Documents\SEGUNDO PROYECTO DE TESIS - PEREZ - FERNANDEZ\SIGFLO\app_web\backend"
.\venv\Scripts\python.exe -m pytest -v tests/
```

### Pruebas de Frontend (TypeScript / Node Test Runner)
```powershell
cd "c:\Users\Victus\Documents\SEGUNDO PROYECTO DE TESIS - PEREZ - FERNANDEZ\SIGFLO\app_web\frontend"
npm test
```

### Compilación y Verificación de Tipos Frontend
```powershell
cd "c:\Users\Victus\Documents\SEGUNDO PROYECTO DE TESIS - PEREZ - FERNANDEZ\SIGFLO\app_web\frontend"
npm run build
```
