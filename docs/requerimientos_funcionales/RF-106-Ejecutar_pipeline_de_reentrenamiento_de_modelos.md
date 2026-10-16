### RF106: Ejecutar pipeline de reentrenamiento de modelos con validación cruzada temporal
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Pipeline de MLOps (Backend / Tarea Asíncrona Programada)[cite: 1, 3]
- **Actores Secundarios:** Servidor de Cómputo Analítico, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un flujo de trabajo automatizado y programable que extraiga periódicamente los registros telemétricos históricos consolidados con las etiquetas reales de intervención mecánica cerradas en taller (Ground Truth), aplique partición cronológica estricta (*TimeSeriesSplit* con $K=5$ pliegues temporales) impidiendo fuga de datos, reentrene los algoritmos candidatos (Random Forest, XGBoost y BiLSTM) y ajuste sus hiperparámetros mediante optimización en cuadrícula o búsqueda bayesiana[cite: 1, 3].
- **Precondiciones:**
  1. Se dispone de un volumen acumulado de al menos 10 nuevas órdenes de trabajo de falla mecánica real confirmadas en taller desde el último reentrenamiento[cite: 1].
  2. El servidor de cómputo analítico cuenta con recursos libres de CPU y memoria RAM.
- **Datos de Entrada:**
  - Dataset consolidado de series temporales etiquetadas (`historico_telemetria_fallas`)[cite: 1].
  - Grilla de hiperparámetros a optimizar:
    - XGBoost: `max_depth: [4, 6, 8]`, `learning_rate: [0.01, 0.05, 0.1]`, `n_estimators: [100, 200, 300]`, `scale_pos_weight: [5, 10, 20]`[cite: 1].
  - Semilla de reproducibilidad matemática (`random_state = 42`).
- **Datos de Salida:**
  - Modelos candidatos entrenados y serializados en disco en formato provisional (`candidato_xgboost.joblib`, `candidato_bilstm.onnx`)[cite: 1].
  - Matriz de validación cruzada con métricas obtenidas en cada pliegue temporal[cite: 1].
- **Flujo Principal:**
  1. El pipeline de reentrenamiento se dispara por tarea cron programada (ej. primer domingo de cada mes a las 02:00 horas) o por invocación manual del Administrador[cite: 1].
  2. Extrae de TimescaleDB y `ORDEN_TRABAJO` las series de telemetría continuas asociadas a vehículos que sufrieron averías confirmadas y vehículos sanos[cite: 1, 3].
  3. Ejecuta la extracción de características (RF096) y normalización (RF097)[cite: 1, 3].
  4. Ordena el dataset consolidado de forma cronológicamente ascendente según la fecha real de captura[cite: 1].
  5. Divide los datos respetando la línea de tiempo: el primer 80 % para entrenamiento y el último 20 % para prueba final (*Hold-Out Test Set*)[cite: 1].
  6. Sobre el 80 % de entrenamiento, aplica validación cruzada temporal (*TimeSeriesSplit* de 5 divisiones), donde en cada pliegue $k$ el modelo solo se entrena con el pasado y se valida con el futuro inmediato, sin barajar (*shuffle = False*)[cite: 1].
  7. En cada pliegue de entrenamiento aplica balanceo SMOTE (RF105) y ajusta los hiperparámetros mediante búsqueda en cuadrícula (*GridSearchCV*)[cite: 1, 3].
  8. Ajusta los pesos de los algoritmos supervisados candidatos: Random Forest, XGBoost y redes BiLSTM[cite: 1].
  9. Al culminar la optimización, entrena el modelo final con los mejores hiperparámetros sobre la totalidad del conjunto de entrenamiento[cite: 1].
  10. Remite los modelos candidatos finales al evaluador formal de métricas y función de costo (RF107)[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Disparo por deriva del modelo (Concept Drift):* Si el sistema detecta que la tasa de falsos positivos en producción superó el 15 % en el último mes, el pipeline se dispara de forma anticipada y automática sin esperar la fecha cron programada.
- **Excepciones:**
  - *2a. Base de datos con etiquetas incompletas:* Si existen OTs sin calificación formal de verdadero/falso positivo (RF122), el pipeline excluye esos periodos temporales del dataset para no introducir ruido al optimizador[cite: 1, 3].
- **Postcondiciones:**
  - Generación de modelos de Machine Learning actualizados y adaptados al envejecimiento dinámico de la flota de ómnibus[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-09: Queda estrictamente prohibido utilizar validación cruzada aleatoria tradicional (*K-Fold estándar*) sobre series temporales telemétricas; la partición debe respetar de forma obligatoria el orden cronológico para impedir la fuga de información temporal (*Data Leakage*)[cite: 1].