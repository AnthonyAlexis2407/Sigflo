# SIGFLO – Sistema Integrado de Gestión de Flotas y Mantenimiento Predictivo

Repositorio del artefacto tecnológico de la tesis **"Sistema Integrado de Gestión de Flotas y Mantenimiento Predictivo mediante Machine Learning para Empresas de Transporte Interprovincial"** (Universidad Continental, Escuela Académico Profesional de Ingeniería de Sistemas e Informática, Huancayo, 2026).

| | |
|---|---|
| **Tesistas** | Perez Ordoñez, Anthony Alexis · Fernández Condor, Jhon Smith |
| **Asesor** | Dr. Maglioni Arana Caparachin |
| **Unidad de estudio** | Expreso Internacional Turismo Central S.A. – sede operativa Terminal Terrestre de Huancayo |
| **Periodo** | Marzo a noviembre de 2026 |

## Propósito

SIGFLO integra los **datos operativos que la empresa ya genera** —exportación del proveedor GPS, programación de viajes, manifiestos, vales de combustible, inspecciones del conductor y órdenes de trabajo— para anticipar fallas mecánicas mediante Machine Learning, **sin instalar dispositivos propios en las unidades**. Funciona con cualquier marca o modelo de bus.

| Variable | Dimensiones |
|---|---|
| **SIGFLO** (independiente) | AID: Adquisición e integración de datos operativos · MLP: Machine Learning y modelado predictivo · ASE: Arquitectura de software, integración y explicabilidad |
| **ECS** (dependiente): eficiencia operativa, confiabilidad y sostenibilidad de la flota | DPC: Desempeño predictivo y confiabilidad · IED: Impacto económico y reducción del tiempo de inactividad · SSS: Seguridad, satisfacción del usuario y sostenibilidad |

## Componentes

| Carpeta | Componente | Tecnología |
|---|---|---|
| [`APP_WEB/BACKEND`](APP_WEB/BACKEND/README.md) | API REST, reglas de negocio y modelo predictivo | Python, FastAPI, SQLAlchemy 2, PostgreSQL + PostGIS, Scikit-Learn, SHAP |
| [`APP_WEB/FRONTEND`](APP_WEB/FRONTEND/README.md) | Centro de control web (flota, rutas, paradas, alertas, OT, KPIs) | React 19, TypeScript, Vite, Tailwind CSS, Leaflet, Recharts |
| [`APP_MOVIL`](APP_MOVIL/README.md) | Aplicación del conductor (asignaciones, cabina, justificación de paradas, inspección) | Flutter (Dart), SQLite local |
| [`docs`](docs/README.md) | Requerimientos, criterios de aceptación, reglas de negocio, metodología y estado del arte | Markdown |

## Modelo predictivo (resultados de la tesis)

El modelo de la tesis se reproduce con [`APP_WEB/BACKEND/app/ml/por_viaje`](APP_WEB/BACKEND/app/ml/por_viaje/entrenar_por_viaje.py):

- **Datos:** 200 viajes (78 con falla en los cinco viajes siguientes), 10 variables operativas por viaje.
- **Modelo:** regresión logística con pesos balanceados; validación cruzada agrupada por unidad vehicular.
- **Umbral:** 0.16, elegido por costo asimétrico (una falla no anticipada cuesta más que una inspección).
- **Resultados:** sensibilidad 1.000, precisión 0.481, AUC 0.685, exactitud 0.580; matriz de confusión VN 38 · FP 84 · FN 0 · VP 78.

```bash
cd APP_WEB/BACKEND
python -m app.ml.por_viaje.entrenar_por_viaje
```

## Metodología de desarrollo con IA

El sistema se construyó con el **ciclo de vida de desarrollo impulsado por IA (AI-DLC)**: fases de Concepción, Construcción y Operación; ocho unidades de trabajo (U1 a U8) ejecutadas en bolts de uno a tres días; la IA propone y genera, y el equipo valida cada paso.

- Descripción del método: [docs/metodologia_desarrollo_ia](docs/metodologia_desarrollo_ia/README.md)
- **Matriz de doble entrada** (etapas × herramientas de IA × validación humana): [Matriz_Doble_Entrada_Desarrollo_IA.md](docs/metodologia_desarrollo_ia/Matriz_Doble_Entrada_Desarrollo_IA.md)
- Herramientas: ChatGPT (prompts), Gemini (ideas y estructura), Google Antigravity con Gemini 3.8 High (código y pruebas) y Claude (documentación), siempre con revisión humana.

## Puesta en marcha rápida

```bash
# Backend
cd APP_WEB/BACKEND
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # completar credenciales locales
uvicorn app.main:app --reload          # crea las tablas al iniciar · http://127.0.0.1:8000/docs
python -m app.db.seed_db               # opcional: datos de demostración

# Frontend
cd APP_WEB/FRONTEND
npm install && npm run dev             # http://localhost:5173

# Aplicación móvil
cd APP_MOVIL
flutter pub get && flutter run
```

## Coherencia con la tesis

La relación entre el documento de tesis (v24) y este repositorio, incluidos los componentes heredados de la primera versión con telemetría IoT, se detalla en [docs/CONSISTENCIA_TESIS_REPOSITORIO.md](docs/CONSISTENCIA_TESIS_REPOSITORIO.md).
