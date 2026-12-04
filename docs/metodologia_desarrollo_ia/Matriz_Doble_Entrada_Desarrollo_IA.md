# Matriz de doble entrada: desarrollo de software con IA (AI-DLC)

Esta matriz cruza las **nueve etapas del desarrollo de SIGFLO**, agrupadas en las tres fases del ciclo de vida de desarrollo impulsado por inteligencia artificial (AI-DLC), con **las herramientas de IA empleadas** y con **la validación humana** que cierra cada etapa. Corresponde a la Tabla 20 de la tesis (apartado 3.2.2).

| Fase | Etapa | ChatGPT | Gemini | Google Antigravity (Gemini 3.8 High) | Claude | Validación humana |
|---|---|---|---|---|---|---|
| **Concepción** | 1. Comprensión del negocio | Prompts para el análisis de los procesos AS-IS y TO-BE | Ideas y estructura de los procesos del negocio | — | Redacción del diagnóstico del negocio | Entrevistas con la empresa y aprobación de los modelos BPMN |
| | 2. Planificación del proyecto | Prompts para descomponer la intención de negocio | Propuesta de unidades de trabajo y de cronograma | — | Redacción del plan, los roles y la matriz RACI | Priorización y aprobación de las unidades U1 a U8 |
| | 3. Análisis de requisitos | Prompts para historias y criterios Dado–Cuando–Entonces | Borradores de historias de usuario y requisitos | — | Catálogo de 140 RF y 60 RNF | Elaboración colectiva: se validan, corrigen o descartan los requisitos |
| **Construcción** | 4. Diseño y modelado | Prompts para el modelo de dominio y el diseño lógico | — | Esquema de base de datos y diagramas UML | Documentación del diseño | Revisión del modelo de datos y de los prototipos con el usuario |
| | 5. Desarrollo y codificación | Prompts de cada bolt | — | Código del backend, tablero web y aplicación móvil, con pruebas unitarias | Documentación técnica de la API | Revisión del código y aprobación de cada bolt |
| | 6. Modelo predictivo | Prompts para el preprocesamiento y la evaluación | — | Pipeline en Scikit-Learn y ajuste del umbral de decisión | Informe de métricas del modelo | Verificación de las métricas y del umbral por costo asimétrico |
| | 7. Pruebas del sistema | Casos de prueba a partir de los criterios de aceptación | — | Pruebas automatizadas y corrección de defectos | Informe de pruebas | Pruebas de aceptación con el usuario |
| **Operación** | 8. Implementación y despliegue | — | — | Scripts de despliegue y configuración de entornos | Manuales de usuario y de instalación | Verificación en el entorno de pruebas antes de producción |
| | 9. Monitoreo y mejora continua | — | — | Consultas de monitoreo y ajustes correctivos | Bitácora de uso de la IA y acuerdos de mejora | Revisión de métricas y decisión sobre los cambios |

**Nota.** El guion (—) indica que la herramienta no interviene en la etapa. Ningún artefacto generado con IA se integra al producto sin la validación humana indicada en la última columna.

## Lectura por herramienta

| Herramienta | Fases en las que interviene | Uso principal | Control humano |
|---|---|---|---|
| ChatGPT (OpenAI) | Concepción y Construcción | Generación y refinamiento de los prompts empleados con las demás herramientas | Revisión de cada prompt antes de su uso |
| Gemini (Google) | Concepción | Generación de ideas, propuestas de estructura e imágenes de apoyo | Selección y ajuste por los investigadores |
| Google Antigravity con Gemini 3.8 (modalidad High) | Construcción y Operación | Generación y refactorización de código, pruebas y scripts de despliegue mediante agentes | Revisión del código, pruebas automatizadas y aprobación de cada bolt |
| Claude (Anthropic) | Concepción, Construcción y Operación | Apoyo en la redacción y organización de la documentación técnica y académica | Revisión y aprobación del texto por los autores |
