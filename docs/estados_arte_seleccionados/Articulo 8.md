__Plantilla del Estado del Arte__

__Author \(s\): Yashashree Mahale, Shrikrishna Kolhar y Anjali S\. More__

__Títle of paper: *A comprehensive review on artificial intelligence driven predictive maintenance in vehicles: technologies, challenges and future research directions*__

__Journal: *Discover Applied Sciences*__

__Volume \(issue\): Volumen 7, Artículo 243__

__pag – pag \(year\): \(Art\. 243\) \(Año: 2025\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

En la revisión sistemática de literatura realizada por __Yashashree Mahale, Shrikrishna Kolhar y Anjali S\. More \(2025\)__, se analiza un corpus de investigaciones recientes enfocado en la aplicación de Inteligencia Artificial \(IA\), Aprendizaje Automático \(ML\) y Aprendizaje Profundo \(DL\) para el diagnóstico y mantenimiento de flotas vehiculares\. Dentro de la literatura sintetizada en esta fuente, se describen los trabajos previos más relevantes organizados en áreas clave de desarrollo:

__1\. Modelado de Consumo de Combustible y Rendimiento Dinámico__

- __Rykała et al\.:__ Monitorearon el consumo de combustible de motores vehiculares empleando una interfaz OBD\-II de bajo costo y una aplicación móvil\. Desarrollaron y evaluaron modelos basados en regresión multivariada, árboles de decisión y redes neuronales, encontrando que la regresión multivariada arrojó el mejor rendimiento predictivo en términos de error absoluto medio \(MAE\) y error cuadrático medio \(MSE\)\.
- __Abediasl et al\.:__ Propusieron un enfoque de estimación en tiempo real del consumo instantáneo de combustible utilizando datos de diagnóstico a bordo \(OBD\)\. Midieron el consumo real con un medidor de flujo de combustible de alta precisión y entrenaron modelos de bosque aleatorio \(Random Forest\) y redes neuronales artificiales para la predicción de consumo\.
- __Singh et al\.:__ Realizaron un análisis del rendimiento de conducción mediante regresión múltiple y análisis de varianza \(ANOVA\) sobre variables de OBD\-II\. Su trabajo demostró científicamente que parámetros como la posición del acelerador y las revoluciones por minuto \(RPM\) del motor están fuertemente vinculados con el consumo de combustible\.
- __Navali et al\.:__ Desarrollaron un modelo de memoria a largo plazo \(LSTM\) utilizando datos de OBD integrados con sistemas de posicionamiento global \(GPS\) para predecir la velocidad y dirección del vehículo en el segundo consecuente\. Esta combinación permitió superar las dificultades de recolección de datos en condiciones de tráfico altamente heterogéneas y desorganizadas en la India\.

__2\. Clasificación del Comportamiento del Conductor__

- __Kumar y Jain:__ Investigaron la clasificación de patrones de conducción basados en datos OBD utilizando clasificadores supervisados como máquinas de soporte vectorial \(SVM\), AdaBoost y Random Forest\. Sus resultados demostraron que el algoritmo de Random Forest fue capaz de alcanzar una precisión perfecta en la clasificación del estilo de conducción\.
- __Campos\-Ferreira et al\.:__ Implementaron un sistema de monitoreo remoto y a bordo para evaluar las emisiones y el consumo de combustible\. A través de la integración de múltiples sensores, lograron clasificar el estilo de conducción de los operadores con una precisión del 89%\.
- __Bouhsissin et al\.:__ Llevaron a cabo una revisión sistemática exhaustiva sobre las diversas fuentes de datos \(sensores de teléfonos inteligentes, acelerómetros, GPS, cámaras y simuladores\) y los algoritmos de IA aplicados a la clasificación del comportamiento de manejo\.

__3\. Diagnóstico de Fallas Mecánicas y Ciclos de Mantenimiento__

- __Hafeez et al\.:__ Abordaron el mantenimiento predictivo vehicular mediante la predicción secuencial y multivariada de códigos de diagnóstico de fallas \(DTC\) utilizando arquitecturas de redes LSTM, logrando predecir las fallas con un 63% de precisión\.
- __Chukwudi et al\.:__ Diseñaron un marco de aprendizaje profundo de ensamble con tres modelos apilados \(stacked models\) que permite el monitoreo en tiempo real del motor y la predicción de fallas inminentes de forma proactiva\.
- __RodRigues et al\.:__ Propusieron un algoritmo heurístico que asocia Redes Neuronales Artificiales con el Análisis de Componentes Principales \(PCA\) para estimar la degradación de la calidad del aceite de motor sin necesidad de muestreos físicos directos\.
- __Peng et al\.:__ Entrenaron un modelo de clasificación para el soporte de decisiones operativas utilizando pruebas de Chi\-cuadrado sobre un historial masivo de mantenimiento de vehículos de carga de 3\.5 toneladas\. El modelo define ciclos óptimos de reemplazo de componentes mecánicos evaluando el impacto ambiental y las diferencias en costos de mantenimiento\.
- __Bethaz et al\.:__ Desarrollaron la metodología TETRAPAC, la cual recopila datos de telemetría vehicular y utiliza modelos predictivos basados en árboles \(Random Forest y XGBoost\) para generar indicadores clave de rendimiento \(KPIs\) sobre el estado de salud de los camiones\.
- __Booyse et al\.:__ Diseñaron un ecosistema de Gemelo Digital Profundo \(Deep Digital Twin \- DDT\) capaz de modelar el ciclo de degradación, detectar fallas incipientes y diagnosticar modos de fallo en flotas heterogéneas bajo condiciones tanto estacionarias como no estacionarias\.
- __Mistry et al\.:__ Emplearon datos de sensores divididos en ventanas de tiempo para entrenar modelos de aprendizaje automático integrados, logrando predecir fallas en motores diésel de la red ferroviaria del Reino Unido con una precisión del 88%\.

__4\. Privacidad y Seguridad en la Recolección de Datos de Telemetría__

- __Hu et al\. y Kong et al\.:__ Desarrollaron metodologías para asegurar la confidencialidad de la información recolectada de los sensores de los vehículos\. Mientras que Hu et al\. propusieron esquemas basados en secuencias supercrecientes y encriptación homomórfica ligera, Kong et al\. diseñaron un sistema de recolección continua para el paradigma de niebla\-nube vehicular que utiliza criptografía de Paillier y el método geométrico truncado para blindar los datos operativos y el historial de reparaciones contra ataques de privacidad\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

La motivación de los autores \(__Mahale, Kolhar y More, 2025__\) para realizar esta investigación surge de la necesidad de sistematizar el rápido crecimiento de la inteligencia artificial aplicada al mantenimiento predictivo vehicular, buscando mejorar la confiabilidad y el tiempo de actividad de los vehículos\. Los autores justifican su estudio señalando y criticando importantes vacíos metodológicos, operativos y de accesibilidad en los trabajos previos de la literatura:

- __Crítica a los métodos tradicionales de mantenimiento:__ Critican que las técnicas tradicionales de mantenimiento predictivo son usualmente manuales, lentas y propensas a errores\. Señalan que estas se limitan a inspecciones humanas y herramientas de diagnóstico con capacidades muy restringidas que no logran detectar fallas complejas de rendimiento a tiempo\.
- __El problema de la opacidad o "caja negra" \(*Black\-Box*\):__ Sostienen que el mayor defecto de los modelos avanzados de aprendizaje profundo \(*deep learning*\) es su naturaleza opaca\. Al no poder explicar cómo se llega a una predicción, el personal de mantenimiento y los tomadores de decisiones suelen dudar o resistirse a actuar bajo tales recomendaciones debido a preocupaciones legítimas sobre sesgos y responsabilidad operativa\.
- __Limitaciones en el alcance de las variables analizadas:__ Advierten que depender exclusivamente de datos predictivos de sensores aísla el análisis de fallas\. Critican que ignorar otros factores contextuales u operativos externos pone en riesgo la efectividad del diagnóstico, pues hay elementos ajenos al sensor que también desencadenan averías mecánicas\.
- __Ausencia de estudios comparativos en explicabilidad \(XAI\):__ Aunque existen herramientas de Inteligencia Artificial Explicable \(como LIME o SHAP\), los autores critican que en la literatura científica actual existe una clara escasez de análisis comparativos que permitan establecer formalmente la efectividad de estos diferentes métodos explicativos en escenarios de mantenimiento reales\.
- __Falta de datos reales y públicos:__ Denuncian la escasez de bases de datos de campo reales dentro del sector de automoción\. Indican que la gran mayoría de la información de flotas es confidencial, lo que ha obligado a los investigadores anteriores a limitarse a datos restringidos, impidiendo realizar evaluaciones comparativas consistentes del estado del arte\.
- __Barreras económicas, técnicas y de adopción:__ Argumentan que las implementaciones previas omiten la viabilidad económica\. La incorporación de estas tecnologías suele ser compleja, costosa y demanda una infraestructura robusta y personal altamente calificado, lo que genera resistencia en las empresas por la falta de competencias o dominio técnico especializado\.
- __Incertidumbre en la confiabilidad de la IA Generativa \(GenAI\):__ Si bien reconocen el potencial de los modelos de lenguaje \(LLM\) para automatizar reportes de diagnóstico y bitácoras, advierten que aún persisten desafíos sin resolver respecto a la precisión y veracidad técnica de los reportes generados\.

En consecuencia, los autores justifican la realización de su revisión sistemática de literatura para mapear estas deficiencias, proponer estrategias de bajo costo que faciliten la adopción tecnológica y orientar el desarrollo de sistemas de diagnóstico transparentes, seguros y accesibles para toda la industria automotriz\.

# Descripción del aporte del autor		\(2 páginas\)

__1\. Definición y Contextualización del Problema__

El sector del transporte y la industria automotriz se enfrentan actualmente a una presión sin precedentes debido a sus elevadas demandas de energía, posicionándose a la cabeza de los sectores industriales con mayor consumo energético global\. Al mismo tiempo, los vehículos de motor son identificados como una de las principales fuentes de contaminantes atmosféricos y emisiones de gases a nivel mundial\. Para mitigar este impacto ambiental y optimizar la viabilidad económica de las flotas comerciales, resulta indispensable transformar los paradigmas tradicionales de mantenimiento mecánico\.

Históricamente, las industrias automotrices y de gestión de flotas han operado bajo esquemas ineficientes:

1. __Mantenimiento reactivo \(*Run\-to\-failure*\):__ Consiste en reparar o reemplazar los componentes únicamente después de que ocurre una falla mecánica\. Aunque no requiere un monitoreo continuo, el costo operativo indirecto es sumamente elevado debido a las averías catastróficas no planificadas, especialmente en sistemas críticos como el motor, la transmisión o los frenos\.
2. __Mantenimiento preventivo basado en el tiempo \(*Time\-based preventive maintenance*\):__ Involucra la ejecución de servicios mecánicos a intervalos de tiempo o kilometraje periódicos preestablecidos, independientemente del estado real de desgaste de los componentes\. Esto deriva en altos costos debido a intervenciones correctivas innecesarias, desperdicio de componentes útiles y tiempos de inactividad forzados de unidades operativas\.

La llegada de la __Internet de las Cosas \(IoT\)__ y los sensores integrados \(como los sistemas de diagnóstico a bordo OBD\-II\) abrieron la puerta al __mantenimiento predictivo \(PdM\)__\. Mediante el uso de datos en tiempo real \(vibraciones, temperatura, presión y fluidos\), el PdM permite predecir averías y realizar reparaciones "justo a tiempo" \(*just\-in\-time*\), previniendo fallas y optimizando el tiempo de actividad \(*up\-time*\) y la confiabilidad vehicular\.

Sin embargo, los autores identifican una __brecha crítica para la adopción real de estas tecnologías de inteligencia artificial en la industria automotriz__, originada por tres barreras principales:

- __La naturaleza de "Caja Negra" \(*Black\-Box*\) de la IA:__ Los modelos más precisos de Aprendizaje Profundo \(DL\) poseen capas internas neuronales sumamente complejas y opacas\. La incapacidad de explicar cómo el algoritmo genera una predicción de fallo hace que el personal de mantenimiento, los mecánicos y los tomadores de decisiones duden en actuar bajo sus recomendaciones debido a preocupaciones de seguridad, sesgo y responsabilidad operativa\.
- __Altos costos de implementación y complejidad técnica:__ Diseñar e integrar sistemas de IA predictivos tradicionales demanda una infraestructura robusta, almacenamiento costoso en la nube, procesamiento masivo de datos y personal especializado\. Esto resulta prohibitivo para pequeñas y medianas empresas de transporte\.
- __Escasez y confidencialidad de datos reales:__ El entrenamiento eficaz de modelos de IA requiere una inmensa cantidad de datos históricos y de fallas operativas reales\. No obstante, gran parte de los datos reales de flotas son estrictamente confidenciales, y las anomalías de desgaste mecánico severo son raras en condiciones cotidianas, lo que provoca que los modelos fallen al predecir eventos de falla de baja frecuencia\.

__2\. El Impacto del Problema a Nivel Empresarial y Social__

- __Impacto en la Empresa:__ Para las empresas transportistas y de gestión de flotas, el mantenimiento ineficaz y las fallas imprevistas representan pérdidas financieras directas debido al tiempo de inactividad de los vehículos \(*downtime*\), retrasos en cadenas logísticas y sobrecostos por reparaciones de emergencia de componentes mayores\. Asimismo, la implementación apresurada de soluciones de IA mal diseñadas acarrea pérdidas de capital por la adquisición de sensores innecesarios y servicios de procesamiento en la nube que no se traducen en decisiones operativas confiables\. Finalmente, la falta de confianza del personal en los sistemas predictivos automatizados se traduce en una nula adopción de la tecnología, haciendo obsoleta la inversión tecnológica inicial\.
- __Impacto en la Sociedad y el Medio Ambiente:__ Dado que los vehículos comerciales son fuentes masivas de contaminantes globales, un camión operando con componentes desgastados \(como neumáticos deteriorados, filtros saturados, aceites degradados o sistemas de postratamiento deficientes\) multiplica exponencialmente sus emisiones de escape de gases de efecto invernadero y su consumo energético\. Socialmente, las fallas mecánicas catastróficas imprevistas en carretera \(como fallas en sistemas de frenado o dirección\) representan una amenaza directa a la seguridad vial de los ciudadanos\.

__3\. El Aporte Metodológico y Científico del Autor__

Para superar estas barreras y acelerar la transición hacia una gestión de flotas segura, económica y sostenible, el trabajo de __Yashashree Mahale, Shrikrishna Kolhar y Anjali S\. More \(2025\)__ proporciona un aporte de gran valor científico y práctico\. Su aporte no se limita a un modelo aislado, sino al desarrollo de un __marco de referencia holístico y sistematizado para la democratización e implementación transparente de la IA en el mantenimiento predictivo automotriz__\.

El aporte del autor se estructura en los siguientes ejes fundamentales de la investigación:

__A\. Sistematización de Tecnologías Críticas y Modelado Predictivo__

A través de una rigurosa metodología de Revisión Sistemática de Literatura \(SLR\) sobre 94 artículos científicos indexados de los últimos cinco años, los autores mapean y analizan de forma comparativa los algoritmos de Machine Learning y Deep Learning aplicados en el sector\. Identifican qué algoritmos \(como SVM, Random Forest, XGBoost y redes recurrentes LSTM\) logran el mejor desempeño predictivo para la detección de anomalías, el diagnóstico de fallas específicas \(como rodamientos, turbocompresores y calidad de aceite\), y la estimación de la vida útil restante \(RUL\) de baterías y motores\.

__B\. Integración y Viabilidad de la Inteligencia Artificial Explicable \(XAI\)__

Para resolver el obstáculo de la opacidad de los algoritmos \("caja negra"\), los autores introducen la sistematización de la __Inteligencia Artificial Explicable \(XAI\)__ en la analítica de mantenimiento\. Estructuran la aplicación de metodologías post\-hoc como __SHAP \(Shapley Additive Explanations\)__ y __LIME__, así como mapas de activación \(Grad\-CAM\), gráficos de dependencia parcial \(PDP\) y curvas de expectativa condicional individual \(ICE\)\. Este aporte teórico demuestra cómo traducir las complejas salidas matemáticas de los algoritmos de aprendizaje profundo en explicaciones en lenguaje humano comprensibles para los técnicos y mecánicos \(por ejemplo, identificando qué sensor de temperatura o nivel de presión específico gatilló la alarma de mantenimiento\)\. Esto genera la confianza técnica y regulatoria indispensable para la adopción de la IA en la toma de decisiones críticas\.

__C\. El Rol de la Inteligencia Artificial Generativa \(GenAI\) y Modelos de Lenguaje \(LLMs\)__

El estudio es pionero al definir cómo la __IA Generativa__ revoluciona el mantenimiento preventivo en dos vertientes críticas:

1. __Mitigación de la escasez de datos:__ El uso de redes generativas adversarias \(GANs\) y autoencoders variacionales \(VAEs\) para generar datos sintéticos de alta fidelidad que simulen escenarios raros o catastróficos de fallas mecánicas\. Esto permite entrenar modelos predictivos estables y robustos sin requerir de costosísimas recolecciones de datos físicos de campo\.
2. __Automatización de bitácoras e informes de diagnóstico:__ Los modelos de lenguaje de gran tamaño \(LLMs\) procesan datos masivos no estructurados para redactar recomendaciones mecánicas personalizadas, manuales de solución de problemas rápidos y reportes explicativos del desempeño energético de los camiones en lenguaje natural simple\.

__D\. Estrategias de Bajo Costo \(*Cost\-Effective AI*\) para Empresas__

Para derribar la barrera económica de las empresas de transporte, los autores proponen y analizan un abanico de estrategias de bajo costo que aprovechan la infraestructura existente de las flotas comerciales:

- __Aprovechamiento del protocolo estándar OBD\-II:__ Uso de los datos e interfaces que el vehículo ya incorpora de fábrica \(parámetros como RPM, posición del acelerador, códigos de falla DTC\), evitando la necesidad de instalar costosos sensores adicionales\.
- __Computación en el Borde \(*Edge Computing*\):__ El uso de algoritmos ligeros y modelos pre\-entrenados ejecutándose directamente en los dispositivos OBD o interfaces locales a bordo, lo que elimina la necesidad de realizar costosos envíos y procesamientos de datos continuos hacia servidores o nubes centralizadas\.
- __Uso de plataformas de automatización sin código/bajo código \(AutoML\):__ Democratización tecnológica mediante herramientas como Google AutoML, Azure ML Studio, DataRobot o Alteryx, facilitando el diseño de modelos predictivos sin requerir programadores altamente especializados a bordo\.

__E\. Protección de la Privacidad de los Datos Operativos__

La recopilación de datos de telemetría e historiales de viaje puede vulnerar la privacidad de los conductores y revelar información corporativa comercialmente sensible \(rutas, hábitos, ubicaciones\)\. Los autores sistematizan soluciones vanguardistas como el __Aprendizaje Federado \(Federated Learning\)__ —donde el modelo aprende localmente en cada camión compartiendo únicamente actualizaciones de coeficientes y nunca los datos crudos del viaje— y la __Privacidad Diferencial__, que añade ruido controlado para impedir la reconstrucción de la información de vehículos individuales sin alterar la precisión del modelo predictivo global\.

__F\. Guía Estructurada de Bancos de Datos Públicos__

Los autores consolidan, analizan y proporcionan una valiosa guía descriptiva de las principales bases de datos de libre acceso para la investigación y pruebas de algoritmos automotrices \(como los datasets de Scania Trucks, CMAPSS de la NASA para vida útil de motores turbofán, Case Western para rodamientos, MAFAULDA y Randomized Battery de la NASA\)\. Esto proporciona un terreno fértil para que futuros investigadores y desarrolladores calibren y comparen sus tecnologías en entornos estandarizados\.

__4\. Beneficios del Aporte para la Empresa y la Sociedad__

- __Para la Empresa:__ El ecosistema propuesto se traduce en una drástica reducción del Costo Total de Propiedad \(TCO\) y un retorno de inversión \(ROI\) acelerado\. Minimiza los costos de inactividad operativa mediante reparaciones oportunas de bajo costo en lugar de reparaciones correctivas severas de alto valor\. Al adoptar estrategias de bajo costo y edge computing, las flotas evitan inversiones masivas en infraestructura en la nube y sensores adicionales\. Finalmente, la explicabilidad mediante XAI y la interacción natural de los chatbots de GenAI incrementan el nivel de aceptación y confianza del personal de mantenimiento, incrementando la productividad técnica\.
- __Para la Sociedad y el Medio Ambiente:__ A nivel social, la transición acelerada a un mantenimiento predictivo robusto reduce drásticamente el consumo de combustibles y las emisiones nocivas de gases contaminantes en entornos urbanos al mantener los motores operando en condiciones mecánicas ideales\. A su vez, optimizar el estado físico de los componentes mecánicos \(frenos, dirección, neumáticos\) y detectar fallas de forma proactiva previene accidentes en carreteras, salvando vidas humanas y garantizando una logística terrestre sostenible, segura y resiliente a largo plazo\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

__Fase 1: Formulación de Preguntas de Investigación \(RQs\)__

El proceso inicia con la definición de las interrogantes científicas que guiarán la investigación\. Los autores establecieron un conjunto de __cinco preguntas de investigación clave__ orientadas a identificar las técnicas primarias de mantenimiento predictivo, la evolución de la Inteligencia Artificial \(IA\) en este campo, las fuentes de datos vehiculares empleadas, los desafíos y oportunidades tecnológicas, y la influencia de la IA Generativa en el sector\.

__Fase 2: Estrategia de Búsqueda y Selección de Bases de Datos__

Para asegurar una cobertura científica exhaustiva, los autores seleccionaron dos de las bases de datos académicas más reconocidas a nivel global: __Scopus__ y __Web of Science__\. La búsqueda de información se acotó temporalmente a los últimos cinco años para garantizar la relevancia científica de los hallazgos\.

- __Formulación de Consultas:__ Se estructuraron términos de búsqueda específicos utilizando operadores booleanos para refinar las coincidencias\. Las palabras clave seleccionadas incluyeron: *"predictive maintenance"*, *"vehicle predictive maintenance"*, *"machine learning"*, *"deep learning"*, *"explainable AI"*, *"generative AI"*, *"failure prediction"* e *"interpretability in predictive maintenance"*\.

__Fase 3: Establecimiento de Criterios de Inclusión y Exclusión__

Con el fin de filtrar el ruido y delimitar el objeto de estudio, los autores definieron una matriz de criterios estrictos para la depuración de los documentos recuperados:

- __Criterios de Inclusión:__ Estudios publicados en el periodo seleccionado, artículos de revistas científicas revisadas por pares, actas de conferencias académicas, capítulos de libros y tesis\. El enfoque temático debía centrarse estrictamente en __mantenimiento predictivo__, __Inteligencia Artificial Explicable \(XAI\)__ y su aplicación directa en __vehículos, automoción o gestión de flotas__\.
- __Criterios de Exclusión:__ Publicaciones previas al periodo de corte, informes técnicos comerciales \(*white papers*\), estudios sin aplicaciones automotrices o industriales concretas, y documentos duplicados o con hallazgos superpuestos\.

__Fase 4: Curación del Corpus y Análisis Bibliométrico__

Tras aplicar los filtros de inclusión y exclusión, los autores realizaron una revisión a texto completo de los trabajos preseleccionados para evaluar su idoneidad frente a las preguntas de investigación formuladas, consolidando un corpus final de __noventa y cuatro artículos científicos__ para un análisis de contenido profundo\.

- __Herramientas de Visualización:__ Se empleó la herramienta __Microsoft Excel__ para procesar, organizar y representar gráficamente los datos del análisis bibliométrico, clasificando la distribución de la literatura por año de publicación, tipo de documento y dominio tecnológico\.

__Fase 5: Mapeo y Taxonomía de Modelos, Algoritmos y Métricas__

El aporte principal se obtiene al sintetizar y categorizar las metodologías reportadas en el corpus seleccionado\. Los autores estructuraron el análisis clasificando detalladamente los métodos y fórmulas reportados en la literatura científica:

1. __Algoritmos de Aprendizaje Automático y Profundo:__ Mapearon el uso de modelos como __Máquinas de Soporte Vectorial \(SVM\)__, __AdaBoost__, __Bosques Aleatorios \(Random Forest\)__, __Extreme Gradient Boosting \(XGBoost\)__, __Redes Neuronales Artificiales \(ANN\)__ y redes de __Memoria a Largo Plazo \(LSTM\)__\.
2. __Métricas de Evaluación de Desempeño:__ Sistematizaron el uso de métricas estadísticas de error para validar la precisión de los modelos de regresión y diagnóstico, tales como el __Error Absoluto Medio \(MAE\)__, el __Error Cuadrático Medio \(MSE\)__ y la __Raíz del Error Cuadrático Medio \(MRSE\)__\. También identificaron métricas de exactitud de clasificación y una nueva métrica avanzada de pronóstico denominada __Acumen__\.
3. __Modelos de Inteligencia Artificial Explicable \(XAI\):__ Evaluaron la implementación de explicaciones *post\-hoc* tanto independientes del modelo \(__Model\-Agnostic__\) como específicas \(__Model\-Specific__\), detallando técnicas como __SHAP \(Shapley Additive Explanations\)__, __LIME \(Local Interpretable Model\-Agnostic Explanations\)__, __Gráficos de Dependencia Parcial \(PDP\)__, curvas de __Expectativa Condicional Individual \(ICE\)__ y mapas de activación __Grad\-CAM__\.
4. __Enfoques Generativos \(GenAI\):__ Analizaron el uso de __Redes Generativas Adversarias \(GANs\)__, __Autoencoders Variacionales \(VAEs\)__ y __Modelos de Lenguaje de Gran Tamaño \(LLMs\)__ para la generación de datos sintéticos de fallas y la automatización de bitácoras de diagnóstico\.
5. __Técnicas de Privacidad de Datos:__ Clasificaron los métodos para proteger la telemetría, incluyendo __Aprendizaje Federado \(Federated Learning\)__, __Privacidad Diferencial__, __Criptografía de Paillier__ y el __Método Geométrico Truncado__\.

A través de esta rigurosa taxonomía metodológica, los autores logran estructurar una guía técnica que integra de manera lógica la telemetría de sensores, el procesamiento de datos, los modelos predictivos y las capas de explicabilidad para facilitar la toma de decisiones en el sector automotriz\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# 1\. Proceso de Validación y Protocolo de Pruebas

# En el corpus de investigación analizado por los autores, las pruebas para validar la efectividad de los modelos predictivos y de diagnóstico se estructuran bajo diferentes metodologías de experimentación y simulación:

# Pruebas con Datos de Diagnóstico de Bordo \(OBD\) y Telemetría Real: Muchos investigadores realizan pruebas dinámicas recolectando datos directamente de los vehículos en carretera mediante interfaces de bajo costo o registradores conectados al puerto OBD\-II\. Estas pruebas evalúan la respuesta del modelo ante condiciones reales de conducción, combinando parámetros dinámicos del motor con datos de geolocalización satelital para predecir trayectorias o clasificar comportamientos de manejo\.

# Pruebas Basadas en Bancos de Datos Públicos y Simulaciones de Envejecimiento: Para comprobar la capacidad de estimar el desgaste a largo plazo, se recurre ampliamente a conjuntos de datos de referencia pública\. Las pruebas se ejecutan utilizando bases de datos de flotas comerciales de camiones \(como Scania\) o simulaciones estandarizadas de degradación de componentes críticos provistas por agencias como la NASA \(por ejemplo, para predecir la degradación de baterías de litio o el desgaste de motores turbofán\)\.

# Pruebas Comparativas de Arquitecturas de Algoritmos: Para determinar el mejor enfoque predictivo, se realizan pruebas simultáneas donde se entrenan y contrastan algoritmos de aprendizaje automático tradicional \(como máquinas de soporte vectorial, AdaBoost, regresión lineal y bosques aleatorios\) frente a modelos complejos de aprendizaje profundo \(como redes neuronales convolucionales y redes de memoria a largo plazo \- LSTM\)\.

# Pruebas de Robustez con Datos Sintéticos y Anomalías Escasas: Debido a que las fallas catastróficas reales son eventos poco frecuentes, los investigadores evalúan el rendimiento de sus modelos mediante pruebas de estrés\. Para ello, emplean redes generativas adversarias \(GAN\) o autoencoders variacionales \(VAE\) que simulan y generan señales sintéticas de aceleración o fallas multivariadas raras, probando si los modelos de diagnóstico logran identificarlas correctamente a pesar del desbalance de datos\.

# Validación de Capas de Explicabilidad \(XAI\) y Privacidad: Se realizan pruebas orientadas a la experiencia del usuario y la seguridad mediante el uso de marcos interpretables como SHAP y LIME\. Estas pruebas verifican si las explicaciones de "caja negra" generadas por los modelos de aprendizaje profundo coinciden de manera consistente con las expectativas y diagnósticos de los ingenieros de mantenimiento\. Asimismo, se testea la pérdida de precisión predictiva al aplicar ruidos controlados en esquemas de privacidad diferencial o aprendizaje federado\.

# 2\. Análisis de Resultados y Métricas de Rendimiento

# El análisis de los resultados reportados en la literatura se efectúa mediante una rigurosa comparación de métricas estadísticas de error y exactitud adaptadas al tipo de problema:

# Evaluación de Modelos de Regresión y Vida Útil Restante \(RUL\): Para analizar la precisión en la predicción del consumo de combustible, la degradación de fluidos o el tiempo restante de vida útil de un componente, se calculan de manera sistemática métricas de error como el Error Absoluto Medio \(MAE\), el Error Cuadrático Medio \(MSE\) y la Raíz del Error Cuadrático Medio \(MRSE\)\. Menores magnitudes en estos errores definen la viabilidad del modelo predictivo\.

# Evaluación de Modelos de Clasificación de Fallas y Comportamiento: La efectividad en la detección de fallas mecánicas activas o la clasificación del estilo de manejo se analiza mediante el cálculo de la exactitud de clasificación \(*accuracy*\), la precisión y la sensibilidad\. Esto permite ponderar si el modelo arroja una tasa aceptable de falsos positivos y falsos negativos en entornos operativos reales\.

# La Métrica Avanzada "Acumen": En las pruebas aplicadas a la predicción de la vida útil restante en rodamientos, turbocompresores y baterías, la literatura destaca la introducción de la métrica de pronóstico "acumen", diseñada específicamente para evaluar la solidez y la confianza temporal de las explicaciones generadas por la inteligencia artificial explicable \(XAI\)\.

# Conclusiones Generales del Análisis de Resultados: El análisis sistemático del estado del arte revela que los modelos basados en aprendizaje profundo garantizan resultados de predicción significativamente mejores en comparación con los modelos estadísticos y tradicionales\. No obstante, el análisis también evidencia que estos algoritmos sofisticados sufren limitaciones severas de escalabilidad, demandan recursos computacionales sumamente altos para su entrenamiento, exigen una cantidad masiva de datos limpios y etiquetados, y carecen de una transparencia intrínseca, lo que resalta la urgencia de integrar enfoques de XAI y estrategias de computación en el borde de bajo costo para hacer viables estas soluciones en la industria automotriz real\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

En la revisión sistemática realizada por los autores, se analizan y comparan las métricas estadísticas implementadas en diversos estudios de la literatura científica para evaluar el desempeño de los modelos de inteligencia artificial aplicados al sector vehicular:

__1\. Métricas de Regresión \(Consumo y Degradación Continua\)__

Para predecir variables continuas como el consumo de combustible o el estado físico de los componentes, la literatura emplea principalmente el __Error Absoluto Medio \(MAE\)__, el __Error Cuadrático Medio \(MSE\)__ y la __Raíz del Error Cuadrático Medio \(MRSE\)__\.

- __Resultados destacados:__ En el modelado del consumo de combustible mediante datos OBD\-II, el enfoque de __Regresión Multivariada__ superó a los modelos de árboles de decisión y redes neuronales al registrar los valores más bajos de MSE, MAE y MRSE\.
- En la estimación de la degradación del aceite del motor mediante redes neuronales y análisis de componentes principales \(PCA\), se reportaron tasas de error promedio sumamente bajas, de apenas __2\.3% para categorías de aceite__ y __8\.15% para grados de viscosidad__\.

__2\. Métricas de Clasificación \(Fallas y Comportamiento de Manejo\)__

Para tareas de diagnóstico de averías o clasificación de estilos de conducción, la métrica estándar por excelencia es la __exactitud \(*accuracy*\)__\.

- __Resultados destacados:__ En la clasificación del comportamiento del conductor utilizando datos de sensores de telemetría, el algoritmo de __Bosques Aleatorios \(Random Forest\)__ alcanzó una __exactitud perfecta del 100%__, superando ligeramente a las Máquinas de Soporte Vectorial \(SVM, 99%\) y a AdaBoost \(99%\)\. Otro estudio de monitoreo remoto logró estimar el estilo de conducción con un __89% de exactitud__\.
- En el diagnóstico de fallas en sistemas de rodamientos de bolas, el modelo __XGBoost superó a las redes LSTM__ al alcanzar una __exactitud del 96\.61%__ con un tiempo de entrenamiento extremadamente rápido de solo __0\.76 segundos__\.
- Para la predicción de fallas en máquinas rotatorias, __Random Forest \(96% de exactitud\)__ demostró ser superior a KNN \(93%\), Árboles de Decisión \(93%\) y SVM \(85%\)\.
- En tareas de predicción secuencial y multivariada de códigos de falla \(DTC\) vehiculares usando redes LSTM, se logró una __exactitud "top\-3" de hasta el 63%__\.

__3\. Métricas de Pronóstico y Vida Útil Restante \(RUL\)__

- __Resultados destacados:__ En el análisis de modelos de aprendizaje profundo para predecir la vida útil restante \(RUL\) en turbocompresores y baterías, se identificó el uso de __nueve métricas cuantitativas__, introduciendo una nueva métrica avanzada denominada __"acumen"__ orientada a evaluar la solidez de las explicaciones de la IA\.
- Asimismo, la implementación de modelos generativos \(Conditional GAN\) para mitigar el desbalance de datos de fallas complejas demostró una __mejora del 15% en la exactitud__ de predicción de la vida útil restante\.

__Comentarios Críticos sobre las Métricas Implementadas__

La selección de métricas reflejada en el estado del arte analizado es técnicamente correcta para evaluaciones generales, pero presenta limitaciones importantes cuando se traslada a la operación real de flotas comerciales en el mundo real\. A continuación, se detallan los comentarios críticos de lo que se consideró adecuado y lo que se pudo complementar:

- __El riesgo de usar únicamente la Exactitud \(*Accuracy*\) en datos desbalanceados:__ En el mantenimiento predictivo real, los datos de fallas catastróficas o averías mecánicas severas son sumamente escasos en comparación con las horas de operación normal\. Evaluar un modelo de diagnóstico basándose únicamente en la *exactitud global* es metodológicamente peligroso, ya que un modelo ingenuo que prediga siempre "sin falla" obtendrá una exactitud del 99% si el fallo solo ocurre en el 1% de los datos, pero será inútil para la seguridad vehicular\. __Se debió exigir el uso sistemático de métricas robustas al desbalance como el F1\-Score, la Precisión y el Recall \(Sensibilidad\)\.__
- __Ausencia de una Métrica de Costo de Falla \(Criterio Económico\):__ El artículo resalta que el factor decisivo para definir una estrategia de mantenimiento es el __costo operativo y financiero de la falla__\. Sin embargo, ninguna de las fórmulas y métricas evaluadas en los estudios asocia los errores de predicción con su impacto económico\. En la práctica, un falso negativo \(no predecir una falla de motor que termina en rotura catastrófica en carretera\) es infinitamente más costoso para una empresa que un falso positivo \(reemplazar preventivamente un rodamiento sano\)\. Se debió incorporar una __función de pérdida asimétrica ponderada por costos financieros__ para evaluar los modelos bajo un criterio de negocio real\.
- __Estandarización de Métricas para la Inteligencia Artificial Explicable \(XAI\):__ Aunque el artículo destaca la utilidad de marcos explicativos como LIME y SHAP para abrir la "caja negra" del aprendizaje profundo, existe un vacío en la medición cuantitativa de estas explicaciones\. La introducción de la métrica __"acumen"__ para RUL es un paso correcto, pero la literatura aún carece de métricas unificadas para comparar objetivamente qué método de XAI ofrece explicaciones más consistentes, estables y comprensibles para los operarios del taller mecánico, lo que frena la confianza regulatoria e industrial en estas tecnologías\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

- __Riesgo por exclusión de datos contextuales:__ Como bien señalan los autores, depender únicamente de lecturas predictivas de sensores de telemetría \(como OBD\-II\) genera el riesgo inminente de ignorar otros factores cruciales que gatillan fallas mecánicas en el mundo real\. El artículo identifica este vacío, evidenciando que los modelos deben expandir su alcance hacia variables exógenas\.
- __Falta de evaluación comparativa en XAI:__ Aunque se presentan múltiples herramientas de Inteligencia Artificial Explicable \(XAI\) como LIME, SHAP, PDP e ICE, el artículo expone un vacío metodológico crítico en la literatura: la falta de análisis comparativos sistemáticos que determinen formalmente qué método de explicabilidad es el más efectivo, estable y útil para el personal en el taller\.
- __Incertidumbre y limitaciones físicas de la IA Generativa:__ A pesar de las ventajas de la IA Generativa \(GenAI\) para crear reportes y datos sintéticos, el análisis revela limitaciones severas que el artículo no profundiza en cómo solucionar: el riesgo latente de __alucinaciones__ que producen diagnósticos erróneos y la posibilidad de que los datos sintéticos de fallas generados mediante GANs o VAEs no representen las leyes físicas reales del desgaste mecánico\.
- __Incompatibilidad y desalineación con expertos humanos:__ Aunque la XAI busca generar confianza, el texto reconoce que __las explicaciones automatizadas no siempre se alinean con las expectativas de los ingenieros de dominio__\. Esto genera una brecha de usabilidad que limita la adopción práctica de modelos complejos de "caja negra" en entornos industriales regulados\.

__Aportes Propuestos al Artículo__

Para resolver las limitaciones y desafíos identificados por los autores en su revisión, proponemos las siguientes adiciones metodológicas basadas en la propia evidencia recopilada:

- __Evaluación Cuantitativa de XAI mediante la Métrica de Pronóstico "Acumen":__ Para solucionar la falta de estandarización y la desalineación con expertos en los métodos explicativos, proponemos adoptar de forma sistemática la métrica cuantitativa __"acumen"__ \(diseñada para evaluar la solidez de las explicaciones de vida útil restante \- RUL\) como un estándar para auditar y comparar matemáticamente la fidelidad de las salidas de SHAP y LIME antes de entregarlas a los mecánicos\.
- __Mitigación de Alucinaciones en GenAI mediante RAG Acoplado a OBD\-II:__ Para contrarrestar las alucinaciones de los modelos de lenguaje \(LLM\) al generar reportes de diagnóstico, proponemos estructurar un sistema de generación recuperada \(RAG\) que ancle las respuestas del LLM únicamente a bases de datos de códigos de falla \(DTC\) OBD\-II y manuales de fabricante verificados, utilizando ingeniería de instrucciones \(*prompt\-engineering*\) adaptada al dominio automotriz\.
- __Arquitectura de Privacidad Federada con Ruido Truncado en el Borde \(Edge\):__ Ante los altos costos de la nube y los riesgos de privacidad de la telemetría, aportamos el diseño de un ecosistema que combine el __Aprendizaje Federado \(Federated Learning\)__ para entrenar modelos localmente en el vehículo con la inyección de ruido basada en el __método geométrico truncado__\. Esto asegura la confidencialidad de las rutas del conductor sin degradar la precisión del modelo predictivo de la flota\.

