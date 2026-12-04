# Coherencia entre la tesis (v24) y el repositorio

Este documento registra cómo se corresponde el repositorio con la versión 24 de la tesis y qué componentes requieren ajuste en el código.

## Elementos alineados

| Aspecto | Tesis | Repositorio |
|---|---|---|
| Título y alcance | Gestión de flotas y mantenimiento predictivo con datos operativos por viaje, sin dispositivos propios | `README.md` y `docs/README.md` |
| Unidad de estudio | Expreso Internacional Turismo Central S.A. | `README.md` |
| Variables y dimensiones | SIGFLO (AID, MLP, ASE) y ECS (DPC, IED, SSS) | `README.md`; columnas del dataset `app/ml/por_viaje/dataset_viajes_200.csv` |
| Metodología de desarrollo | Ciclo AI-DLC: Concepción, Construcción y Operación; unidades U1 a U8; bolts | `docs/metodologia_desarrollo_ia/`; correspondencia con IT-01 a IT-06 |
| Matriz de doble entrada y mapa conceptual | Tabla 20 y Figura 19 (apartado 3.2.2) | `docs/metodologia_desarrollo_ia/Matriz_Doble_Entrada_Desarrollo_IA.md` y `mapa_conceptual_desarrollo_ia.png` |
| Modelo predictivo | Regresión logística, umbral 0.16, sensibilidad 1.000, precisión 0.481, AUC 0.685, VN 38 · FP 84 · FN 0 · VP 78 | `app/ml/por_viaje/entrenar_por_viaje.py` reproduce exactamente estos valores |
| Requerimientos | 140 RF y 60 RNF | `docs/requerimientos_funcionales` y `docs/requerimientos_no_funcionales` |
| Stack | FastAPI, PostgreSQL/PostGIS, React, Flutter, Scikit-Learn, SHAP | Código de `APP_WEB` y `APP_MOVIL` |

## Componentes heredados del diseño con IoT

La primera versión del sistema contemplaba hardware IoT propio (MQTT, telemetría CAN Bus, sensores de temperatura, presión y vibración). La tesis los conserva como **módulo opcional para una etapa futura de instrumentación**. En el repositorio permanecen:

| Componente | Ubicación | Situación |
|---|---|---|
| Ingesta de telemetría de sensores | `APP_WEB/BACKEND/app/api/endpoints/telemetria.py` (`/telemetria/ingesta`) | Módulo opcional; la consulta de posiciones y el WebSocket sí se usan con el GPS del proveedor |
| Entidad y endpoints de dispositivos IoT | `app/models/flota.py` (`DispositivoIoT`), `/flota/iot` | Módulo opcional |
| Simulador de sensores y dataset de lecturas | `scripts/simulador_sensores_iot.py`, `scripts/dataset_telemetria.csv` | Usado solo por el modelo en línea heredado |
| Modelo en línea por lecturas | `app/ml/features.py`, `train.py`, `predictor.py`, `artefactos/metricas.json` (umbral 0.03, 60 107 lecturas) | **No corresponde a los resultados de la tesis**; los resultados oficiales son los de `app/ml/por_viaje` |
| Página de dispositivos | `APP_WEB/FRONTEND/src/pages/DispositivosIoT.tsx` | Módulo opcional |
| Documentos de requerimientos y criterios IoT | 26 RF, `CA-03`, `CA-05`, `IT-02`, `IT-03`, `reglas_negocio/Categoria_3` | Marcados con una nota de alcance |

## Pendientes recomendados en el código

1. Conectar el `predictor` en línea al modelo por viaje (`app/ml/por_viaje`) para que las alertas del sistema usen el mismo modelo de la tesis.
2. Agregar la importación de la exportación del proveedor GPS, manifiestos y vales como fuente principal del registro por viaje.
3. Registrar en la aplicación web la valoración de la recomendación (ítem B1, indicador ASE3) y en la aplicación móvil la valoración del viaje (ítem B2, indicador SSS3).
4. Retirar `APP_WEB/BACKEND/.env` y las carpetas `__pycache__` del control de versiones (ya cubiertos por `.gitignore`) y **cambiar la `SECRET_KEY`**, porque el valor anterior quedó publicado en el historial.
