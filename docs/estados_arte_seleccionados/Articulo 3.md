__Plantilla del Estado del Arte__

__Author \(s\): Christos Tsallis, Panagiotis Papageorgas, Dimitrios Piromalis y Radu Adrian Munteanu__

__Títle of paper: Application\-Wise Review of Machine Learning\-Based Predictive Maintenance: Trends, Challenges, and Future Directions__

__Journal: Applied Sciences__

__Volume \(issue\): Volumen 15, Fascículo \(Issue\) 9__

__pag – pag \(year\): 1 – 25 \(2025\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

1\. Contexto General y el Cambio de Paradigma en el Mantenimiento \(Introducción\)

En la introducción del manuscrito, los autores justifican la relevancia del mantenimiento predictivo \(PdM\) situándolo en el contexto de la __digitalización de la Industria 4\.0__\. Tradicionalmente, las plantas industriales han recurrido a estrategias reactivas \(*run\-to\-failure*\) o preventivas calendarizadas\. En su lugar, el PdM se propone como una alternativa proactiva basada en el monitoreo y análisis de señales físicas en tiempo real para optimizar la toma de decisiones y prolongar la vida útil de los activos\.

2\. Autores y Trabajos Clave del Estado del Arte

Para fundamentar científicamente su revisión sistemática, los autores de la fuente seleccionada analizan y describen los aportes y limitaciones de las siguientes investigaciones previas en su introducción:

- __Carvalho et al\. \(2019\) y Çinar et al\. \(2020\):__
	- __¿Qué hicieron?:__ Documentaron y sistematizaron la transición histórica de la industria desde los enfoques tradicionales de mantenimiento reactivo y preventivo hacia estrategias de mantenimiento predictivo \(PdM\) proactivas\.
	- __Descripción del autor:__ Describen que estas metodologías preliminares demostraron cómo el procesamiento de datos de operación en tiempo real permite optimizar los calendarios de reparación y alargar el tiempo de vida de la maquinaria\.
- __Liu et al\. \(2018\):__
	- __¿Qué hicieron?:__ Analizaron las bases de la Inteligencia Artificial para el diagnóstico de fallas específicas en maquinaria rotativa\.
	- __Descripción del autor:__ Describen que los enfoques previos de aprendizaje automático \(ML\) se dividen estructuralmente en supervisados \(efectivos para clasificar fallas y estimar vida útil remanente\) y no supervisados \(ideales para detectar anomalías cuando no se cuenta con datos históricos de falla etiquetados\)\.
- __Nacchia et al\. \(2021\):__
	- __¿Qué hicieron?:__ Mapearon sistemáticamente el avance de las técnicas de aprendizaje automático para el mantenimiento predictivo aplicadas exclusivamente al sector de la manufactura\.
	- __Descripción del autor:__ Identificaron un crecimiento sostenido en el uso de arquitecturas de aprendizaje profundo \(Deep Learning\), con especial énfasis en Redes Neuronales Convolucionales \(CNN\) y redes de Memoria de Largo y Corto Plazo \(LSTM\) por su alta capacidad para procesar series de tiempo secuenciales de sensores\.
- __Dalzochio et al\. \(2020\):__
	- __¿Qué hicieron?:__ Evaluaron de forma exhaustiva el estado del arte y los retos del razonamiento y el aprendizaje automático aplicados a la Industria 4\.0\.
	- __Descripción del autor:__ Describieron que el mayor obstáculo de los enfoques existentes radica en la escasez de datos históricos reales de fallas, los elevados costos asociados al etiquetado manual de la información y la carencia de conjuntos de datos estandarizados que permitan comparar objetivamente la efectividad de los modelos\.
- __Chen et al\. \(2023\):__
	- __¿Qué hicieron?:__ Investigaron los últimos avances de la tecnología de Gemelos Digitales \(*digital twins*\) para el mantenimiento predictivo industrial\.
	- __Descripción del autor:__ Destacaron que el uso del aprendizaje automático permite la sincronización en tiempo real entre los activos físicos de la planta y sus homólogos virtuales, facilitando la realización de simulaciones dinámicas y diagnósticos rápidos\. No obstante, exponen retos vigentes como la heterogeneidad de los flujos de datos y la elevada demanda computacional de estos entornos\.
- __Schwendemann et al\. \(2021\):__
	- __¿Qué hicieron?:__ Llevaron a cabo un estudio sobre el monitoreo de condición mediante aprendizaje automático aplicado a rodamientos en rectificadoras de precisión\.
	- __Descripción del autor:__ Comprobaron que acoplar algoritmos de ML con sensores reales eleva drásticamente la exactitud de los pronósticos de Vida Útil Remanente \(RUL\) y la clasificación de averías, señalando que el ruido de los sensores y la falta de datos abundantes son limitaciones persistentes en el campo de la manufactura\.
- __Theissler et al\. \(2021\):__
	- __¿Qué hicieron?:__ Exploraron la implementación práctica del mantenimiento predictivo en componentes mecánicos del sector automotriz, tales como baterías, sistemas de suspensión y motores\.
	- __Descripción del autor:__ Detallaron que, aunque los modelos supervisados tradicionales de Machine Learning entregan un diagnóstico preciso, el despliegue a gran escala de estas tecnologías automotrices se ve condicionado por problemas de privacidad de datos, restricciones de eficiencia de cómputo en vehículos y la falta de explicabilidad o transparencia de los modelos de Deep Learning\.
- __Fassi et al\. \(2024\):__
	- __¿Qué hicieron?:__ Estudiaron la transición de las estrategias de mantenimiento en convertidores de potencia para redes inteligentes y movilidad eléctrica\.
	- __Descripción del autor:__ Describen que los enfoques basados meramente en datos suelen carecer de coherencia física, por lo que destacan el desarrollo de Machine Learning informado por la física \(*physics\-informed ML*\) como una técnica híbrida para incorporar leyes físicas del componente en el modelo de IA y mejorar su confiabilidad\.
- __Hoffmann et al\. \(2020\):__
	- __¿Qué hicieron?:__ Desarrollaron un estudio que combina sensores avanzados \(como infrarrojos, vibración y descargas parciales\) con analítica inteligente de datos para el mantenimiento de aparamentas \(*switchgear*\) de media tensión\.
	- __Descripción del autor:__ Demostraron la utilidad de los modelos LSTM y CNN para robustecer el monitoreo de las instalaciones, pero señalaron como principales obstáculos la escalabilidad de estas arquitecturas y la complejidad de integrar múltiples modalidades de sensores físicos en tiempo real\.
- __Drakaki et al\. \(2022\):__
	- __¿Qué hicieron?:__ Elaboraron una recopilación del estado del arte enfocado en el uso de Deep Learning \(CNNs y autoencoders\) para el mantenimiento predictivo de motores de inducción\.
	- __Descripción del autor:__ Detallaron que el futuro desarrollo tecnológico en este campo radica en la combinación de modelos de IA con sistemas de control multiagente y tecnologías de gemelos digitales para lograr un monitoreo adaptativo autónomo\. Sin embargo, destacan la dificultad de lograr que modelos de IA calibrados en laboratorios controlados mantengan su precisión y generalicen de forma óptima en entornos dinámicos y ruidosos de la vida real\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

1\. Vacíos Metodológicos y Prácticos en el Estado del Arte

Los autores justifican la necesidad de realizar esta revisión sistemática debido a las brechas existentes que impiden conectar los desarrollos teóricos con la práctica industrial:

- __La barrera de los datos etiquetados:__ Los modelos de aprendizaje supervisado tradicionales dependen de datos históricos de fallas de alta calidad y debidamente anotados, lo cual es sumamente costoso, requiere mucho tiempo de recopilación y resulta completamente inviable en sectores industriales de alto riesgo donde las fallas son raras pero catastróficas\.
- __Dependencia de la extracción manual:__ Los métodos predictivos clásicos dependen de que un experto extraiga manualmente características de las señales físicas de los sensores, limitando el rendimiento automático de los algoritmos ante condiciones variables\.
- __Límites de los Gemelos Digitales y Modelos Híbridos:__ A pesar de ser tecnologías prometedoras, su adopción se encuentra limitada por la alta demanda de procesamiento computacional, la heterogeneidad de los datos industriales y la enorme dificultad de garantizar que modelos entrenados en laboratorios controlados se generalicen con éxito a las condiciones reales y dinámicas de producción\.

2\. Críticas Técnicas del Autor a Modelos Existentes

Los autores analizan las limitaciones operativas inherentes a cada una de las corrientes predictivas actuales:

- __Modelos Basados en Física Pura:__ Son criticados por ser __computacionalmente exhaustivos__ y requerir un tiempo de procesamiento inviable para análisis dinámicos de respuesta inmediata\.
- __Modelos Basados en Datos de Aprendizaje Profundo \(Deep Learning\):__ Aunque manejan con éxito series de tiempo ruidosas, los autores critican su __falta de interpretabilidad física o explicabilidad \("cajas negras"\)__, lo que impide que los operadores de planta confíen y entiendan las razones lógicas detrás de una orden de mantenimiento preventiva\.

3\. Crítica a la Evaluación de Resultados en Investigaciones Previas

Una de las críticas más rigurosas de la investigación se dirige a la __falta de profundidad crítica al reportar las métricas de rendimiento__ en la literatura científica:

- __El engaño del alto porcentaje de exactitud:__ Los autores señalan que es común encontrar artículos previos que presumen exactitudes superiores al noventa y cinco por ciento utilizando modelos de Random Forest o SVM, pero __sin revelar la proporción real entre datos normales y datos de falla__\. En conjuntos de datos altamente desequilibrados \(donde la maquinaria opera de forma sana el noventa y nueve por ciento del tiempo\), un clasificador básico que prediga siempre "estado sano" alcanzará una exactitud sobresaliente a pesar de ser incapaz de identificar fallas, lo que invalida el rigor del reporte\.
- __Opacidad en umbrales y omisión de matrices:__ Se critica que los estudios previos omiten sistemáticamente el uso de curvas estadísticas \(como curvas de área bajo la curva o AUC\) y de matrices de confusión, lo que hace imposible evaluar con precisión los falsos positivos y falsos negativos, impidiendo una planeación costo\-efectiva del mantenimiento\.

4\. Crítica a los Conjuntos de Datos de Referencia \(Benchmarking\)

- __Homogeneidad de los datos de prueba:__ Los autores señalan que las bases de datos de acceso público más comunes \(como CMAPSS, MIMII o SECOM\) representan una __diversidad extremadamente baja de tipos de maquinaria y sensores__\. Al entrenar algoritmos de Machine Learning con datos de un solo sensor o de una sola máquina, los sistemas experimentan un desplome en su rendimiento y fallan drásticamente al ser desplegados ante la complejidad y heterogeneidad física de una planta industrial real\.

# Descripción del aporte del autor		\(2 páginas\)

1\. El Problema Científico e Industrial Identificado

En el marco de la __Industria 4\.0__, las fábricas se enfrentan a un desafío crítico: la ineficiencia del mantenimiento clásico \(reactivo y preventivo calendarizado\), el cual genera altos costos y paradas imprevistas debido a la incapacidad de predecir el estado de salud real de los equipos\.

La adopción de tecnologías inteligentes alternativas de mantenimiento predictivo \(PdM\) se encuentra bloqueada en la actualidad por serias barreras metodológicas:

- La __escasez y elevado costo del etiquetado de datos__ de fallas reales en sectores de alto riesgo\.
- El severo __desequilibrio de clases__ en los sensores industriales \(donde la maquinaria opera de manera normal más del 99% del tiempo\)\.
- La __opacidad de los modelos de Deep Learning \("cajas negras"\)__, lo que desata desconfianza en los ingenieros de planta para autorizar costosas intervenciones preventivas\.
- La __falta de transferibilidad de los modelos__ calibrados en laboratorios controlados al ser desplegados en condiciones ruidosas y dinámicas del mundo real\.

2\. Descripción del Aporte del Autor

Para resolver de forma integral este cuello de botella, los autores no proponen un algoritmo aislado, sino que desarrollan una __Revisión Sistemática de la Literatura \(SLR\) aplicada__ basada en la metodología PRISMA 2020 para analizar 60 estudios de alto impacto \(2020–2024\), clasificando la sintonía metodológica en __7 sectores industriales clave__\.

A partir de los modelos que lograron dar exitosamente el salto a la producción real, los autores estructuran y aportan una __hoja de ruta de arquitectura tecnológica estandarizada y reutilizable__ para el despliegue del PdM físico:

1. __Pipeline Borde\-Nube:__ Adquisición interoperable de datos de sensores en tiempo real\.
2. __Procesamiento en Flujo:__ Uso de herramientas como Apache Kafka y Spark para la sincronización temporal de señales heterogéneas\.
3. __Contenedores de Machine Learning:__ Despliegue en microservicios para permitir reemplazos rápidos \(*hot swaps*\) y reentrenamientos automatizados ante el desgaste o deriva de datos \(*data drift*\)\.
4. __Capa de Explicabilidad \(XAI\):__ Uso de modelos de transparencia matemática \(como valores Shapley\) para ganar la confianza de los operarios\.
5. __Integración Directa con el CMMS:__ Automatización de la generación de órdenes de trabajo físicas tan pronto como el algoritmo predictivo detecte una anomalía inminente\.

3\. Impacto en la Empresa \(Nivel Micro\)

- __Reducción del Downtime:__ Permite planificar las paradas de mantenimiento con antelación, sincronizándolas con periodos o turnos no productivos\.
- __Ahorro de Costos:__ Disminuye los costos operativos hasta en un __trece por ciento__ al evitar sustituciones innecesarias de componentes sanos\.
- __Mejora de la Efectividad Global \(OEE\):__ Incrementa la efectividad global de los equipos en un __trece punto uno por ciento__ y reduce las tasas de falla totales de la maquinaria hasta en un __sesenta y dos punto cuatro por ciento__\.
- __Acceso para PyMEs \(SMEs\):__ Propone metodologías baratas basadas en la monitorización de bitácoras e indicaciones de estado de la máquina \(*machine status*\) sin requerir pesadas inversiones en instrumentación física adicional\.

4\. Impacto en la Sociedad y la Sostenibilidad \(Nivel Macro\)

- __Manufactura Verde y Eficiencia:__ Minimiza la huella de carbono y el desperdicio de componentes útiles desechados antes de tiempo, optimizando la eficiencia de energía en grandes infraestructuras y sistemas de climatización \(HVAC\)\.
- __Protección de Vidas y Seguridad:__ En sectores de alto impacto como el aeroespacial, el automotriz o el ferroviario, la precisión de las proyecciones de vida útil remanente \(RUL\) previene accidentes mortales y resguarda la seguridad del personal\.
- __Ciberresiliencia de Infraestructuras Críticas:__ Propone el uso de modelos avanzados de Deep Learning como una capa de defensa secundaria para detectar ataques cibernéticos \(denegación de servicio, repetición, etc\.\) que manipulen las señales de los sensores en plantas de agua o redes eléctricas inteligentes, salvaguardando el bienestar civil\.
- __Optimización de la Salud Pública:__ Permite un monitoreo predictivo automatizado sobre más de trece mil dispositivos y equipos médicos en hospitales públicos, reduciendo disrupciones y mejorando los niveles de atención de pacientes críticos\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

1\. Formulación de Preguntas de Investigación \(RQs\)

El proceso se inicia definiendo un conjunto de __cuatro preguntas de investigación__ que actúan como el núcleo conductor del estudio:

- __Pregunta Uno:__ Busca mapear las aplicaciones reales en la industria y las tendencias emergentes en el uso de Machine Learning para mantenimiento predictivo\.
- __Pregunta Dos:__ Explora qué algoritmos específicos son los más comunes, cómo se desempeñan según el sector industrial y qué métricas evalúan su rendimiento\.
- __Pregunta Tres:__ Identifica qué conjuntos de datos abiertos se utilizan como puntos de referencia en la literatura\.
- __Pregunta Cuatro:__ Detecta las barreras prácticas que impiden trasladar los modelos a la producción real y plantea direcciones futuras para solventarlas\.

2\. Estrategia de Búsqueda y Selección \(Metodología PRISMA 2020\)

Los autores aplican la directriz internacional __PRISMA 2020__ para blindar la transparencia y reproducibilidad de la revisión:

- __Base de datos seleccionada:__ Se eligió exclusivamente la plataforma de indexación __Scopus__, debido a su amplio volumen de publicaciones y la precisión de sus herramientas de mapeo de tendencias\.
- __Búsqueda e inclusión inicial:__ Se aplicó una cadena lógica de búsqueda combinando palabras clave de mantenimiento predictivo y Machine Learning en títulos, resúmenes y palabras clave\. Este filtro arrojó __cuatro mil quinientos un registros__\.
- __Filtros automáticos de depuración:__ Se refinó la muestra limitando los estudios a aquellos publicados entre los años __dos mil veinte y dos mil veinticuatro__, redactados en idioma inglés, pertenecientes a las áreas de ingeniería o ciencias de la computación, y clasificados estrictamente como artículos de revistas científicas o ponencias finales de congresos\. Esto redujo la base a __doscientos veintitrés registros__\.
- __Estratificación y exclusión manual:__ Para asegurar un nivel de calidad excelente, los autores ordenaron las publicaciones anuales por número de citas y extrajeron una proporción equivalente de trabajos de alta influencia para cada año de la muestra\. Tras aplicar de forma manual criterios de exclusión para descartar encuestas superficiales o estudios fuera de tema, se obtuvo la muestra final de __sesenta artículos estructurados__\.

3\. Evaluación de Riesgo de Sesgo \(Risk of Bias\)

Para asegurar que las conclusiones del estudio provengan únicamente de literatura con metodologías robustas, los autores evaluaron individualmente los sesenta artículos mediante una lista de control basada en PRISMA 2020:

- __Dominios evaluados:__ Se examinó la suficiencia del tamaño de muestra de datos, la claridad en la descripción matemática o algorítmica de la IA, la reproducibilidad de los experimentos, y la transparencia en la declaración de conflictos de interés\.
- __Método de calificación:__ Cada área se evaluó con una puntuación de tres niveles: un valor de dos puntos para riesgo bajo \(métodos robustos y claros\), un punto para riesgo moderado \(limitaciones menores\) y cero puntos para riesgo alto \(vacíos serios o datos ausentes\)\. Los estudios con puntuaciones acumuladas de siete o más puntos se catalogaron como de bajo riesgo\.
- __Resultado cuantitativo:__ Cincuenta y cinco artículos alcanzaron la clasificación de bajo riesgo de sesgo, y solo cinco presentaron un riesgo moderado \(principalmente por limitaciones de reproducibilidad de código\)\. Al no haber estudios con riesgo alto, se retuvieron los sesenta artículos\.

4\. Minería de Texto y Procesamiento de Lenguaje Natural

Una vez consolidados los sesenta estudios con alta confiabilidad científica, los autores aplicaron una metodología de minería de datos textuales:

- Se extrajeron los títulos, resúmenes y palabras clave de la muestra\.
- Se implementó un pipeline en __Python__ para procesar el lenguaje natural: se convirtió el texto a minúsculas, se eliminaron caracteres no alfabéticos, se filtraron conectores funcionales del idioma e indicaciones comunes irrelevantes, y se removieron palabras repetidas\.
- A partir de esto, se ejecutó un algoritmo de conteo de frecuencia de palabras y se representaron visualmente en una nube de términos, donde el tamaño proporcional de cada palabra expone su frecuencia estadística en el conjunto de estudios\.

5\. Taxonomía Sectorial y Modelo de Despliegue Físico

El resultado final que materializa el aporte de los autores consiste en:

- __La clasificación taxonómica en siete sectores industriales:__ Edificios/climatización, generación de energía, energía eólica, semiconductores, manufactura multisectorial, equipos industriales, y sistemas de transporte\.
- __El mapa de ruta para despliegue real:__ Basado en el análisis de los cuarenta estudios de la muestra que lograron salir del laboratorio, los autores sistematizaron una arquitectura común de cuatro capas para implementar mantenimiento predictivo en el mundo real física: una pasarela de datos del borde a la nube, contenedores de software para actualizar modelos ante derivas de datos, un módulo de explicabilidad visual para operarios y un enlace directo con el software de mantenimiento CMMS para crear órdenes de trabajo automáticas\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# 1\. ¿Cómo realiza el autor las pruebas? \(Metodología de "Prueba"\)

# Dado que este estudio es una revisión sistemática de literatura, el proceso de "prueba" de los autores consistió en un protocolo metodológico para evaluar la calidad y madurez de sesenta estudios científicos de alto impacto publicados entre dos mil veinte y dos mil veinticuatro\. Las fases de validación se estructuraron de la siguiente manera:

# Filtro Sistemático PRISMA: Partieron de una base de datos en Scopus con cuatro mil quinientos un registros, aplicando filtros lógicos de inclusión y exclusión \(año, idioma inglés, disciplinas de ingeniería y computación\) para reducirlos a doscientos veintitrés, y finalmente seleccionaron de forma manual sesenta artículos basándose en su relevancia científica\.

# Prueba de Riesgo de Sesgo \(Risk of Bias Check\): Para garantizar la credibilidad, cada uno de los sesenta artículos se sometió a una lista de control en cuatro dominios: representatividad de la muestra, claridad del análisis de aprendizaje automático, reproducibilidad metodológica y declaración de conflictos de interés\. Los artículos recibieron puntuaciones de cero a ocho\.

# Prueba de Minería de Texto en Python: Se procesaron títulos y palabras clave con un pipeline en Python para limpiar el texto y generar análisis de frecuencia de términos clave\.

# Auditoría de Madurez Operativa: Clasificaron los estudios según si sus modelos lograron salir del laboratorio: "Sí" \(desplegados físicamente en tiempo real\), "Parcial" \(análisis retrospectivo de datos de planta sin alertas vivas\) y "No" \(pruebas limitadas a simuladores o datos públicos\)\.

# 2\. Análisis de los Resultados Obtenidos por los Autores

# La auditoría y análisis de los sesenta estudios clave reveló resultados sumamente ilustrativos para la toma de decisiones industriales:

# Resultados de Calidad y Sesgo: Cincuenta y cinco de los estudios analizados presentaron un riesgo de sesgo bajo \(puntuación de siete u ocho sobre ocho\), y solo cinco mostraron un riesgo moderado \(debido a limitaciones para reproducir su código de programación\), validando que la literatura de la muestra es metodológicamente confiable\.

# Resultados del Despliegue Físico: Cuarenta estudios \(el sesenta y seis punto seis por ciento de la muestra\) lograron el despliegue físico real\. Estos proyectos exitosos transmitieron datos de sensores en vivo \(vibración, temperatura, presiones\), los procesaron de forma centralizada y levantaron órdenes de trabajo automatizadas de forma directa\.

# Rendimiento y Retorno Económico Demostrado: Las pruebas reales en las plantas documentaron eficiencias contundentes:

# *Sector Alimentario:* La combinación de sensores de bajo costo con algoritmos de árboles de decisión mejoró la efectividad global del equipo en un trece punto uno por ciento y redujo las tasas de falla totales de la maquinaria en un sesenta y dos punto cuatro por ciento\.

# *Sistemas Eléctricos:* El uso de máquinas de soporte vectorial aplicadas a dieciséis mil transformadores eléctricos redujo los costos operativos de mantenimiento en un trece por ciento, alcanzando precisiones mayores al noventa y cinco por ciento\.

# *Manufactura Láser y Madera:* Se reportaron precisiones de diagnóstico del noventa y siete punto tres por ciento en soldadores láser, y del noventa y ocho punto nueve por ciento en la estimación de vida útil en líneas de madera sin requerir de actualizaciones de hardware\.

# 3\. Descubrimientos y Críticas Metodológicas del Autor

# A partir del análisis de los resultados, los autores exponen dos fallas estadísticas críticas en la literatura de mantenimiento inteligente:

# El Engaño de la Alta Exactitud: Los autores advierten que es común encontrar artículos con precisiones superiores al noventa y cinco por ciento, pero que ocultan la proporción de fallas reales en los datos de prueba\. Dado que las fallas en la industria son eventos muy raros \(con una presencia inferior al uno por ciento\), un algoritmo que simplemente prediga de forma sistemática que la máquina está "sana" arrojará una exactitud sobresaliente en un conjunto de datos desbalanceado, a pesar de ser incapaz de detectar un daño real\.

# Omisión de Falsos Positivos y Negativos: Critican que las investigaciones científicas omiten de forma sistemática reportar matrices de confusión o curvas de área bajo la curva \(AUC\)\. Esta omisión impide a los ingenieros de planta evaluar el impacto financiero real causado por falsas alertas que detengan la producción innecesariamente, o por fallas omitidas que deriven en roturas catastróficas\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

1\. Métricas de Error Utilizadas en la Literatura de Mantenimiento Predictivo

A través del análisis sistemático de los sesenta artículos, los autores recopilan las métricas de evaluación de desempeño más comunes del estado del arte, clasificándolas según la tarea del algoritmo:

- __Para Clasificación \(Detección de Fallas y Anomalías\):__
	- __Exactitud \(*Accuracy*\):__ Empleada en __cuarenta y cinco estudios__, midiendo la porción general de aciertos\.
	- __Precisión \(*Precision*\):__ Utilizada en __veintiocho estudios__ para evaluar la tasa de falsas alarmas\.
	- __Sensibilidad \(*Recall*\):__ Usada en __veinticinco estudios__ para asegurar la captura de averías reales antes de que ocurran\.
	- __Puntuación F1 \(*F1\-Score*\):__ Implementada en __veinticuatro estudios__ como balance óptimo entre precisión y sensibilidad\.
	- __Área Bajo la Curva \(*AUC / ROC*\):__ Utilizada en __trece estudios__ para evaluar clasificadores bajo distintos umbrales de decisión\.
	- __Coeficiente de Correlación de Matthews \(MCC\):__ Registrada en solo __dos estudios__ para entornos de alta complejidad y desbalance de clases\.
- __Para Regresión \(Estimación de Vida Útil Remanente \- RUL\):__
	- __Error Absoluto Medio \(*MAE*\):__ Usado en __diez estudios__ para evaluar el error de tiempo restante lineal\.
	- __Raíz del Error Cuadrático Medio \(*RMSE*\):__ Usado en __ochenta estudios__ para castigar de forma drástica desviaciones grandes en el tiempo de vida proyectado\.
	- __R\-cuadrado, MSE y MAPE:__ Empleados en menos de cinco estudios cada uno\.

2\. Resultados Obtenidos y Comparación Tecnológica

Los resultados consolidados por los autores confirman de forma contundente que los modelos de __Machine Learning \(ML\) y Deep Learning \(DL\) logran un desempeño drásticamente superior__ frente a las estrategias clásicas reactivas o preventivas rígidas:

- __Manufactura de Metales y Procesamiento de Madera:__ En líneas de galvanizado continuo, autoencoders de redes LSTM lograron una __exactitud del noventa y siete punto tres por ciento__ para diagnosticar fallas en soldadores láser\. En maderas, un modelo basado en árboles de decisión analizando únicamente logs de eventos de la máquina \(*event logs*\) estimó el tiempo de falla con un __noventa y ocho punto nueve por ciento de exactitud__ sin requerir hardware adicional\.
- __Producción de Alimentos y Consumo:__ Algoritmos de Random Forest acoplados a microcontroladores baratos mejoraron la efectividad global del equipo \(OEE\) en un __trece punto uno por ciento__ y recortaron las fallas de la maquinaria en un __sesenta y dos punto cuatro por ciento__\.
- __Distribución Eléctrica e Hidroeléctricas:__ El uso de Máquinas de Soporte Vectorial \(SVM\) en dieciséis mil transformadores eléctricos redujo los costos de mantenimiento de la red en un __trece por ciento__ operando con una __exactitud superior al noventa y cinco por ciento__\. El diagnóstico térmico en hidroeléctricas mediante autoencoders LSTM alcanzó una __exactitud del noventa y nueve por ciento__\.

3\. Comentarios Críticos de la Evaluación

Lo que fue correcto e innovador:

- __Auditoría de Despliegue Físico:__ Es excelente que los autores clasificaran la madurez de los modelos en tres estados prácticos: los que lograron salir de simulación y están operando activamente en vivo en plantas \(40 artículos\), los parciales y los puramente teóricos\.
- __Denuncia al Abuso del "Accuracy":__ Los autores denuncian de forma muy acertada la mala práctica de la literatura de presumir exactitudes mayores al 95% omitiendo declarar el desbalance de datos\. Al operar en la realidad con fallas muy raras \(menos del 1% de los datos\), medir solo exactitud es un engaño estadístico que oculta una incapacidad real de detectar daños\.

Lo que se pudo haber mejorado u oportunidades de mejora:

- __Ausencia de Fórmulas y Explicación Matemática de las Métricas:__ Aunque el artículo es de nivel posgrado, __no incluye un cuadro con las fórmulas ni limitaciones analíticas intrínsecas de cada métrica__\. Carecer del desarrollo matemático de métricas avanzadas \(como el Coeficiente de Correlación de Matthews\) limita su valor instructivo para ingenieros que se adentran en el área\.
- __Omisión de Métricas Financieras y de Negocio:__ La gran crítica a los artículos de la muestra es la __ausencia de métricas de costo asimétrico__\. Un Falso Negativo \(no detectar un sobrecalentamiento destructivo\) cuesta miles de dólares en paradas de planta, mientras que un Falso Positivo \(revisar una máquina sana\) cuesta solo unos minutos de labor de un técnico\. Los autores debieron proponer metodologías para integrar funciones de pérdida financieras en el entrenamiento y evaluación de la IA\.
- __No Evaluar la Latencia de Inferencia Computacional:__ El artículo señala que los modelos complejos de Deep Learning y los Gemelos Digitales consumen altos recursos, pero __no recopila ni expone ninguna métrica del tiempo de cómputo, latencia de respuesta o consumo de memoria__ de los sesenta estudios analizados, lo que impide evaluar la viabilidad de procesar las alertas en hardware local \(computación en el borde\) en la planta industrial\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

1\. Críticas y Observaciones Científicas al Artículo

Al realizar una lectura minuciosa de la metodología propuesta por los autores, se pueden estructurar tres críticas principales:

- __Sesgo de Selección por Base de Datos Única:__ Los autores seleccionaron de manera exclusiva la base de datos __Scopus__ para recopilar los estudios científicos analizados\. Aunque Scopus destaca por su prestigio y cobertura exhaustiva, limitar una revisión sistemática de mantenimiento predictivo industrial a una sola base de datos genera un sesgo, pues excluye de forma automática patentes, estándares de consorcios internacionales y ponencias técnicas de alta aplicabilidad práctica registradas en repositorios alternativos como IEEE Xplore o Web of Science\.
- __Sesgo de Popularidad en los Criterios de Selección:__ Para depurar la muestra final a sesenta artículos, el método estratificado de los autores consistió en ordenar los estudios por su conteo de citas anuales para extraer una cantidad equivalente de trabajos altamente citados por año\. Este criterio introduce un __sesgo de popularidad__ que perjudica la detección de innovaciones recientes \(especialmente entre dos mil veintitrés y dos mil veinticuatro\) desarrolladas por pequeñas empresas o grupos emergentes, las cuales pueden ser sumamente innovadoras pero contar con pocas citas debido al corto tiempo transcurrido desde su publicación\.
- __Desconexión en el Análisis de Riesgo de Sesgo:__ Los autores diseñaron un checklist de cuatro dominios \(tamaño de muestra, claridad de la IA, reproducibilidad y conflictos de interés\) para evaluar de forma rigurosa la calidad de los artículos\. No obstante, existe una desconexión metodológica entre este checklist y el posterior análisis de despliegue en el mundo real\. Los autores __debieron incorporar criterios de viabilidad operativa__ \(tales como la latencia computacional, el costo del hardware local o la tolerancia a fallas de red\) directamente en su checklist de sesgo para que un estudio catalogado con "bajo riesgo" sea verdaderamente viable de implementar físicamente en una fábrica\.

2\. Aportes Constructivos al Artículo \(Nuestras Propuestas Originales\)

Para solventar estos vacíos y expandir la utilidad práctica de la investigación, se proponen los siguientes tres aportes:

Aporte A: Matriz de Evaluación de Madurez Tecnológica para Inteligencia Artificial \(AI\-TRL\)

- __Descripción:__ Se propone complementar la taxonomía del autor introduciendo una escala de madurez técnica que evalúe si el modelo de aprendizaje automático está listo para operar\. Esta calificaría las soluciones en cinco niveles: validación matemática teórica, prueba en banco de simulación, prueba física offline en laboratorio, despliegue en vivo pasivo \(emisión de alertas de prueba\) y automatización en tiempo real conectada a la planta\.
- __Justificación:__ Esto dota a los ingenieros de fábrica de una guía detallada sobre la dificultad práctica y los requisitos físicos antes de intentar reproducir cualquiera de los sesenta modelos analizados en el artículo\.

Aporte B: Esquema de Despliegue con Tolerancia Activa a Fallas en Sensores

- __Descripción:__ Diseñar una etapa metodológica previa de diagnóstico de instrumentos que utilice aprendizaje no supervisado para detectar, aislar y corregir de forma automática anomalías en los propios sensores físicos \(tales como descalibraciones o interferencia electromagnética\) antes de enviar las señales al modelo predictivo\.
- __Justificación:__ Los autores destacan que la vulnerabilidad y falta de seguridad de los datos provenientes de sensores industriales ante ruidos o amenazas informáticas sabotean el rendimiento de los sistemas de mantenimiento\. Este aporte asegura la resiliencia operativa y evita paradas de producción causadas por una simple lectura defectuosa de un sensor\.

Aporte C: Introducción de una Función de Pérdida Financiera Asimétrica

- __Descripción:__ Proponer el reemplazo de los errores estándar comúnmente utilizados en la literatura predictiva para el ajuste de pesos neuronales \(como la raíz del error cuadrático medio o el error absoluto medio\) por una función matemática que castigue los fallos según su costo económico real\.
- __Justificación:__ En la industria, un Falso Negativo \(no detectar un sobrecalentamiento destructivo\) cuesta miles de dólares en reparaciones de emergencia y paradas de línea\. Por el contrario, un Falso Positivo \(revisar preventivamente una máquina sana\) cuesta solo unos minutos de labor de un técnico\. Entrenar a la IA priorizando la minimización de las pérdidas financieras reales aumentará la confianza de la gerencia para autorizar el despliegue del sistema predictivo\.

