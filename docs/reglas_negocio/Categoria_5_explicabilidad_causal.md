### RN-XAI-001: Vinculación Obligatoria de Descomposición SHAP en Alertas Críticas
- **Categoría:** Transparencia Algorítmica / Requisito Funcional
- **Descripción:** Ninguna alerta predictiva de nivel Advertencia o Crítico podrá notificarse en el Centro de Control ni originar una Orden de Trabajo técnica sin adjuntar la descomposición de explicabilidad causal local calculada mediante SHAP (o aproximación LIME), detallando el Top-3 de variables físicas predominantes que causaron la predicción.
- **Sustento en Tesis:** Dimensión X3 (Arquitectura de software con explicabilidad, Tabla 4), Requerimiento RF-08 (Tabla 14) y antecedentes Tormos et al. (2025) y Mahale et al. (2025).
- **Implementación Técnica:**
  - Servicio Analítico: La persistencia en `PREDICCION_FALLA` exige que la columna `atribucion_shap_json` no sea nula ante severidades distintas a 'NORMAL'.
  - Consola Web: Renderizado de barras explicativas relativas normalizadas al 100 % en el modal de alerta.

### RN-XAI-002: Traducción Semántica Mandatoria a Unidades Físicas Reales
- **Categoría:** Usabilidad Técnica / Presentación de Datos
- **Descripción:** Las explicaciones entregadas al personal de taller y operaciones deben expresarse siempre en unidades de ingeniería automotriz del Sistema Internacional (°C, m/s², PSI, RPM, km/h), traduciendo los nombres internos de variables de código a componentes mecánicos reconocibles. Queda prohibido mostrar nombres de variables de programación (ej. `vib_z_rms`) o coeficientes abstractos de Shapley en las pantallas finales de taller.
- **Sustento en Tesis:** Dimensión X3, Indicador X3.1 (Anexo 02) y antecedentes internacionales sobre adopción de IA en flotas.
- **Implementación Técnica:**
  - Capa de Presentación: Mapeo mediante diccionario semántico estandarizado que transforma `feature_name` y `shap_value` en descripciones amigables en castellano antes de construir la respuesta de la API.