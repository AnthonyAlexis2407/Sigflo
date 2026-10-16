__Plantilla del Estado del Arte__

__Author \(s\): Yao Du and Dongliang Wang__

__Títle of paper: Machine learning\-based vehicle fault prediction algorithm__

__Journal: Proceedings of SPIE__

__Volume \(issue\): Vol\. 14118__

__pag – pag \(year\): 141180X\-1 – 141180X\-6 \(2025\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

Para el desarrollo de la investigación presentada en el artículo seleccionado, titulado __"Machine\-learning\-based vehicle fault prediction algorithm"__ escrito por __Yao Du y Dongliang Wang \(2025\)__, los autores estructuran un estado del arte detallado en su sección de "Trabajos Relacionados" \(*Related Work*\)\. En este apartado, recopilan y describen investigaciones previas que han aplicado algoritmos de aprendizaje automático \(*machine learning*\) e Internet de las Cosas \(IoT\) para abordar la predicción de fallas y el mantenimiento predictivo, especialmente en vehículos eléctricos y de nuevas energías\.

Los trabajos analizados por los autores se clasifican de acuerdo con sus enfoques metodológicos y áreas de aplicación técnica:

__1\. Modelos orientados a Vehículos de Nuevas Energías y Sistemas de Propulsión__

- __Tian et al\.:__ Propusieron un modelo de predicción de fallas para vehículos eléctricos basado en un __ensamble Bagging que utiliza LightGBM__ como clasificador base\. El objetivo principal de este trabajo fue solucionar el pobre rendimiento de clasificación y la baja tasa de recuperación \(*recall*\) provocados por el severo desbalance de clases en los datos de fallas de vehículos eléctricos\.
- __Liu y Huang:__ Desarrollaron un __modelo clasificador múltiple__ diseñado para detectar y predecir, con la mayor anticipación posible, el deterioro y los fallos en el sistema de enfriamiento del motor de tracción de vehículos de nueva energía\.
- __Li et al\.:__ Utilizaron un __algoritmo Bayesiano para optimizar los hiperparámetros de una red neuronal LSTM__\. Con este enfoque, resolvieron las dificultades de configuración de parámetros de las LSTM y mitigaron los problemas de falsas alarmas, logrando determinar una combinación óptima de hiperparámetros y proponiendo un método de predicción del voltaje de celdas de batería individuales para proyectar el comportamiento del voltaje de la batería de todo el vehículo\.
- __Gan et al\.:__ Diseñaron un __marco de trabajo basado en datos \(data\-driven\)__ para realizar diagnósticos de fallas a partir de características físicas múltiples, tales como variaciones de voltaje, corriente y temperatura, enfocándose específicamente en predecir la sobredescarga de baterías de iones de litio en vehículos eléctricos\.

__2\. Algoritmos de Clasificación y Gestión de Flotas Urbanas__

- __Biddle y Fallah:__ Desarrollaron un marco de detección de fallas basado en __Máquinas de Vectores de Soporte \(SVM\)__ combinado con una estrategia de clasificación multiclase\. Este sistema utiliza la telemetría y datos de los sensores del vehículo para identificar y predecir fallas específicas en los controladores, superando la dificultad que tienen los métodos tradicionales para manejar datos no lineales de alta dimensión\.
- __Shao et al\.:__ Implementaron un modelo \(basado en SVM y aplicado como caso de estudio en autobuses de Beijing\) que utiliza los __principales parámetros característicos que afectan al vehículo como indicadores de entrada__ para predecir de forma efectiva las fallas en autobuses de transporte público\.
- __Ye et al\.:__ Introdujeron estrategias de __predicción de fallas y gestión de salud \(PHM\)__ orientadas a reducir la tasa de averías de vehículos comerciales en las rutas principales de las ciudades, garantizando una operación urbana fluida y eficiente\.

__3\. Integración de Plataformas de Manufactura y Revisiones Sistemáticas__

- __Kathikeyan y Neelakrishnan:__ Diseñaron una plataforma integrada de __Gestión del Ciclo de Vida del Producto \(PLM\)__ que unifica sensores de IoT, tecnología de gemelos digitales \(*digital twins*\) y algoritmos de aprendizaje automático para dar soporte a un módulo de predicción de fallas y un sistema de asistencia para decisiones de mantenimiento predictivo\.
- __Zhang et al\.:__ Entrenaron modelos utilizando __datos reales de fallas__ para predecir averías en componentes críticos, aplicando específicamente un modelo de regresión múltiple sobre el sistema de frenado de vehículos de tránsito ferroviario\.
- __Jain et al\.:__ Realizaron una revisión sistemática de la literatura utilizando el __marco de trabajo PRISMA__ para analizar el crecimiento de las metodologías de aprendizaje automático aplicadas al mantenimiento predictivo y el diagnóstico de salud vehicular, señalando que a pesar del rápido crecimiento del sector, aún existe una falta de integración sistemática en estas tecnologías\.

__Vacíos de la Literatura Identificados por los Autores__

A través de este análisis del estado del arte, Yao Du y Dongliang Wang justifican su propia investigación señalando dos limitaciones críticas en los trabajos previos:

1. __Dificultad ante datos de alta dimensión:__ Los métodos de detección tradicionales no logran procesar de manera robusta datos dinámicos caracterizados por una fuerte no linealidad y alta dimensionalidad temporal\.
2. __Falta de balance y baja sensibilidad al fallo:__ Los modelos de la literatura suelen fallar al identificar muestras de fallas clave debido a la naturaleza desbalanceada de los datos vehiculares \(donde los fallos reales son muy escasos\), lo que resulta en tasas deficientes de recuperación \(*recall*\)\. Esto fundamenta su propuesta de un modelo basado en GBDT potenciado con SMOTE y técnicas de ventana deslizante temporal\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

__1\. Crítica implícita por fragmentación de soluciones__

Los autores señalan que las investigaciones previas atacan el problema de forma parcial, cada una enfocada en un componente o técnica aislada:

- Tian et al\. \[1\] con Bagging\+LightGBM, Liu y Huang \[2\] con clasificadores multi\-etapa para sistemas de enfriamiento, Li et al\. \[3\] optimizando LSTM vía Bayesian, Biddle y Fallah \[4\] con SVM, y Ye et al\. \[5\] con gestión de salud del vehículo\.

La crítica no es que estos métodos sean incorrectos, sino que __ninguno integra simultáneamente__ el manejo del desbalance de clases, la selección de características relevantes y la ingeniería temporal robusta —que son justamente los tres pilares que el propio artículo propone combinar\.

__2\. Crítica explícita a limitaciones técnicas puntuales__

El texto sí hace una crítica técnica directa en dos casos:

- Sobre LSTM: los autores afirman que Li et al\. \[3\] enfrentan *"el problema de dificultad en configurar los hiperparámetros de LSTM y el problema de falsas alarmas"*, lo cual justifica por qué el artículo opta por GBDT en lugar de redes recurrentes\. Esto se refuerza en los resultados, donde se indica que LSTM no logra capturar adecuadamente la dependencia cruzada\-temporal de las fallas vehiculares\.
- Sobre métodos tradicionales: se afirma que __"los métodos de detección de fallas tradicionales tienen dificultades para manejar datos no lineales de alta dimensionalidad"__, justificando la necesidad de un método de ensamble como GBDT\.

__3\. Vacío de integración sistemática \(motivación central\)__

La crítica más fuerte —y la verdadera motivación del paper— aparece cuando los autores señalan que *"los métodos de machine learning en el campo del mantenimiento predictivo \(PhM\) están creciendo rápidamente, pero carecen de integración sistemática"*, apoyándose en la revisión sistemática de Jain et al\. \[8\]\. Este vacío de __integración sistemática__ es el argumento clave que legitima su aporte: no se trata de inventar una técnica nueva, sino de combinar de forma coherente técnicas ya existentes \(SMOTE, información mutua, ventana deslizante, GBDT\) que otros autores han usado por separado\.

__4\. Justificación por el contexto del problema \(no solo por deficiencia ajena\)__

Además de la crítica a trabajos previos, los autores fundamentan su motivación en una característica intrínseca del problema: el fuerte desbalance de clases en los datos de falla de vehículos eléctricos, que "*causa que el modelo tienda a predecir la clase mayoritaria e ignore las muestras clave de fallo*"\. Esta es una justificación técnica objetiva del problema, no una crítica a otros autores, pero refuerza por qué las soluciones parciales anteriores \(que no abordan explícitamente el desbalance con técnicas como SMOTE\) resultan insuficientes\.

# Descripción del aporte del autor		\(2 páginas\)

__1\. El problema central identificado por el autor__

El punto de partida del artículo es un problema técnico\-operativo muy concreto del sector automotriz: __la baja precisión en la predicción de fallas vehiculares y la incapacidad de los modelos actuales para identificar correctamente las muestras críticas de falla__ \(los llamados "key fault samples"\)\. Los autores lo formulan explícitamente en el resumen: *"la precisión de la predicción de fallas es baja y la capacidad de identificar muestras clave de fallo es insuficiente"*\.

Este problema no es abstracto ni puramente académico; tiene raíces técnicas muy específicas que el artículo va desglosando a lo largo de la introducción y la sección de trabajos relacionados:

- __Alta dimensionalidad y no linealidad de los datos__: los vehículos modernos —especialmente los eléctricos y los de nueva energía— integran una gran cantidad de sensores y unidades de control que generan datos de operación con características complejas: alta dimensionalidad, fuerte no linealidad y dependencia temporal dinámica\.
- __Desbalance extremo de clases__: en condiciones reales de operación, el número de muestras que corresponden efectivamente a una falla es extremadamente pequeño comparado con las muestras de funcionamiento normal\. Esto provoca que los modelos de machine learning tiendan a "ignorar" las fallas y a predecir sistemáticamente la clase mayoritaria \(funcionamiento normal\), lo cual es precisamente el escenario más peligroso desde el punto de vista de seguridad y mantenimiento: el modelo falla justo en el caso que más importa detectar\.
- __Naturaleza temporal del fenómeno de falla__: una falla no ocurre de manera instantánea, sino que se gesta a través de un patrón de evolución en el tiempo \(por ejemplo, un aumento progresivo de la temperatura del refrigerante o una caída sostenida de la presión de aceite\)\. Los métodos tradicionales de clasificación, que tratan cada observación como independiente, no logran capturar esta dinámica temporal previa al fallo\.
- __Redundancia y ruido en las variables sensoriales__: no todas las variables recolectadas por el sistema OBD\-II tienen el mismo poder predictivo; usar todas las variables sin discriminación aumenta la complejidad del modelo y el riesgo de sobreajuste\.

Es importante notar que el autor no presenta esto como un problema nuevo o inédito, sino como un __problema conocido y documentado en la literatura__ \(citando explícitamente a Choudhary et al\. \[12\] sobre el estado del arte en diagnóstico de fallas de vehículos eléctricos\), pero que __sigue sin resolverse de forma integral__\. Este es el espacio que el artículo busca ocupar\.

__2\. Impacto del problema en la industria y en la sociedad__

Aunque el artículo es de naturaleza técnica y no dedica una sección extensa a discutir explícitamente las implicaciones sociales o económicas, sí deja entrever —tanto en la introducción como en la conclusión— la relevancia práctica del problema:

__a\) Impacto económico y operativo \(mantenimiento predictivo\)__

El artículo enmarca su aporte dentro del campo del __mantenimiento predictivo \(PhM, Predictive Health Management\)__, un área que los propios autores señalan que "está creciendo rápidamente, pero carece de integración sistemática" \(citando a Jain et al\. \[8\]\)\. La motivación de fondo es clara: si un sistema puede predecir con antelación \(en este caso, con un horizonte de 1000 km de conducción futura\) la probabilidad de que ocurra una falla funcional, esto permite:

- Pasar de un esquema de __mantenimiento reactivo o correctivo__ \(reparar después de que la falla ya ocurrió\) a un esquema de __mantenimiento preventivo/predictivo__, reduciendo tiempos de inactividad no planificados\.
- Reducir costos operativos, especialmente relevantes en flotas comerciales, vehículos de transporte urbano y vehículos de nueva energía \(eléctricos\), donde el costo de una falla en componentes críticos \(como el sistema de baterías o el motor de tracción\) puede ser muy elevado\.
- El propio texto lo menciona en la introducción como un problema de __"alta confiabilidad y bajo costo de operación y mantenimiento de automóviles, especialmente vehículos de nueva energía"__, lo cual sitúa el aporte directamente en el contexto de la transición hacia la electromovilidad, un sector en expansión donde la confiabilidad de las baterías y sistemas eléctricos es una preocupación central tanto para fabricantes como para usuarios\.

__b\) Impacto en seguridad vial__

Aunque no se desarrolla extensamente, hay una dimensión de seguridad implícita: los autores destacan que el __recall__ \(la capacidad de detectar efectivamente los casos reales de falla\) es la métrica más relevante desde el punto de vista de aplicación, precisamente porque __"es importante para la aplicación de alertas de fallo"__\. Un sistema con bajo recall implica fallas no detectadas a tiempo, lo cual en un vehículo en movimiento puede derivar en accidentes o averías en carretera, con consecuencias tanto para el conductor como para terceros\.

__c\) Impacto sectorial más amplio: hacia vehículos inteligentes__

El artículo se inscribe también dentro de una tendencia macro de la industria automotriz que los autores describen como el proceso de __"electrificación e inteligentización"__\. En este contexto, el aporte no es solo resolver un problema puntual de clasificación, sino contribuir a la infraestructura de software que sustenta los llamados "vehículos inteligentes" o sistemas de gestión de salud vehicular \(vehicle health management systems\), que serán un componente cada vez más estándar en la industria a medida que los vehículos generan más datos de sensores en tiempo real\.

__3\. El aporte concreto del autor frente a ese problema__

Frente a este problema \(multidimensional, no lineal, desbalanceado y temporal\), el aporte del autor no consiste en proponer un algoritmo de machine learning completamente nuevo, sino en construir una __arquitectura metodológica integrada__ que combina de manera coherente tres estrategias que, según revisan en la sección de trabajos relacionados, la literatura previa aplicaba de forma aislada o parcial\. El aporte puede describirse en tres niveles:

__3\.1 Aporte en ingeniería de características temporales \(sample construction\)__

El autor propone transformar el flujo continuo de datos de sensores OBD\-II —que por su naturaleza no puede alimentarse directamente a un modelo de machine learning convencional— en muestras estructuradas y etiquetadas mediante una __técnica de ventana deslizante \(sliding window\)__ de longitud fija \(50 pasos temporales consecutivos\), que se desplaza un paso a la vez generando fragmentos de secuencia superpuestos\. Cada ventana se etiqueta como positiva \(falla\) o negativa \(normal\) según si el vehículo presenta una falla real dentro de los 1000 km posteriores al final de la ventana\.

Este es, según demuestran los propios experimentos de ablación del artículo \(Tabla 2\), __el componente que más contribuye al desempeño del modelo__: al eliminar la ventana deslizante, el AUC cae de 89\.1% a 80\.7%, la caída más pronunciada de las tres técnicas evaluadas\. Esto valida empíricamente que la dimensión temporal del problema —es decir, cómo evoluciona el estado del vehículo antes de fallar— es el factor más determinante para una predicción confiable, más incluso que el balanceo de clases o la selección de variables\.

__3\.2 Aporte en manejo del desbalance de clases \(SMOTE\)__

Para abordar la escasez de muestras de falla, el autor aplica el algoritmo __SMOTE \(Synthetic Minority Over\-sampling Technique\)__, que genera sintéticamente nuevas muestras de la clase minoritaria interpolando entre una muestra real y uno de sus k\-vecinos más cercanos, según la fórmula:

El aporte aquí no es la técnica en sí \(SMOTE es un método bien establecido en la literatura\), sino su __aplicación específica al dominio del diagnóstico vehicular temporal__, combinada con las otras dos técnicas\. Los resultados de ablación muestran que remover SMOTE afecta principalmente al __recall__ \(cae de 79\.2% a 70\.5%\), confirmando que su función específica es evitar que el modelo ignore los casos de falla real, que es exactamente el problema que motivó su inclusión\.

__3\.3 Aporte en selección de características \(información mutua\)__

El tercer componente es un método de selección de variables basado en la __información mutua__ entre cada variable y la etiqueta de falla, calculada como:

Esto permite descartar variables redundantes o poco informativas, reduciendo la complejidad del modelo y el riesgo de sobreajuste\. El aporte práctico de este componente es doble: por un lado, mejora el desempeño \(sin selección de características, la exactitud cae de 85\.3% a 82\.4%\), y por otro, tiene un valor interpretativo importante, ya que permite identificar que la __temperatura del refrigerante y la presión de aceite__ son las variables más discriminativas para anticipar fallas —un hallazgo con valor de ingeniería directo para los equipos de mantenimiento, que podrían priorizar el monitoreo de estas dos variables específicas\.

__3\.4 Aporte en el modelo predictivo y su validación \(GBDT \+ optimización \+ validación temporal\)__

Sobre esta base de datos ya preprocesada, el autor construye un modelo de __Gradient Boosting Decision Trees \(GBDT\)__, cuya lógica aditiva se formaliza como:

Fm​\(x\)=Fm−1​\(x\)\+γm​hm​\(x\) 

Un aporte metodológico relevante —y no siempre considerado en trabajos similares— es el uso de __validación cruzada de series temporales \(time\-series cross\-validation\)__ durante la optimización de hiperparámetros \(tasa de aprendizaje y profundidad máxima del árbol mediante grid search\)\. Esto garantiza que los datos de validación sean siempre posteriores en el tiempo a los datos de entrenamiento, evitando la fuga de información futura \(data leakage\), un error metodológico común y grave en problemas de series temporales que invalidaría los resultados si no se controla adecuadamente\.

__4\. Validación empírica del aporte y su significancia práctica__

El aporte se valida con un conjunto de datos construido a partir de __registros reales de operación de 10,000 vehículos__, divididos en entrenamiento, validación y prueba en proporción 6:2:2 respetando el orden temporal\. Los resultados muestran que el modelo GBDT propuesto supera consistentemente a logistic regression, MLP y LSTM en las tres métricas evaluadas \(exactitud: 0\.853, recall: 0\.792, AUC: 0\.891\), con una mejora promedio del 17% sobre la regresión logística\.

Un dato particularmente relevante para el impacto práctico es que el modelo, según los propios autores, __"puede encontrar eficazmente fallas potenciales en más del 77\.4% de los casos"__, lo cual —afirman— *"forma un soporte técnico confiable para la implementación de mantenimiento preventivo, reduciendo sustancialmente los riesgos operativos debido a detecciones fallidas"*\. Esta es la conexión explícita que hace el propio artículo entre su aporte técnico y su impacto potencial en la operación real de flotas vehiculares\.

__5\. Limitaciones reconocidas por el propio autor__

Es relevante señalar, para una descripción completa del aporte, que los propios autores reconocen limitaciones que acotan el alcance real de su contribución: el modelo depende de la __calidad de los datos de sensores específicos__ utilizados, y __no se ha evaluado su capacidad de generalización__ a diferentes modelos de vehículos o estilos de conducción\. Esto sugiere que el aporte, aunque metodológicamente sólido y validado en un dataset amplio \(10,000 vehículos\), es todavía de naturaleza más bien __local/específica__ \(probablemente vinculada a un fabricante o flota particular\) más que un sistema universal de diagnóstico\. Los propios autores plantean como trabajo futuro la incorporación de técnicas de __transferencia de aprendizaje \(transfer learning\)__ para avanzar hacia un sistema de gestión de salud vehicular más universal y adaptativo, lo cual delimita honestamente el alcance actual de su contribución\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

__Visión general del proceso metodológico__

El autor no propone un único algoritmo aislado, sino un __pipeline secuencial de cinco etapas__ que transforma datos crudos de sensores en una predicción de probabilidad de falla\. Cada etapa resuelve un obstáculo específico identificado en el problema \(dimensionalidad, no linealidad, desbalance de clases y naturaleza temporal\), y el aporte final es precisamente la __integración coherente__ de estas etapas\. A continuación se describe el proceso paso a paso, con los métodos, modelos y fórmulas empleados en cada fase\.

__Etapa 1: Adquisición de datos \(OBD\-II\)__

El proceso inicia con la recolección de datos en tiempo real mediante el sistema de diagnóstico embebido __OBD\-II \(On\-Board Diagnostics II\)__, estándar de monitoreo continuo del estado operativo del vehículo\. Las variables recolectadas incluyen: velocidad del motor \(RPM\), temperatura del refrigerante, presión de aceite, velocidad del vehículo, valores de carga \(%\) y códigos de falla históricos o actuales\. Esto genera un flujo de datos de series temporales multidimensional y de alta frecuencia\.

El problema se define formalmente como una __tarea de predicción binaria probabilística sobre series temporales__: a partir del historial de operación de un vehículo, se busca estimar la probabilidad de que ocurra una falla funcional dentro de los próximos 1000 km de conducción\.

__Etapa 2: Ingeniería de características temporales \(sliding window\)__

Dado que los datos crudos son una secuencia continua no apta para modelos de ML convencionales, el autor aplica una __técnica de ventana deslizante \(sliding window\)__ de longitud fija de 50 pasos temporales consecutivos, que se desplaza un paso a la vez sobre toda la serie, generando fragmentos de secuencia superpuestos\. Cada fragmento \(ventana\) constituye una muestra independiente\.

El __etiquetado__ de cada muestra se determina consultando el registro real de kilometraje posterior al final de la ventana: si el vehículo presenta una falla dentro de los 1000 km siguientes, la muestra se etiqueta como positiva \(1\); en caso contrario, como negativa \(0\)\. Este proceso convierte la serie temporal cruda en un conjunto de muestras estructuradas y supervisadas\.

__Etapa 3: Preprocesamiento y selección de características__

Esta etapa contiene dos técnicas paralelas que atacan dos problemas distintos:

__a\) Balanceo de clases mediante SMOTE \(Synthetic Minority Over\-sampling Technique\)__

Debido a la escasez extrema de muestras de falla, se aplica SMOTE sobre el conjunto de entrenamiento\. Para cada muestra minoritaria xi​, se selecciona aleatoriamente una muestra de entre sus k vecinos más cercanos xzi​, y se genera una nueva muestra sintética en el espacio de características mediante:

donde  es un número aleatorio en el intervalo \[0,1\] que controla la fuerza de interpolación\. Este proceso se repite hasta que el número de muestras minoritarias se aproxima al de la clase mayoritaria\.

__b\) Selección de características mediante información mutua__

Para reducir redundancia y ruido, se cuantifica la dependencia no lineal entre cada variable original y la etiqueta de falla usando información mutua:

donde  es la variable de característica,  es la etiqueta de falla, y , ,  son las distribuciones marginales y conjunta\. Un valor más alto indica mayor dependencia estadística entre la característica y la falla\. Con base en el ranking de puntajes obtenidos, se selecciona el subconjunto de variables más relevante \(destacando temperatura del refrigerante y presión de aceite\)\.

__Etapa 4: Construcción y optimización del modelo GBDT__

El núcleo predictivo es un modelo de __Gradient Boosting Decision Trees \(GBDT\)__, un método de ensamble que entrena árboles de decisión de forma secuencial, donde cada nuevo árbol corrige los errores \(residuos\) del conjunto de árboles anterior\. El modelo aditivo se representa formalmente como:

donde  es el modelo ensamblado tras la iteración m,  es el árbol de decisión añadido en dicha ronda, y γm​ es su peso correspondiente\.

Para optimizar los hiperparámetros clave —principalmente la __tasa de aprendizaje__ \(controla la contribución de cada árbol\) y la __profundidad máxima del árbol__ \(limita la complejidad y evita sobreajuste\)— se emplea una estrategia de __búsqueda en grilla \(grid search\)__ combinada con __validación cruzada de series temporales \(time\-series cross\-validation\)__, que garantiza que los datos de validación sean siempre posteriores en el tiempo a los de entrenamiento, evitando así la fuga de información futura \(data leakage\)\.

__Etapa 5: Salida del modelo y evaluación__

El resultado final del modelo no es una clasificación binaria directa, sino un __valor de probabilidad continua__, que refleja el nivel de confianza de que el vehículo presente una falla dentro de los próximos 1000 km, dado el historial de la secuencia de entrada\.

El desempeño se evalúa mediante tres métricas complementarias:

- __Exactitud \(Accuracy\)__: proporción global de predicciones correctas\.
- __Recall__: proporción de fallas reales correctamente detectadas \(métrica crítica para alertas tempranas\)\.
- __AUC__: capacidad del modelo para discriminar entre muestras normales y de falla en distintos umbrales de decisión\.

__Validación del proceso mediante experimentos de ablación__

Para demostrar que cada etapa del pipeline aporta valor real \(y no solo el modelo GBDT por sí solo\), el autor realiza __experimentos de ablación__, comparando el modelo completo contra variantes que remueven progresivamente SMOTE, la selección de características y la ventana deslizante, confirmando cuantitativamente \(Tabla 2 del artículo\) que las tres técnicas son necesarias y que la ventana deslizante es la de mayor impacto individual\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# Enfoque general de la validación experimental

# Una vez construido el pipeline metodológico \(ventana deslizante \+ SMOTE \+ selección de características \+ GBDT optimizado\), el autor no se limita a presentar el modelo teóricamente, sino que diseña un plan de pruebas empíricas en tres frentes complementarios: \(1\) comparación de desempeño contra modelos alternativos, \(2\) análisis de importancia de características, y \(3\) experimentos de ablación\. Este diseño experimental busca responder tres preguntas distintas: ¿el modelo propuesto es mejor que otras alternativas?, ¿qué variables explican sus predicciones?, y ¿qué tan necesario es cada componente del pipeline?

# 1\. Construcción del conjunto de datos de prueba

# El autor construye el dataset a partir de registros reales de operación de 10,000 vehículos, capturados mediante el sistema OBD\-II embebido, incluyendo variables como velocidad del motor, temperatura del refrigerante, presión de aceite, velocidad del vehículo, valor de carga y código de falla\. Los datos se dividen en conjuntos de entrenamiento, validación y prueba en proporción 6:2:2, respetando estrictamente el orden temporal \(es decir, los datos de prueba corresponden a un período posterior a los de entrenamiento\), lo cual es coherente con el enfoque de validación cruzada temporal descrito en la metodología y evita la fuga de información futura\.

# Es relevante notar que las pruebas se replican sobre 12 datasets distintos \(probablemente subconjuntos o particiones del conjunto de 10,000 vehículos\), lo que permite evaluar la estabilidad y consistencia del modelo en distintos escenarios, en lugar de depender de una sola partición de prueba\.

# 2\. Prueba comparativa de modelos \(Sección 4\.1\)

# Diseño de la prueba: el autor compara cuatro modelos —regresión logística, MLP \(perceptrón multicapa\), LSTM y GBDT \(el modelo propuesto\)— evaluados sobre los 12 datasets, usando tres métricas: exactitud, recall y AUC\.

# Análisis de resultados:

# Exactitud \(Figura 1\): GBDT obtiene el mejor promedio \(0\.853\), seguido de LSTM \(0\.817\), MLP \(0\.786\) y regresión logística \(0\.729\)\. El autor destaca una mejora promedio del 17% de GBDT sobre el modelo base \(regresión logística\), y observa un patrón cíclico donde todos los modelos rinden mejor en los datasets 5 y 9, y peor en los datasets 6 y 10, atribuyendo esta fluctuación a diferencias inherentes en las características de cada dataset\.

# Recall \(Figura 2\): GBDT vuelve a liderar con un promedio de 0\.792, alcanzando valores de hasta 0\.805 y 0\.812 en los datasets 7 y 9\. El autor hace un análisis crítico interesante sobre LSTM: aunque su recall promedio \(0\.725\) es razonable, presenta alta fluctuación en el dataset 8, lo cual el autor interpreta como un posible signo de sobreajuste \(overfitting\)\. Esto muestra que el análisis no se limita a reportar promedios, sino que examina la variabilidad del desempeño como indicador de robustez\. Además, se destaca que GBDT mantiene una desviación estándar de apenas 0\.011, evidencia de alta consistencia entre datasets\.

# AUC \(Figura 3\): GBDT lidera nuevamente con un promedio de 0\.891, con un rango muy estrecho entre datasets \(0\.879–0\.902\), lo que refuerza la conclusión de consistencia\. El autor visualiza esto mediante una superficie 3D que muestra un "gradiente de desempeño" claro entre los cuatro modelos, con GBDT siempre en el nivel superior\. También se identifica que LSTM muestra una brecha de 3\.6 puntos porcentuales respecto a GBDT, lo cual el autor atribuye a que la complejidad de la dependencia cruzada\-temporal del problema supera la capacidad de captura de LSTM en este contexto específico — una conclusión interpretativa relevante, ya que contradice la intuición de que un modelo recurrente debería ser naturalmente superior en datos secuenciales\.

# 3\. Análisis de importancia de características \(Sección 4\.2\)

# Diseño de la prueba: se calcula la ganancia de información \(information gain\) durante la división de nodos dentro del modelo GBDT, para cuantificar la contribución relativa de 10 variables clave \(Figura 4\)\.

# Análisis de resultados: el autor identifica que la temperatura del refrigerante es la variable más discriminativa, con una barra de importancia 5\.13 veces más larga que la última variable del ranking, seguida por la presión de aceite\. Un hallazgo adicional relevante es que, aunque la frecuencia del código de falla ocupa apenas el quinto lugar, su contribución \(0\.098\) sigue siendo no despreciable, lo cual el autor interpreta como evidencia consistente con la práctica de ingeniería de que las fallas tienden a ser recurrentes \(fault recurrence\)\. Este análisis no solo valida el modelo, sino que aporta valor interpretativo práctico para los equipos de mantenimiento\.

# 4\. Experimento de ablación \(Sección 4\.3\)

# Diseño de la prueba: esta es la prueba más importante desde el punto de vista metodológico, porque permite aislar la contribución individual de cada componente del pipeline\. El autor compara el modelo completo contra tres variantes degradadas: sin SMOTE, sin selección de características, y sin ventana deslizante \(Tabla 2\)\.

# Análisis de resultados:

# Condición

# Exactitud

# Recall

# AUC

# Modelo completo

# 85\.3%

# 79\.2%

# 89\.1%

# Sin SMOTE

# 80\.1%

# 70\.5%

# 85\.0%

# Sin selección de características

# 82\.4%

# 75\.8%

# 86\.3%

# Sin ventana deslizante

# 75\.6%

# 65\.2%

# 80\.7%

# El autor interpreta cada caída de desempeño de forma específica y no genérica:

# Sin SMOTE, el recall cae más pronunciadamente \(de 79\.2% a 70\.5%\), confirmando que esta técnica es clave para mitigar el desbalance de clases y evitar que el modelo ignore los casos reales de falla\.

# Sin selección de características, la exactitud cae a 82\.4%, lo cual el autor usa como evidencia de que las variables redundantes introducen ruido y reducen la eficiencia del modelo\.

# Sin ventana deslizante, se observa la caída más severa en las tres métricas \(AUC de 89\.1% a 80\.7%\), lo que el autor destaca como la evidencia más contundente de que la ingeniería temporal es indispensable para capturar la evolución dinámica previa a una falla\.

# Conclusión del proceso de prueba

# El enfoque experimental del autor sigue una lógica incremental y comparativa: primero valida que el modelo propuesto supera a alternativas estándar \(regresión logística, MLP, LSTM\); luego interpreta *por qué* funciona bien mediante el análisis de importancia de variables; y finalmente demuestra, mediante ablación, que cada componente del pipeline es necesario y no redundante, siendo la ventana deslizante el de mayor impacto individual\. Este diseño de pruebas en capas permite al autor sostener su afirmación central: que el aporte no reside en un solo algoritmo, sino en la integración sistemática de las tres técnicas, cada una validada empíricamente por separado\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

__Métricas empleadas por el autor__

El autor selecciona tres métricas complementarias para evaluar el modelo GBDT propuesto:

- __Exactitud \(Accuracy\)__: proporción global de predicciones correctas\.
- __Recall__: proporción de casos reales de falla correctamente identificados por el modelo\.
- __AUC \(Area Under the Curve\)__: capacidad del modelo para discriminar entre muestras normales y de falla en distintos umbrales de decisión\.

__Resultados obtenidos__

El modelo GBDT propuesto obtiene: __exactitud = 0\.853, recall = 0\.792, AUC = 0\.891__, superando de forma consistente a los tres modelos de comparación en los 12 datasets evaluados:

__Modelo__

__Exactitud__

__Recall__

__AUC__

Regresión Logística

0\.729

0\.611

—

MLP

0\.786

0\.683

—

LSTM

0\.817

0\.725

—

__GBDT \(propuesto\)__

__0\.853__

__0\.792__

__0\.891__

Los autores reportan una __mejora promedio del 17% sobre la regresión logística__ en exactitud, y una desviación estándar de apenas __0\.011__ en el desempeño de GBDT entre datasets, lo cual respalda la afirmación de robustez y consistencia del modelo\. Además, en los experimentos de ablación se confirma que cada componente del pipeline \(SMOTE, selección de características, ventana deslizante\) contribuye de forma medible a estos resultados, siendo la ventana deslizante el factor de mayor impacto \(AUC cae a 80\.7% sin ella\)\.

__Comentario crítico__

__Aspectos correctos y bien justificados:__

- La elección de __recall__ como métrica central es acertada dado el contexto del problema: en mantenimiento predictivo, un falso negativo \(no detectar una falla real\) es mucho más costoso que un falso positivo, por lo que priorizar esta métrica está bien alineado con el objetivo de ingeniería\.
- El uso de __AUC__ es apropiado porque el modelo entrega una salida de probabilidad continua \(no una clasificación binaria directa\), y AUC evalúa precisamente la calidad de ese ranking probabilístico independientemente del umbral elegido\.
- La __validación cruzada temporal__ aplicada durante el grid search es metodológicamente correcta y evita el error común de fuga de información futura \(data leakage\) en series temporales, un aspecto que muchos trabajos similares no controlan\.

__Aspectos que se podrían haber reforzado:__

- El artículo __no reporta F1\-score__, lo cual resulta llamativo dado el fuerte desbalance de clases que el problema tiene por naturaleza\. En escenarios de clases desbalanceadas, exactitud puede ser engañosa \(un modelo que predice siempre "normal" tendría exactitud alta pero sería inútil\), y el F1\-score habría dado una visión más equilibrada entre precisión y recall\.
- Tampoco se reporta la __precisión \(precision\)__ de forma explícita, lo cual impide evaluar cuántas alertas de falla generadas por el modelo son realmente correctas \(falsos positivos\)\. En un sistema de alerta temprana, un exceso de falsos positivos también tiene costo operativo \(mantenimientos innecesarios\), y esta dimensión queda sin cuantificar\.
- No se presenta una __matriz de confusión__ ni el umbral de decisión usado para convertir la probabilidad continua en clasificación binaria \(fault/no fault\), lo cual sería relevante dado que el propio artículo destaca que la salida del modelo es probabilística\.
- Los resultados de AUC por dataset \(0\.879–0\.902\) se describen como una "brecha pequeña", pero el artículo no reporta __intervalos de confianza o pruebas de significancia estadística__ \(p\. ej\. test de Wilcoxon o t\-test pareado\) para confirmar que la diferencia entre GBDT y LSTM/MLP es estadísticamente significativa y no producto del azar en la partición de datos\.
- Respecto a la fórmula de información mutua \(Ecuación 2\), su uso es correcto para capturar dependencias no lineales, pero el artículo no explica cómo se manejaron las __variables continuas__ \(temperatura, presión, RPM\) para el cálculo de p\(x\), ya que la información mutua tal como está formulada asume variables discretas o discretizadas; esto sugiere que hubo una etapa de binning/discretización no documentada, lo cual es una omisión metodológica relevante\.

En síntesis, las métricas elegidas son adecuadas y coherentes con el objetivo del problema \(priorizar recall y AUC en un contexto de detección de fallas raras\), pero el conjunto de métricas reportadas es __incompleto__ para un problema con desbalance de clases tan pronunciado, y la ausencia de pruebas de significancia estadística limita la fuerza de la afirmación de superioridad frente a LSTM y MLP\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

__1\. Falta de transparencia y reproducibilidad de los datos__

El artículo menciona que el dataset proviene de __"registros reales de operación de 10,000 vehículos"__, pero no se especifica la fuente de estos datos \(¿fabricante específico?, ¿flota comercial?, ¿dataset público o privado?\), ni el período de recolección, ni el tipo de vehículos \(¿combustión, eléctricos, mixtos?\)\. Esto es una limitación relevante para la reproducibilidad científica: otro investigador no podría replicar el experimento ni verificar los resultados\. Llama la atención, además, que la Tabla 1 \(muestra de datos OBD\-II\) no distingue tipo de vehículo, y el artículo insiste en el contexto de "vehículos de nueva energía" sin aclarar si el dataset realmente corresponde a ese segmento\.

__2\. Inconsistencia entre la definición de la etiqueta y el diseño de la Tabla 1__

El artículo define la etiqueta de falla en función de un evento __futuro__ \(si el vehículo falla dentro de los próximos 1000 km después de la ventana de 50 pasos temporales\)\. Sin embargo, la Tabla 1 muestra una columna "Fault Code" con valores 0/1 asociados directamente a cada muestra puntual, lo cual sugiere una etiqueta __contemporánea__ \(código de falla presente en ese instante\), no una etiqueta prospectiva a 1000 km\. Esta discrepancia entre la metodología descrita \(etiquetado retrospectivo sobre ventanas\) y el ejemplo tabular presentado genera confusión sobre cómo se construyó realmente el dataset de entrenamiento\.

__3\. Ambigüedad sobre el origen de los "12 datasets"__

En la sección de resultados se habla de comparaciones sobre "12 datasets", pero nunca se explica si son 12 particiones del mismo conjunto de 10,000 vehículos, 12 flotas distintas, o 12 repeticiones experimentales con distintas semillas aleatorias\. Esta falta de claridad dificulta interpretar si la "consistencia" reportada \(baja desviación estándar\) refleja robustez real del modelo o simplemente que las particiones son muy similares entre sí\.

__4\. Comparación potencialmente injusta con LSTM__

El artículo concluye que LSTM "falla en mostrar su ventaja" en datos temporales, atribuyéndolo a la complejidad de la dependencia cruzada\-temporal\. Sin embargo, no se detalla si a LSTM se le aplicó el mismo pipeline de preprocesamiento \(SMOTE, selección de características vía información mutua\) que a GBDT, o si estas técnicas fueron diseñadas específicamente pensando en un modelo de árboles\. Es posible que LSTM se beneficiara de una arquitectura y preprocesamiento distintos \(por ejemplo, normalización específica, embeddings temporales, o su propia búsqueda de hiperparámetros con la misma rigurosidad que GBDT\), lo cual pondría en duda si la comparación es completamente equitativa\.

__5\. Ausencia de análisis de costo computacional__

Un aspecto relevante para la aplicabilidad industrial —y ausente en el artículo— es el __costo computacional__ de cada modelo: tiempo de entrenamiento, tiempo de inferencia y escalabilidad ante flotas de mayor tamaño\. Dado que el objetivo declarado es dar soporte a mantenimiento preventivo en tiempo real, esta es una omisión importante: un modelo con mejor AUC pero mucho más costoso de reentrenar periódicamente podría no ser viable operativamente frente a alternativas más livianas\.

__6\. Aporte propio: sugerencias de mejora metodológica__

Como aporte a la discusión del artículo, proponemos:

- __Incorporar F1\-score y curvas Precision\-Recall__, más informativas que Accuracy/AUC en contextos de fuerte desbalance de clases como este\.
- __Reportar pruebas de significancia estadística__ entre GBDT y los modelos comparados, para descartar que la diferencia observada se deba a variabilidad muestral\.
- __Explorar modelos híbridos__ \(por ejemplo, LSTM para extracción de representaciones temporales \+ GBDT como clasificador final\), en lugar de tratar ambos enfoques como mutuamente excluyentes, lo cual podría capturar tanto la dependencia temporal fina como la capacidad de generalización no lineal de los árboles de decisión\.
- __Validar la generalización entre flotas/modelos de vehículos distintos__ desde este mismo estudio \(los propios autores lo dejan como trabajo futuro\), mediante una prueba cruzada simple \(entrenar en una flota, probar en otra\), lo cual habría fortalecido considerablemente la evidencia de aplicabilidad real del sistema propuesto\.

