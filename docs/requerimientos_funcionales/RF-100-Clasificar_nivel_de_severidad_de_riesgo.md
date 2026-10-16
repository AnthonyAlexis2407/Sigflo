### RF100: Clasificar nivel de severidad de riesgo (Normal, Advertencia, Crítico)
- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Motor de Inferencia y Reglas de Decisión (Backend)[cite: 1, 3]
- **Actores Secundarios:** Servicio de Notificaciones, Base de Datos Transaccional[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá procesar la probabilidad de falla $P(\text{Falla})$ y la estimación de Vida Útil Remanente ($RUL$) computadas para una unidad vehicular y categorizar el estado de salud operativa del activo en uno de los tres niveles estandarizados de severidad: 'NORMAL', 'ADVERTENCIA' y 'CRITICO', utilizando una función de decisión asimétrica orientada a minimizar falsos negativos conforme a la formulación metodológica de la tesis[cite: 1, 3].
- **Precondiciones:**
  1. Se ha calculado la probabilidad de falla $P(\text{Falla})$ (RF098) o el valor de $RUL$ (RF099)[cite: 1, 3].
- **Datos de Entrada:**
  - `probabilidad_falla`: Decimal entre 0.00 y 1.00[cite: 1, 3].
  - `rul_estimado_horas`: Decimal indicando horas remanentes (o null si el estado es nominal)[cite: 1, 3].
  - `dtc_activos`: Lista de códigos de error de diagnóstico vehicular extraídos por OBD-II[cite: 1, 3].
- **Datos de Salida:**
  - `nivel_severidad`: Enumerador ('NORMAL', 'ADVERTENCIA', 'CRITICO')[cite: 1, 3].
  - Acciones de sistema desencadenadas: emisión de solicitudes de auxilio (RF110), cálculo de explicabilidad (RF101) o actualización del semáforo cartográfico (RF061)[cite: 1, 3].
- **Flujo Principal:**
  1. El motor de decisión toma los resultados numéricos de inferencia de la unidad[cite: 1, 3].
  2. Evalúa las compuertas lógicas de umbrales asimétricos:
     a) **Nivel 'CRITICO':**
        - Si $P(\text{Falla}) \ge 0.70$
        - O si $RUL \le 12.0\text{ horas}$
        - O si existen códigos DTC críticos de motor (ej. presión de aceite nula)[cite: 1, 3].
        $\rightarrow$ Asigna `nivel_severidad = 'CRITICO'`[cite: 1, 3].
        $\rightarrow$ Dispara inmediatamente la creación de una Solicitud de Auxilio Mecánico Urgente (RF110)[cite: 1, 3].
        $\rightarrow$ Invoca el cálculo de explicación causal con SHAP (RF101)[cite: 1, 3].
        $\rightarrow$ Conmuta el vehículo a color Rojo en el Centro de Control (RF061)[cite: 1, 3].
     b) **Nivel 'ADVERTENCIA':**
        - Si $0.40 \le P(\text{Falla}) < 0.70$
        - O si $12.0 < RUL \le 48.0\text{ horas}$[cite: 1, 3].
        $\rightarrow$ Asigna `nivel_severidad = 'ADVERTENCIA'`[cite: 1, 3].
        $\rightarrow$ Conmuta el vehículo a color Ámbar en el mapa[cite: 1, 3].
        $\rightarrow$ Genera una recomendación de revisión técnica preventiva para el arribo de la unidad al terminal de destino[cite: 1, 3].
        $\rightarrow$ Invoca el cálculo de explicación causal con SHAP (RF101)[cite: 1, 3].
     c) **Nivel 'NORMAL':**
        - Si $P(\text{Falla}) < 0.40$ y no existen códigos DTC activos[cite: 1, 3].
        $\rightarrow$ Asigna `nivel_severidad = 'NORMAL'`[cite: 1, 3].
        $\rightarrow$ Mantiene el vehículo en color Verde sin generar alarmas ni OTs[cite: 1, 3].
  3. Persiste el dictamen y los umbrales aplicados en la tabla `PREDICCION_FALLA` (RF104)[cite: 1, 3].
  4. Publica el cambio de estado en Redis para su actualización reactiva en todos los tableros web y móviles conectados[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Reclasificación manual por Jefe de Taller:* Si el Jefe de Mantenimiento verifica en fosa que el síntoma fue subsanado o desestimado, puede forzar la normalización del estado documentando la justificación en la Orden de Trabajo (RF122)[cite: 1, 3].
- **Excepciones:**
  - *1a. Pérdida de modelo predictivo:* Si el servicio analítico está fuera de línea, el sistema conmuta temporalmente a un clasificador basado en reglas estáticas de umbral directo de ingeniería física para garantizar la cobertura operativa de seguridad.
- **Postcondiciones:**
  - Clasificación inequívoca del riesgo que automatiza el flujo de auxilio mecánico antes de la falla física en carretera[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-06 (Cost-Score asimétrico): El umbral de probabilidad para el nivel de Advertencia se fija en 0.40 para penalizar severamente los falsos negativos, en estricto cumplimiento con la función de costo asimétrico documentada en la tesis[cite: 1, 3].