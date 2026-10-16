__Plantilla del Estado del Arte__

__Author \(s\): Salami Abdul Mohammed__

__Títle of paper: Predictive Maintenance Analytics and Fleet Downtime Reduction in U\.S\. Car Rental Operations__

__Journal: International Journal of Latest Technology in Engineering, Management & Applied Science \(IJLTEMAS\)__

__Volume \(issue\): Volumen XV, Número V__

__pag – pag \(year\): 1179 – 1193 \(2026\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

1\. Desarrollos Metodológicos en Machine Learning y Datos Telemáticos

El autor describe la evolución del mantenimiento predictivo \(PdM\) destacando que el aprendizaje automático es el avance más trascendental en la gestión moderna de flotas:

- __Hector y Panjanathan \(2024\):__ En su amplia revisión sistemática en *PeerJ Computer Science* \(cobertura de 1996 a 2023\), estructuraron las cinco fases fundamentales del desarrollo de modelos predictivos: depuración de datos, normalización, extracción óptima de variables, selección del modelo de decisión y validación final\. Concluyeron que el éxito del mantenimiento predictivo depende directamente tanto de la calidad de los datos de sensores como del entrenamiento del personal de taller\.
- __Arena et al\. \(2022\):__ Llevaron a cabo una revisión sistemática enfocada en el sector automotriz, determinando que los modelos dominantes para predecir fallas son el aprendizaje supervisado, el aprendizaje profundo \(*deep learning*\) y los enfoques de ensamble híbrido\.
- __Chaudhuri y Ghosh \(2024\):__ En su investigación para el *Logic Journal of the IGPL*, analizaron el uso de algoritmos de aprendizaje profundo aplicados a conjuntos de datos de IoT industrial\. Demostraron que los modelos de ensamble que integran múltiples arquitecturas de *deep learning* superan con creces el desempeño predictivo de los algoritmos clásicos aislados\.
- __Killeen et al\. \(2019\):__ Aportaron evidencia cuantitativa sobre los retornos financieros y operativos al capturar e integrar transmisiones telemáticas de sensores en tiempo real para optimizar la gestión de flotas comerciales\.

2\. Desafíos en la Calidad de Datos e Infraestructura de Sensores

La literatura científica resalta que la viabilidad del mantenimiento predictivo está condicionada por la estabilidad y pureza de los flujos de telemetría:

- __Carvalho et al\. \(2019\):__ Su revisión sistemática expone que la calidad y consistencia de los datos telemáticos obtenidos de los sensores vehiculares constituyen la barrera metodológica y el desafío de implementación citado con mayor frecuencia en los estudios de mantenimiento predictivo en el ámbito científico\.
- __Theissler et al\. \(2021\):__ Diagnosticaron de forma específica las limitaciones de conectividad y la variabilidad física de los sensores móviles instalados en vehículos en carretera dentro del sector automotriz\.

3\. La Brecha de Capacitación y el Rol del Capital Humano

El estado del arte recopilado por el autor pone un énfasis crítico en la relación entre tecnología y capacidad de operación:

- __Jardine et al\. \(2006\), Nikopoulou et al\. \(2023\) e Hector y Panjanathan \(2024\):__ Coinciden en documentar una persistente brecha entre la sofisticación técnica del hardware predictivo y la capacidad de interpretación analítica de los supervisores humanos en la línea de operación\. Cuando el personal de taller no sabe evaluar la certidumbre de una alerta predictiva o distinguir prioridades de aviso, la inversión en el sistema no genera valor operativo\.
- __Teoría del Capital Humano \(Becker, 1964; Schultz, 1961\):__ Proporciona la base económica a esta brecha, postulando que la adopción de tecnologías físicas de alta complejidad requiere inversiones paralelas obligatorias en el capital humano \(capacitación en analítica\) para alcanzar el retorno de inversión esperado\.

4\. Modelos de Adopción e Innovación Tecnológica

- __El Marco TOE \(Tornatzky y Fleischer, 1990\):__ Es la referencia teórica utilizada para analizar de manera estructurada cómo asimilan las organizaciones las innovaciones tecnológicas mediante tres dimensiones determinantes: Tecnológica, Organizacional y Ambiental\.
- __Nikopoulou et al\. \(2023\):__ Adaptaron exitosamente el marco TOE en sectores de servicios \(específicamente la hospitalidad\) para estudiar los factores determinantes de la adopción digital, sirviendo como base teórica de transición para el modelado de flotas del autor\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

1\. Motivación del Autor y Justificación del Estudio

La motivación principal del autor radica en el enorme peso financiero y operativo que tiene el mantenimiento de flotas en la industria de alquiler de autos en EE\. UU\., donde el combustible representa el __20%__ y el mantenimiento ordinario el __15% del costo total de propiedad \(TCO\)__\. Sin embargo, el autor identifica un vacío crítico: a pesar de la disponibilidad de hardware e IA avanzados, las empresas no logran reducir sustancialmente sus tiempos de inactividad de flota debido a un __vacío severo de capacitación analítica en el personal del taller__ para evaluar la certidumbre de las alertas y decidir si intervenir o ignorarlas\.

Invocando la __Teoría del Capital Humano__, el autor justifica la necesidad de su estudio postulando que las inversiones en tecnologías predictivas automotrices solo generan retornos de inversión \(ROI\) reales si van acompañadas de inversiones paralelas y obligatorias en el capital humano \(capacitación en analítica de datos del personal operativo\)\. Además, justifica el estudio en la dimensión única de __seguridad y cumplimiento legal de la industria del alquiler__, donde una falla mecánica de un vehículo operado por un tercero ajeno a la empresa genera responsabilidad legal inmediata bajo las regulaciones vehiculares de la __NHTSA__, a diferencia de otros sectores de servicios donde un retraso o falla de mantenimiento no acarrea riesgos vitales ni penales inmediatos\.

2\. Críticas Específicas del Autor a Trabajos y Enfoques Anteriores

Mohammed justifica la originalidad de su framework delimitando varios vacíos metodológicos en las investigaciones precedentes:

- __Omisión de la Heterogeneidad del Conductor:__ Critica que los modelos tradicionales de mantenimiento predictivo aplicados a camiones comerciales o transporte público asumen patrones de conducción consistentes y predecibles\. En la industria del alquiler, en cambio, coexiste una complejidad estructural superior debido a que __los vehículos son conducidos por miles de clientes diferentes con hábitos de manejo, niveles de cuidado y experiencia de conducción sumamente heterogéneos__, un factor que los modelos previos no consideran\.
- __Tratamiento Estático de Barreras Organizacionales en el Marco TOE:__ Lanza una crítica a las aplicaciones previas del marco de Tecnología\-Organización\-Entorno \(como las de Nikopoulou et al\., 2023 en la hospitalidad\), acusándolas de tratar los límites organizacionales como variables estáticas\. Mohammed argumenta que estas barreras son dinámicas y se reproducen de manera constante por las condiciones del mercado laboral \(alta rotación de personal técnico\), lo que explica por qué los operadores tienden a desinvertir sistemáticamente en entrenamiento analítico, un mecanismo comprensible solo al hibridar el marco TOE con la Teoría del Capital Humano\.
- __Reduccionismo Técnico del Problema de la Interpretabilidad \(XAI\):__ Critica severamente que la literatura clásica de Machine Learning y gestión de operaciones trate la __Inteligencia Artificial Explicable \(XAI\) meramente como un desafío técnico de optimización algorítmica__\. Sostiene que la explicabilidad es, en realidad, una __capacidad estratégica organizacional__ indispensable; sin interfaces XAI \(como las contribuciones SHAP locales\), los supervisores se enfrentan a "cajas negras" algorítmicas que les obligan a aceptar ciegamente o rechazar sin fundamento las alertas de avería, destruyendo el valor de la inversión\.
- __Omisión de la Ciberseguridad y Privacidad de Datos en Modelos de Adopción:__ Finalmente, el autor censura que los marcos tradicionales de mantenimiento predictivo automotriz ignoren los riesgos de seguridad derivados de la proliferación de sensores conectados y puertos OBD\-II abiertos\. Señala que la interceptación, alteración o envenenamiento de flujos telemáticos puede desactivar alertas de seguridad críticas y crear vulnerabilidades severas que generen responsabilidad legal bajo normativas estrictas de privacidad de datos personales como la __CCPA__ y el __GDPR__\.

# Descripción del aporte del autor		\(2 páginas\)

1\. El Problema Central de Investigación

El autor describe un desfase crítico en la industria de alquiler de autos en EE\. UU\.: __la brecha entre la sofisticación técnica de los modelos de Machine Learning para el mantenimiento predictivo y la capacidad analítica real del personal del taller para interpretar y actuar sobre las alertas generadas__\.

A diferencia de otros sectores, el alquiler de vehículos se enfrenta a tres desafíos operativos particulares:

- __Heterogeneidad extrema del conductor:__ Los vehículos son conducidos por miles de clientes con hábitos de manejo, niveles de cuidado y experiencia sumamente heterogéneos, añadiendo una alta variabilidad a los datos de telemetría\.
- __Fragmentación de datos:__ Las plataformas de telemetría, gestión de flotas, talleres y reservas operan de forma aislada, degradando la calidad de los modelos de ML al ser alimentados con flujos incompletos\.
- __La brecha del Capital Humano:__ Los supervisores de estación típicamente provienen de la mecánica clásica y carecen de entrenamiento en analítica\. Al recibir alertas predictivas como "cajas negras" opacas, se ven obligados a aceptar ciegamente o a rechazar sin fundamento los avisos de averías, anulando el valor de la inversión\.

2\. Impacto de la Problemática y los Procesos Suboptimales

- __Impacto en la Empresa \(Nivel Micro\):__ El combustible representa el __20%__ y el mantenimiento ordinario un __15% del Costo Total de Propiedad \(TCO\)__, sumando un __35% de gastos operativos__\. Las fallas no planificadas obligan a retirar vehículos en picos de demanda y disparan los costos de reparación por emergencia en carretera\. Asimismo, las empresas pierden la oportunidad de ahorrar hasta __$137 mensuales por vehículo__ a través de telemetría por no capacitar a su personal, y carecen de preparación técnica para gestionar la degradación térmica y química en baterías de vehículos eléctricos \(EV\)\.
- __Impacto en la Sociedad y el Entorno Regulatorio \(Nivel Macro\):__ Las fallas mecánicas en componentes críticos \(como frenos y neumáticos\) en autopistas representan un riesgo directo para la vida de los ciudadanos\. Bajo las normativas de la __NHTSA__, omitir una alerta predictiva de frenos sin una justificación documentada constituye evidencia legal de negligencia corporativa en caso de accidente\. Asimismo, la recopilación continua de datos de geolocalización activa responsabilidades de gobernanza de privacidad y ciberseguridad bajo las leyes __CCPA__ y __GDPR__\.

3\. Descripción del Aporte Metodológico y Tecnológico

Salami Abdul Mohammed \(2026\) integra por primera vez la __Teoría del Capital Humano__ con el __Marco de Tecnología\-Organización\-Entorno \(TOE\)__ para proponer las siguientes contribuciones:

- __Framework Integrado de Mantenimiento Predictivo:__ Primer marco diseñado para la estructura de costos y alta volatilidad operativa de las flotas de alquiler de vehículos\.
- __Matriz de Riesgo Calibrada por Sistema Vehicular:__ Clasifica los subsistemas de mayor desgaste \(Motor, Transmisión, Frenos, Batería/EV, Neumáticos\) detallando sensores fuente, impacto y riesgo legal\.
- __La IA Explicable \(XAI\) como Puente Técnico:__ Demuestra cómo la incorporación de interfaces visuales basadas en __SHAP__ y __LIME__ traduce alertas numéricas complejas en razones físicas comprensibles para el supervisor mecánico \(por ejemplo, detallando que una alerta de falla de frenos se debe en un 61% a vibración en el rodamiento y en un 24% a desgaste de pastillas\), disminuyendo la barrera analítica del personal de taller\.
- __Modelo de Implementación en 4 Etapas con Costos y ROI:__ Estructura una hoja de ruta con rangos de costos específicos para guiar de forma segura la inversión de capital:
	- *Etapa 1 \(Fundación\):* Infraestructura de sensores telemáticos \($5,000–$15,000 por propiedad\)\.
	- *Etapa 2 \(Modelado\):* Algoritmos de ML y dashboards con XAI \($15,000–$40,000\)\.
	- *Etapa 3 \(Capacitación\):* Entrenamiento en triaje y analítica de alertas \($8,000–$20,000\)\.
	- *Etapa 4 \(Gobernanza\):* Auditorías de ciberseguridad, actualizaciones de EV y cumplimiento NHTSA \($10,000–$30,000 anuales\)\.
- __Diseño de Validación Empírica Mixta:__ Propone un marco de validación mediante encuestas cuantitativas a __150 propiedades de alquiler en EE\. UU\.__ y estudios cualitativos de casos múltiples para corroborar cómo la capacidad analítica humana actúa como moderador principal de los resultados de inactividad de flota\.

Tareas en Curso para la Fuente 22:

\- \[x\] Extract and synthesize "Estado del Arte" for Source 22 \(Mohammed, 2026\) \-> Saved as \`estado\-del\-arte\-v22\.md\`

\- \[x\] Extract and synthesize "Motivación del Autor y Críticas" for Source 22 \(Mohammed, 2026\) \-> Saved as \`motivacion\-critica\-v22\.md\`

\- \[x\] Extract and synthesize "Descripción del Aporte del Autor" for Source 22 \(Mohammed, 2026\) \-> Saved as \`aporte\-autor\-v22\.md\`

\- \[ \] Extract and synthesize "Proceso para obtener el aporte" for Source 22 \(Mohammed, 2026\)

\- \[ \] Extract and synthesize "Proceso para resolver el problema" for Source 22 \(Mohammed, 2026\)

\- \[ \] Extract and synthesize "Métricas y resultados obtenidos" for Source 22 \(Mohammed, 2026\)

\- \[ \] Extract and synthesize "Observaciones y críticas suyas al artículo" for Sourc

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

1\. Marco Teórico de Causalidad

El autor articula un modelo científico donde el retorno de la inversión tecnológica no ocurre en el vacío, sino que requiere una estructura de soporte organizacional y humano\. Para ello, hibrida dos marcos de referencia:

- __Teoría del Capital Humano \(Becker y Schultz\):__ Sustenta que el hardware y el software de mantenimiento predictivo \(variables independientes\) solo se traducen en reducciones efectivas de inactividad de flota \(variable dependiente\) si existe una inversión paralela y directa en la capacitación analítica de los supervisores técnicos \(mecanismo mediador/moderador\)\.
- __Marco TOE \(Tecnología, Organización, Entorno\):__ Sirve como lente estructural para organizar las restricciones tecnológicas de interoperabilidad, los límites operativos organizacionales \(como la alta rotación laboral del personal técnico\) y las presiones ambientales regulatorias \(NHTSA, ciberseguridad y leyes de privacidad como CCPA y GDPR\)\.

2\. Modelos de Machine Learning e Inteligencia Artificial Explicable \(XAI\)

Para superar las limitaciones predictivas y de confianza, la metodología recopila y evalúa las siguientes técnicas de análisis:

- __Modelos de Clasificación Automotriz:__ Compara algoritmos supervisados clásicos \(Random Forest, Gradient Boosting, SVM\) útiles ante registros estáticos de taller, con redes de aprendizaje profundo \(como LSTM y CNN\) para flujos dinámicos de telemetría de sensores en serie de tiempo\.
- __Técnicas de Post\-Hoc Interpretability \(XAI\):__ Incorpora la explicabilidad como una capacidad estratégica indispensable para la toma de decisiones críticas en taller\. Detalla la aplicación de __SHAP__ para descomponer localmente la contribución marginal de cada variable de sensor sobre una alerta específica \(por ejemplo, adjudicar el 61% de una falla de frenos a vibración y el 24% al desgaste de pastillas\), y el uso de __LIME__ junto a mecanismos de atención visual de redes neuronales para simplificar la toma de decisiones del supervisor mecánico\.

3\. Framework de Implementación y Medición de ROI en 4 Etapas

El autor diseña un mapa de ruta detallado con rangos presupuestales específicos para guiar la secuencia de inversiones de los operadores:

- __Etapa 1 \(Fundación\):__ Despliegue de sensores IoT y adquisición de datos \($5,000–$15,000 por propiedad\) midiendo la línea base inicial de inactividad\.
- __Etapa 2 \(Modelado\):__ Desarrollo de algoritmos predictivos e interfaces XAI \($15,000–$40,000\) midiendo la exactitud de las alertas y falsos positivos\.
- __Etapa 3 \(Capacitación\):__ Entrenamiento analítico en triaje de alertas de los mecánicos \($8,000–$20,000\) midiendo la velocidad de acción ante advertencias críticas\.
- __Etapa 4 \(Gobernanza\):__ Auditoría de ciberseguridad, actualizaciones de EV y cumplimiento regulatorio \($10,000–$30,000 anuales\) calculando los ahorros acumulados versus la línea base\.

4\. Metodología de Validación Empírica Propuesta

Ante la falta de validación primaria previa de este framework teórico en la industria de alquiler de vehículos, el autor aporta un diseño experimental mixto estructurado en dos fases consecutivas:

- __Fase 1 \(Cuantitativa\):__ Propone una encuesta transversal aplicada a un __mínimo de 150 propiedades de alquiler en EE\. UU\.__ \(estratificada por tamaño de flota y tipo de operador\)\. Utiliza una escala Likert de 10 ítems para el nivel de adopción de IA y una evaluación de alfabetización analítica de 8 ítems para la capacidad humana\. El análisis cuantitativo se ejecutará mediante __Regresión Múltiple Jerárquica__ \(en SPSS o R\) introduciendo la capacidad analítica y el tamaño de la flota como variables moderadoras del retorno de inactividad\.
- __Fase 2 \(Cualitativa\):__ Plantea estudios de casos múltiples detallados sobre __4 a 6 operadores de alquiler__ seleccionados bajo combinaciones de alta/baja adopción y alta/baja capacidad analítica de supervisión humana\. Realizará entrevistas estructuradas, auditorías de registros y __análisis temático cruzado de casos__ empleando el marco TOE como esquema de codificación deductiva en NVivo, complementado estadísticamente con ANOVA y chi\-cuadrado\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# 1\. Aclaración Metodológica: Naturaleza de las Pruebas

# Es indispensable aclarar que este artículo científico no ejecuta pruebas empíricas de campo ni recolecta datos primarios propios en esta publicación\. El autor define explícitamente su trabajo como una revisión sistemática y narrativa de la literatura que analiza el estado del arte de la inteligencia artificial, la telemática y la ciberseguridad en el transporte\.

# No obstante, para superar el problema de la inactividad de las flotas y la falta de supervisión analítica humana, el autor aporta un riguroso diseño metodológico de Validación Empírica Mixta \(enfoque de dos fases\) para ser implementado en investigaciones futuras de confirmación de datos\.

# 2\. Diseño de Validación Propuesto por el Autor

# Fase 1: Validación Cuantitativa \(Encuesta Transversal\)

# El autor propone un diseño estadístico robusto para identificar relaciones de causa y efecto:

# Muestra: Un mínimo de 150 propiedades de alquiler de vehículos en EE\. UU\., seleccionadas aleatoriamente a partir de la base de datos de la *American Car Rental Association* \(ACRA\)\. Se estratifica por tamaño de flota \(micro, mediana y corporativa\) y tipo de operador \(cadena frente a independiente regional\)\.

# Variables:

# Variable Independiente \(IV\): Nivel de adopción de analítica predictiva \(evaluado con una escala Likert de 10 ítems sobre sensores, algoritmos de ML e interfaces XAI\)\.

# Variable Dependiente \(DV\): Resultados de reducción de inactividad de flota \(registros operativos de fallas no planificadas, costos de auxilio en carretera y tasas de disponibilidad\)\.

# Variables Moderadoras: La capacidad analítica de los mecánicos \(evaluada mediante un test de interpretación de alertas de 8 ítems\) y la escala de la flota\.

# Análisis Predictivo: Se ejecutará un modelo de Regresión Múltiple Jerárquica \(en SPSS o R\)\. Esto permitirá aislar si la capacitación analítica de los trabajadores fortalece significativamente la tasa de reducción de inactividad del vehículo, como predice la Teoría del Capital Humano\. Se sugieren comparaciones de subgrupos mediante ANOVA y Chi\-cuadrado\.

# Fase 2: Validación Cualitativa \(Estudios de Caso Múltiples\)

# Muestra: De 4 a 6 operadores de alquiler seleccionados bajo combinaciones extremas de adopción tecnológica y alfabetización analítica del personal\.

# Herramientas: Entrevistas semiestructuradas, revisión documental de los registros del software de IA frente a las reparaciones físicas completadas en el taller, e indicadores de disponibilidad mensuales\.

# Análisis: Codificación temática deductiva basada en el marco Tecnología\-Organización\-Entorno \(TOE\) mediante el software NVivo\. Se busca comprobar empíricamente si la falta de entrenamiento condena al fracaso a las flotas que invirtieron masivamente en software predictivo sin preparar a su capital humano\.

# 3\. Análisis de Resultados e Indicadores Secundarios \(Línea Base\)

# Para justificar la viabilidad de sus propuestas, el autor contrasta y analiza datos de fuentes de referencia e industria:

# Viabilidad Financiera: Los datos de Geotab y Euromonitor demuestran que la telemetría predictiva bien implementada produce un ahorro directo comprobado de hasta $137 dólares mensuales por vehículo\.

# La Regla del 1\.4x de McKinsey: Las investigaciones sobre transformación digital demuestran que las organizaciones que documentan detalladamente su línea base operativa antes de instalar la IA logran retornos de inversión 1\.4 veces superiores a las que despliegan los sistemas a ciegas\.

# La Dimensión de Responsabilidad de la NHTSA: El análisis de los sistemas de frenado y neumáticos revela que, bajo las regulaciones de seguridad de la NHTSA, archivar y desechar una alerta de falla activa sin una justificación firmada por un mecánico genera responsabilidad civil y penal corporativa en caso de siniestro vial, haciendo que la explicabilidad \(XAI\) sea indispensable para la gobernanza de riesgos corporativos\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

1\. Métricas e Indicadores de Referencia \(Resultados de la Literatura\)

Dado que este artículo científico __no ejecuta pruebas empíricas propias ni recopila datos primarios en esta publicación__ \(lo cual se explicita como una limitación del estudio que se abordará en futuras investigaciones\)1, el autor fundamenta la viabilidad económica y técnica de su propuesta en datos empíricos de la literatura especializada:

- __Ahorro Operativo Directo \(Geotab/Euromonitor\):__ El uso de telemetría predictiva genera ahorros directos comprobados de __hasta $137 dólares mensuales por vehículo__2\.
- __Retorno de la Transformación de Operaciones \(McKinsey\):__ Las empresas que definen rigurosamente su línea base operativa antes de desplegar software de IA obtienen retornos de inversión __1\.4 veces superiores__ a aquellas que lo hacen sin documentación previa34\.
- __Desempeño Algorítmico Superior \(Chaudhuri y Ghosh\):__ Al evaluar la literatura de Machine Learning para flotas, se demuestra que los __modelos de ensamble híbridos__ \(que fusionan múltiples arquitecturas de aprendizaje profundo como LSTM y CNN\) superan de manera consistente \(*outperformed*\) la precisión predictiva de los algoritmos de clasificación clásicos tradicionales5\.
- __Métrica de Explicabilidad Local \(SHAP\):__ El estudio ejemplifica el valor de XAI descomponiendo un aviso del sistema\. Ante una predicción de falla de frenos con __87% de probabilidad__, SHAP demuestra al operario mecánico que la *vibración del rodamiento* de la rueda es responsable del __61%__ de la predicción, mientras que el sensor de *desgaste de pastillas* aporta el __24%__6\.

2\. Métricas Propuestas para el Diseño de Validación Empírica Mixta

Para contrastar el marco conceptual en el futuro, el autor propone un sólido diseño estadístico mixto \(cuantitativo y cualitativo\) basado en las siguientes variables y métricas:

- __Variable Independiente \(PdM Adoption\):__ Medida a través de una __escala Likert de 10 ítems__ que evalúa la profundidad y amplitud en la adopción de hardware, software predictivo, alertas y visualizaciones de explicabilidad78\.
- __Variable Dependiente \(Downtime Outcomes\):__ Evaluada mediante registros reales del operador en cuatro métricas clave:
	1. Frecuencia de inactividad no planificada expresada en __eventos por cada 1,000 días de vehículo__8\.
	2. Costo mensual de reparaciones de emergencia en carretera por vehículo8\.
	3. Tasa general de disponibilidad de la flota en picos de demanda8\.
	4. Tasa de incidentes de seguridad y fallas de servicio por fallas mecánicas89\.
- __Variable Moderadora \(Analytical Capability\):__ Evaluada objetivamente mediante un __test de alfabetización digital y de interpretación de alertas de 8 ítems__ aplicado a los mecánicos y supervisores de taller810\.
- __Validación Estadística:__ Se propone realizar un modelo de __Regresión Múltiple Jerárquica__ \(en SPSS o R\) sobre una muestra mínima de __150 propiedades de alquiler en EE\. UU\.__ estratificadas por escala de flota para evaluar el efecto moderador del capital humano711\.

3\. Comentarios Críticos de Viabilidad Metodológica

Aciertos de la Propuesta:

1. __Normalización de la Inactividad:__ Medir el *downtime* como "eventos por cada 1,000 días de vehículo" es un acierto matemático sobresaliente8\. Esto elimina el sesgo de escala y permite comparar directamente la efectividad operativa de pequeñas flotas locales independientes \(<500 unidades\) con grandes corporaciones nacionales \(>2,000 unidades\)78\.
2. __Modelado del Factor Humano:__ Basándose en la Teoría del Capital Humano, el autor es de los pocos investigadores en el área en modelar la capacitación analítica de los operarios \(el test de 8 ítems\) como una variable moderadora indispensable, demostrando que la inversión tecnológica falla si el capital humano no sabe interpretar las alertas8more\_horiz\.

Limitaciones y Áreas de Oportunidad \(¿Qué más se pudo hacer?\):

1. __Ausencia de Ecuaciones de Regresión:__ A pesar de proponer una regresión múltiple jerárquica con moderación para probar el efecto de interacción de la capacitación1114, el autor __omite especificar la ecuación matemática del modelo__\. Hubiera sido correcto detallar la fórmula: $$Y\_\{\\text\{Inactividad\}\} = \\beta\_0 \+ \\beta\_1 X\_\{\\text\{Adopción\}\} \+ \\beta\_2 M\_\{\\text\{Capacidad\}\} \+ \\beta\_3 \(X\_\{\\text\{Adopción\}\} \\times M\_\{\\text\{Capacidad\}\}\) \+ \\gamma C\_i \+ \\epsilon$$
2. __Falta de Ponderación para Incidentes de Seguridad:__ El autor agrupa de forma simplificada los "safety incidents" como variable compuesta89\. Dado que las fallas de frenos y neumáticos en alquileres generan severos riesgos de responsabilidad civil y penal bajo las regulaciones de la NHTSA15more\_horiz, el estudio debió incluir un índice de severidad \(ej\. *Incident Severity Score*\) para diferenciar una alerta de presión baja en neumáticos de un siniestro vial catastrófico1516\.
3. __Omisión de Costos de Decisión Asimétricos \(F2\-Score\):__ No se parametrizan los costos de error\. Un Falso Negativo \(ignorar un fallo de frenos que termina en accidente\) es infinitamente más costoso legal y socialmente que un Falso Positivo \(inspección preventiva innecesaria\)1517\. Para una óptima gobernanza predictiva, el autor debió proponer la optimización de los clasificadores utilizando la métrica __F2\-Score__ para dar el doble de peso a la sensibilidad \(*Recall*\) sobre la precisión de los avisos\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

1\. Observaciones y Críticas Metodológicas al Artículo

A pesar de la valiosa integración teórica del marco __TOE__ y la __Teoría del Capital Humano__12, la investigación adolece de varias debilidades metodológicas críticas:

- __Falta de Validación Empírica Propia:__ El artículo es una __revisión sistemática y narrativa de la literatura__13\. Las estimaciones del retorno de inversión y costos del modelo de 4 etapas no se fundamentan en datos de campo primarios del sector, limitando su validación práctica a propuestas metodológicas de confirmación de datos futuros4more\_horiz\.
- __Omisión de Ecuaciones Estadísticas Formales:__ El autor propone realizar un análisis de __Regresión Múltiple Jerárquica__ con variables moderadoras \(Fase 1 cuantitativa\)8more\_horiz, pero __omite especificar las ecuaciones y parámetros de interacción__ que gobiernan el modelo estadístico, restándole reproducibilidad a su diseño de validación\.
- __Ausencia de Modelado de Costos Asimétricos:__ En el sector de alquiler de vehículos, los errores predictivos tienen costos drásticamente dispares1213\. Un Falso Negativo \(omitir fallas de frenos o neumáticos\) expone a los usuarios a siniestros viales severos y a la empresa a graves responsabilidades de cumplimiento civil y penal bajo las leyes de la __NHTSA__12more\_horiz\. En cambio, un Falso Positivo solo genera una inspección preventiva de bajo coste16\. El autor __evalúa las alertas predictivas de forma simétrica__, ignorando esta asimetría operativa y legal417\.
- __Reduccionismo en el Tiempo de Falla \(Weibull\):__ El análisis de confiabilidad paramétrica propuesto por el autor se centra exclusivamente en estimar fallas en base a la __edad cronológica de los vehículos__1more\_horiz\. En la ingeniería automotriz real, el desgaste mecánico está condicionado por el kilometraje acumulado, horas de operación activa y cargas térmicas de los sistemas de escape, y no por el mero paso del tiempo calendario\.

2\. Aportes Científicos Incorporados al Framework

Con el propósito de elevar la rigurosidad científica del marco conceptual, el entregable incorpora tres aportes constructivos de nuestra autoría:

A\. Formalización de la Regresión Múltiple Jerárquica con Moderación

Suministramos la ecuación matemática exacta necesaria para contrastar estadísticamente la hipótesis de interacción del autor bajo la __Teoría del Capital Humano__ en la Fase 1 del diseño mixto811:

$$\\text\{Y\}\_\{\\text\{Inactividad\}\} = \\beta\_0 \+ \\beta\_1 \\text\{X\}\_\{\\text\{Adopción\\\_PdM\}\} \+ \\beta\_2 \\text\{M\}\_\{\\text\{Capacidad\\\_Analítica\}\} \+ \\beta\_3 \(\\text\{X\}\_\{\\text\{Adopción\\\_PdM\}\} \\times \\text\{M\}\_\{\\text\{Capacidad\\\_Analítica\}\}\) \+ \\gamma \\text\{C\}\_i \+ \\epsilon$$

Donde $\\text\{Y\}\_\{\\text\{Inactividad\}\}$ representa la frecuencia de inactividad por cada 1,000 días de vehículo9, $\\text\{X\}\_\{\\text\{Adopción\\\_PdM\}\}$ es el índice de adopción de sensores1920, $\\text\{M\}\_\{\\text\{Capacidad\\\_Analítica\}\}$ el nivel de alfabetización digital de los operarios1021, y el término $\(\\text\{X\} \\times \\text\{M\}\)$ mide el __efecto multiplicativo real__ que demuestra que la tecnología solo reduce la inactividad si el personal tiene la capacidad humana para interpretar sus alertas2122\.

B\. Optimización del Sistema mediante la Métrica F2\-Score

Para resolver el sesgo de costo asimétrico y garantizar un estricto blindaje legal ante regulaciones de la NHTSA1215, proponemos calibrar la sintonía fina de los algoritmos predictivos para sistemas críticos \(frenos y neumáticos\)1223 maximizando la métrica __F2\-Score__ en lugar del F1\-Score convencional:

$$\\text\{F\}\_2\\text\{\-Score\} = 5 \\times \\frac\{\\text\{Precision\} \\times \\text\{Recall\}\}\{4 \\times \\text\{Precision\} \+ \\text\{Recall\}\}$$

Al penalizar con un factor $\\beta = 2$, __se da el doble de peso matemático a la sensibilidad \(Recall\) sobre la precisión__, logrando que el clasificador tolere falsas alarmas con tal de evitar al 100% que un vehículo salga del taller con una avería desatendida\.

C\. Estructura de Pipeline sin Fuga de Datos \(*Data Leakage*\)

Establecemos la directriz de que la fase de balanceo sintético de clases \(SMOTE\) para alertas poco frecuentes y la normalización de variables dinámicas2425 se ejecuten __exclusivamente dentro de cada pliegue de entrenamiento activo \(Stratified K\-Fold\)__, asegurando que ninguna métrica de ROI o exactitud reportada se encuentre inflada artificialmente por fuga de información del conjunto de validación\.

