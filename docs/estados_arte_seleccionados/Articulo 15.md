__Plantilla del Estado del Arte__

__Author \(s\): Yating Yang y Muhammad Zahid Iqbal__

__Títle of paper: *Cost\-Optimised Machine Learning Model Comparison for Predictive Maintenance*__

__Journal: *Electronics*__

__Volume \(issue\): Volumen 14, Número \(Issue\) 12__

__pag – pag \(year\): Artículo/Página 2497 \(Año: 2025\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

En la sección introductoria y de fundamentos teóricos del artículo seleccionado, __"Cost\-Optimised Machine Learning Model Comparison for Predictive Maintenance"__, escrito por __Yating Yang y Muhammad Zahid Iqbal \(2025\)__, los autores estructuran una exhaustiva revisión del estado del arte\. En este apartado, recopilan y describen las metodologías desarrolladas por diversos investigadores para abordar el mantenimiento predictivo \(PdM\)\. Los autores clasifican estas contribuciones previas en tres grandes enfoques metodológicos, detallando quiénes y qué aportes realizaron en la literatura científica:

__1\. Enfoques Basados en el Conocimiento y Modelos Físicos__

- __Wang et al\. \(2004\), Xu et al\. \(2018\) y Cao et al\. \(2019\):__ Desarrollaron __enfoques basados en ontologías__\. Estas investigaciones formalizaron el contexto de los sistemas de diagnóstico definiendo relaciones jerárquicas complejas entre los componentes del vehículo y sus modos de falla\. Esto facilitó el intercambio de conocimiento, la inferencia lógica y su posterior reutilización en aplicaciones críticas como el diagnóstico marino y el monitoreo de activos industriales\.
- __Zonta et al\. \(2020\) y Ran et al\. \(2019\):__ Evaluaron los sistemas expertos basados en reglas y técnicas de modelado matemático\. Estos autores demostraron cómo las representaciones físicas de los procesos y el análisis de residuos permiten evaluar desviaciones entre el comportamiento esperado y el medido en tiempo real\. No obstante, evidenciaron que estos métodos tradicionales presentan serias restricciones en cuanto a su escalabilidad y adaptabilidad ante condiciones de operación altamente dinámicas\.

__2\. Enfoques Basados en Datos y Aprendizaje Automático \(ML y DL\)__

- __Ran et al\. \(2019\), Dalzochio et al\. \(2020\) y Giordano et al\. \(2022\):__ Demostraron el potencial de los algoritmos clásicos de aprendizaje automático \(*Random Forest*, *Decision Trees*, *Support Vector Machines* y *K\-Nearest Neighbours*\) para tareas de detección de fallas, diagnóstico de causa raíz y pronóstico de degradación de maquinaria industrial\.
- __Huang et al\. \(2019\):__ Propuso la implementación de __Auto\-Encoders \(AEs\)__ como una herramienta matemática eficaz para realizar la extracción de características físicas complejas y la reducción dimensional de telemetría masiva de sensores\.
- __Namuduri et al\. \(2020\):__ Introdujo el uso de __Redes Neuronales Convolucionales \(CNNs\)__ aplicadas a datos crudos de sensores para automatizar el aprendizaje jerárquico de características dinámicas, disminuyendo la dependencia del preprocesamiento manual de señales\.
- __Wang et al\. \(2020\):__ Desarrolló modelos basados en __Redes Neuronales Recurrentes \(RNN\)__, específicamente variantes LSTM \(*Long Short\-Term Memory*\), demostrando su superioridad para capturar y procesar de forma matemática las dependencias y relaciones temporales secuenciales en el historial de fallas\.

__3\. Enfoques Híbridos y Fusión Multimodal__

- __Huber et al\. \(2023\):__ Propuso e implementó el paradigma del __aprendizaje automático informado por la física \(*Physics\-informed ML*\)__\. Este enfoque híbrido logró integrar principios físicos y leyes de la ingeniería con modelos basados en datos, permitiendo obtener predicciones más confiables, generalizables y estables utilizando conjuntos de datos de entrenamiento considerablemente más pequeños\.
- __Kullu et al\. \(2022\) y Jimenez et al\. \(2020\):__ Desarrollaron estrategias de __fusión de sensores multimodal__\. Sus investigaciones unificaron flujos de datos diversos \(como análisis de vibraciones mecánicas e imágenes térmicas infrarrojas\) y combinaron modelos físicos del comportamiento del desgaste con algoritmos de aprendizaje profundo, logrando resolver problemas de escasez de datos e incrementando la robustez en diagnósticos complejos\.

__4\. Trabajos Relacionados con el Conjunto de Datos "SCANIA Component X"__

Dado que el artículo de Yang e Iqbal se centra en la predicción de fallas del Componente X de camiones pesados de SCANIA, los autores dedican un apartado crítico a analizar los únicos trabajos que han utilizado esta base de datos real y altamente desbalanceada:

- __Parton et al\. \(2024\):__ Exploraron el uso de __Redes Neuronales de Grafos \(GNNs\)__ y algoritmos ROCKET\. Su enfoque basado en GNNs logró capturar relaciones temporales dinámicas complejas, alcanzando un costo de misclasificación de 40,109 unidades monetarias\. Sin embargo, su trabajo identificó que la presencia masiva de datos faltantes y el severo desbalance de clases limitaban seriamente la confiabilidad operativa del modelo\.
- __Carpentier et al\. \(2024\):__ Compararon de forma sistemática modelos de clasificación, regresión y análisis de supervivencia para el mantenimiento predictivo\. Estos autores descubrieron que los modelos de supervivencia superaban inicialmente a los demás enfoques, pero tendían a sobreestimar los tiempos de falla en etapas avanzadas de desgaste\. Además, demostraron que integrar las especificaciones físicas de los camiones degradaba el rendimiento de algoritmos basados en SVM \(elevando su costo promedio de 11\.38 a 14\.02\), concluyendo que los modelos genéricos no son transferibles y justificando la necesidad de diseñar marcos de evaluación altamente sensibles al costo financiero real\.
- __Zhong y Wang \(2024\):__ Desarrollaron e implementaron modelos avanzados de aprendizaje profundo \(*Deep Learning*\) enfocados exclusivamente en predecir fallas inminentes en el Componente X de la flota de camiones de servicio pesado de la empresa SCANIA\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

La motivación de los autores __Yating Yang y Muhammad Zahid Iqbal \(2025\)__ para proponer un nuevo marco de mantenimiento predictivo \(PdM\) sensible al costo se fundamenta en una crítica constructiva a las limitaciones metodológicas, de datos y de evaluación presentes en la literatura científica actual\. Sus argumentos se dividen en los siguientes puntos críticos:

__1\. Crítica a las Métricas de Evaluación Tradicionales__

La crítica más importante de los autores se dirige al uso generalizado de métricas clásicas de clasificación, como la __exactitud \(*accuracy*\)__ y la __puntuación F1 \(*F1\-score*\)__, en los modelos de mantenimiento de la literatura\. Sostienen que estas métricas son __insuficientes e incapaces de reflejar las consecuencias financieras reales__ en entornos industriales de alta responsabilidad\.

En la industria pesada, los errores de clasificación tienen un impacto asimétrico: omitir una falla inminente \(falso negativo\) puede ocasionar una parada imprevista del camión extremadamente costosa o riesgos graves para la seguridad, mientras que enviar un camión sano a revisión \(falso positivo\) incurre en un gasto menor\. Al tratar todos los errores por igual, las métricas genéricas sesgan los modelos en conjuntos de datos desbalanceados, lo que justifica la propuesta de una __métrica de evaluación optimizada y personalizada basada en costos financieros reales__\.

__2\. Limitaciones de los Enfoques Convencionales \(Físicos, de Reglas e Híbridos\)__

- __Enfoques basados en el conocimiento \(Ontologías y Reglas\):__ Los autores señalan que, a pesar de su interpretabilidad, estos sistemas tradicionales presentan __graves restricciones de escalabilidad, una dependencia absoluta de expertos técnicos y una nula capacidad de adaptación__ ante las dinámicas operativas inestables del mundo real\.
- __Enfoques Híbridos y Fusión Multimodal:__ Aunque reconocen que la combinación de principios físicos y datos mejora la generalización, critican que estos modelos __demandan demasiada experiencia técnica y recursos computacionales masivos__, lo que limita su viabilidad de implementación práctica para las empresas\.

__3\. Crítica al Uso de Datos Sintéticos__

Los autores señalan que las estrictas políticas de confidencialidad de los fabricantes de equipo original \(OEM\) han limitado históricamente el acceso a datos reales de mantenimiento, forzando a la academia a depender de conjuntos de datos simulados \(como el dataset C\-MAPSS de la NASA\)\. Critican que estos datos sintéticos __carecen de la complejidad multivariante, el ruido y los desafíos de desbalance propios de los escenarios operativos del mundo real__, mermando la validez práctica de los algoritmos entrenados con ellos\.

__4\. Vacíos en Investigaciones Previas sobre el Dataset SCANIA__

Al analizar las pocas investigaciones existentes sobre el dataset real de SCANIA, los autores identifican brechas específicas que motivan su estudio:

- __Crítica a Parton et al\. \(2024\):__ Implementaron Redes Neuronales de Grafos \(GNN\) complejas; sin embargo, los autores señalan que __su confiabilidad operativa se vio afectada__ al no mitigar adecuadamente el desbalance extremo de clases y los datos faltantes en la telemetría\.
- __Crítica a Carpentier et al\. \(2024\):__ Aunque compararon modelos de supervivencia y clasificación, descubrieron que los modelos genéricos no son transferibles y que agregar las especificaciones físicas de los camiones de forma ingenua degradaba la precisión de los modelos tradicionales\. Esto demostró la necesidad latente de un __marco de trabajo unificado que maneje rigurosamente el desbalance mediante preprocesamiento y ensamble de modelos clásicos de alta interpretabilidad__\.

# Descripción del aporte del autor		\(2 páginas\)

__1\. Definición y Contextualización de la Problemática__

En el panorama industrial contemporáneo, el mantenimiento de activos mecánicos representa uno de los pilares más determinantes de los costos de producción\. A lo largo de las últimas décadas, las estrategias de mantenimiento han experimentado una evolución trascendental, transitando desde enfoques puramente reactivos \(reparar los equipos únicamente tras la ocurrencia de una falla\) y métodos preventivos rígidos \(basados en calendarios o intervalos fijos de tiempo\), hacia el mantenimiento predictivo \(PdM\)\. Este último aprovecha la integración de tecnologías de Internet de las Cosas \(IoT\), el análisis de macrodatos \(*big data*\) y los algoritmos de aprendizaje automático \(*machine learning*\) para predecir anomalías operativas y fallas de los componentes antes de que estas sucedan\.

Sin embargo, los autores __Yating Yang y Muhammad Zahid Iqbal \(2025\)__ exponen en su estudio que la implementación práctica y confiable del mantenimiento predictivo en condiciones industriales reales enfrenta dos desafíos estructurales no resueltos por la literatura clásica:

- __El desbalance extremo de clases en datos del mundo real:__ A diferencia de los entornos de laboratorio o los conjuntos de datos sintéticos, los datos industriales reales son masivamente imbalanced\. Los camiones o maquinarias operan de manera normal la inmensa mayoría de su vida útil, lo que significa que los eventos de falla reales representan apenas una fracción minúscula de las observaciones telemétricas registradas por los sensores\. Cuando los algoritmos supervisados se entrenan directamente sobre estos datos, tienden a priorizar de forma sesgada la clase mayoritaria \(no falla\) para maximizar la métrica de exactitud global, mostrando una sensibilidad o recuperación \(*recall*\) sumamente deficiente ante las clases de fallas inminentes\.
- __La asimetría financiera en las consecuencias del error:__ En aplicaciones industriales de alta responsabilidad, los errores de predicción no tienen las mismas consecuencias ni los mismos costos monetarios\. Un error de tipo falso negativo \(omitir una falla real y no alertar a tiempo\) provoca una parada imprevista del vehículo en carretera, daños mecánicos secundarios graves, costos elevados de remolque, retrasos logísticos e incluso graves riesgos para la seguridad de las personas\. Por el contrario, un error de tipo falso positivo \(alertar erróneamente sobre una falla inexistente\) solo incurre en una inspección preventiva menor o en el reemplazo prematuro del componente, un costo financiero significativamente menor\. Las métricas tradicionales de evaluación de aprendizaje automático, como la exactitud \(*accuracy*\) o la puntuación F1 \(*F1\-score*\), tratan todas las clasificaciones erróneas con el mismo peso matemático, lo que las hace ineficaces e insuficientes para guiar decisiones comerciales estratégicas en la industria pesada\.

A esta doble problemática se suma la __brecha en la investigación provocada por la confidencialidad de datos__\. Debido a políticas comerciales muy estrictas, los fabricantes de equipo original \(OEM\) raramente publican datos de sensores de flotas reales, obligando a los investigadores a depender de conjuntos de datos simulados \(como el dataset C\-MAPSS de la NASA\) que omiten el ruido, las variables faltantes y la complejidad ambiental de la operación diaria en carretera\. El uso del conjunto de datos multivariados del __Componente X de los camiones pesados de SCANIA__ constituye, por tanto, una oportunidad única para abordar estos problemas reales en un contexto de alta complejidad\.

__2\. Impacto de la Problemática en la Empresa y en la Sociedad__

- __Impacto Financiero y Operativo en la Empresa:__ Para las empresas operadoras de flotas de transporte pesado y las compañías de logística, la falta de un sistema predictivo optimizado para costos financieros se traduce en pérdidas millonarias y en una pérdida severa de competitividad operativa\. El mantenimiento ineficiente incrementa sustancialmente el costo total de propiedad \(TCO\) de los camiones\. Si la empresa depende de un enfoque reactivo, sufre de costosas paradas imprevistas \(*downtime*\) que detienen las operaciones comerciales\. La asimetría del costo queda claramente evidenciada al examinar la __matriz de costos de misclasificación de SCANIA__\. Si el sistema predice que un vehículo está en la clase 0 \(saludable, sin requerir intervención inmediata\) cuando en realidad se encuentra en la clase 4 \(falla inminente en un intervalo de 0 a 6 pasos de tiempo\), la empresa incurre en una penalización masiva de __500 unidades monetarias__ debido al colapso del camión en carretera\. En contraste, si un vehículo saludable \(clase 0\) es enviado por error al taller preventivo bajo la predicción de una falla de clase 4, el costo es de apenas __10 unidades monetarias__\. Ignorar esta brecha financiera masiva de 50 a 1 al evaluar y sintonizar los algoritmos de inteligencia artificial genera modelos que, a pesar de reportar altos porcentajes de exactitud teórica, resultan económicamente inviables y destructivos al ser desplegados en operaciones reales\.
- __Impacto en la Cadena de Suministro y Dimensión Social:__ La sociedad moderna depende de la puntualidad, estabilidad y fluidez de las flotas de transporte de carga pesada para el abastecimiento de bienes esenciales, alimentos, medicamentos e insumos industriales\. Las fallas mecánicas catastróficas de camiones de carga provocan paradas imprevistas que interrumpen de forma directa las cadenas de suministro, generando desabastecimiento, retrasos en la entrega de mercancías críticas y pérdidas colaterales en múltiples sectores económicos\.
- __Seguridad Vial y Riesgos Humanos:__ Desde una perspectiva de bienestar social, un fallo mecánico repentino en un componente crítico de un camión de servicio pesado \(como sistemas de transmisión, frenado o motorización\) mientras se desplaza a altas velocidades en autopistas públicas representa una amenaza directa para la vida humana\. Los accidentes que involucran vehículos de carga pesada suelen tener consecuencias devastadoras para los conductores y terceros, por lo que la detección oportuna de anomalías mecánicas trasciende el beneficio corporativo y se convierte en una prioridad de seguridad vial y salud pública\.
- __Sostenibilidad y Medio Ambiente:__ Un motor o componente vehicular que opera con un desgaste severo o sin mantenimiento optimizado consume combustible de manera ineficiente y eleva de forma descontrolada las emisiones de gases de efecto invernadero y partículas contaminantes hacia la atmósfera\. Al implementar un marco predictivo robusto, se garantiza que los camiones operen siempre en condiciones físicas óptimas, impulsando una movilidad de carga pesada sostenible que mitiga el impacto ambiental del sector transporte\.

__3\. El Aporte Metodológico y Tecnológico del Autor__

Para resolver estos desafíos críticos, __Yang e Iqbal \(2025\)__ desarrollan y validan un __marco de trabajo predictivo integral, robusto y optimizado sensible al costo financiero real de misclasificación__\. El aporte de los autores se desglosa en los siguientes componentes metodológicos innovadores:

__A\. Procesamiento y Extracción Temporal Multiescala \(Sliding Windows\)__

Para capturar de forma matemática la progresión del desgaste físico del Componente X en los camiones de SCANIA, los autores diseñan un pipeline de preprocesamiento de series temporales multivariadas utilizando la biblioteca *tsfresh*\. En lugar de evaluar únicamente instantáneas estáticas aisladas, los autores implementan un enfoque de __ventanas deslizantes de múltiples longitudes \(4, 8, 16, 32 y 48 pasos de tiempo\)__ con un desfase de 4 pasos para reducir la redundancia y la carga computacional\. Esto permite que los modelos capturen dependencias temporales y patrones graduales de degradación a lo largo de diversas escalas de tiempo antes del evento de falla\.

__B\. Reducción Rigurosa de la Multidimensionalidad__

El conjunto de datos original contenía 105 sensores y variables operacionales de la flota\. Para limpiar la información y evitar el sobreajuste, los autores implementaron un proceso en dos etapas: primero, un análisis de correlación que eliminó las variables altamente correlacionadas con un umbral superior a __0\.90__, reduciendo la dimensión a 51 variables únicas\. Segundo, entrenaron un modelo *Random Forest* de línea base para evaluar la importancia de las características extraídas y seleccionaron el subconjunto de las __100 características más discriminativas__ para la fase final de modelado\.

__C\. Evaluación Crítica de Estrategias de Mitigación de Desbalance__

Aportando claridad a un debate recurrente en la ciencia de datos aplicada, los autores compararon sistemáticamente tres métodos para manejar el desbalance de clases:

1. __Submuestreo \(*Downsampling*\) de la clase mayoritaria:__ Reduciendo aleatoriamente la clase saludable \(clase 0\) para que coincida con el volumen acumulado de las clases de falla\.
2. __Downsampling combinado con SMOTETomek:__ Una técnica híbrida compleja que combina el sobremuestreo sintético de minorías mediante SMOTE con la limpieza de fronteras difusas usando enlaces de Tomek\.
3. __Esquema de pesos manuales de clase \(*Class Weighting*\):__ Penalizando el error en los modelos proporcionalmente a la gravedad de cada clase mediante la proporción \{0: 1, 1: 10, 2: 20, 3: 30, 4: 40\}\.

El estudio aporta un hallazgo empírico clave: __el simple submuestreo de la clase mayoritaria demostró ser sustancialmente más eficaz y eficiente que el enfoque SMOTETomek__\. Los autores demuestran que, en datos telemétricos reales de alta dimensión, SMOTETomek introduce ruido sintético dañino y distorsiona la geometría original de la distribución, degradando severamente el rendimiento y aumentando los costos de misclasificación de los clasificadores más complejos como SVM y Random Forest\.

__D\. Integración de una Métrica Personalizada de Costos en la Sintonización__

En lugar de emplear funciones de evaluación tradicionales en el proceso de búsqueda en cuadrícula \(*GridSearchCV*\), los autores __reemplazan estas métricas genéricas por una función de costo personalizada basada en la matriz de penalización real de SCANIA__\. Esta métrica evalúa las predicciones agregándolas a nivel del estado de salud final del vehículo \(último paso de tiempo registrado\)\. Esto fuerza al optimizador a seleccionar hiperparámetros que minimicen directamente el impacto financiero acumulado de los errores en la flota, en lugar de optimizar porcentajes de exactitud que ocultan el colapso financiero de omitir fallas\.

__E\. Diseño y Validación de un Ensamble por Votación \(Voting Classifier\)__

Tras comparar exhaustivamente siete algoritmos bajo hiperparámetros óptimos \(Support Vector Machine, Random Forest, Decision Tree, KNN, Multi\-Layer Perceptron, XGBoost y LightGBM\), los autores identifican que los mejores modelos individuales bajo submuestreo fueron __Random Forest \(RF\)__ y __Support Vector Machine \(SVM\)__, alcanzando una exactitud de 0\.97 y un costo de misclasificación promedio por vehículo de __8\.59__ y __8\.69__, respectivamente\.

Para superar las limitaciones individuales, el aporte definitivo de los autores consiste en el desarrollo de un __modelo de ensamble basado en un clasificador de votación por mayoría \(*hard\-voting*\)__ que unifica las fortalezas complementarias de SVM, Random Forest y XGBoost\. Los resultados de las pruebas confirman que este ensamble optimizado sensible al costo logra:

- Mejorar significativamente el *recall* y la cobertura sobre las clases de falla minoritarias críticas \(clases 1 a 4\) en comparación con los clasificadores individuales, que tendían a sesgarse hacia la clase 0\.
- Registrar el costo total de misclasificación más bajo de todo el estudio \(__41,600 unidades monetarias__\) y el menor costo promedio por vehículo \(__8\.37 unidades__\)\.
- Superar con solidez la línea base teórica de predecir siempre clase 0 \(costo de 8\.62\) o predecir siempre clase 4 \(costo de 9\.88\)\.

Este marco demuestra científicamente que el uso de modelos tradicionales de machine learning de baja complejidad computacional y alta interpretabilidad, al ser acoplados de forma correcta con un preprocesamiento de submuestreo y una optimización dirigida por el costo, __logran un rendimiento financiero equivalente o superior al de arquitecturas de aprendizaje profundo complejas \(como LSTM o CNN\), reduciendo significativamente la demanda de recursos de cómputo y facilitando su despliegue industrial real__\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

Para estructurar el marco de mantenimiento predictivo \(PdM\) optimizado para costos financieros, los autores __Yating Yang y Muhammad Zahid Iqbal \(2025\)__ desarrollan un proceso secuencial y riguroso de ingeniería de datos y modelado supervisado utilizando el conjunto de datos multivariados del __Componente X de SCANIA__12\.

__1\. Preparación y Acondicionamiento de Datos \(Data Preprocessing\)__

El proceso inicia con la unificación y limpieza de la telemetría recolectada de la flota de camiones34:

- __Fusión de Tablas \(Data Merge\):__ Se consolidan los datos de las lecturas operacionales de los sensores \(operational\_readouts\) con los registros de reparación de los vehículos \(tte o labels\)4\.
- __Imputación de Valores Faltantes:__ Se aplica __interpolación lineal__ utilizando los puntos de datos adyacentes de la serie temporal de cada vehículo4\. Para los vacíos persistentes después de la interpolación, se emplea el método de __llenado hacia adelante \(forward filling\)__ para propagar los últimos valores conocidos en el tiempo4\.
- __Conversión Incremental:__ Los contadores numéricos acumulativos por diseño de SCANIA se transforman matemáticamente en valores incrementales para analizar la degradación en intervalos discretos de tiempo5\.
- __Exclusión de Datos de Control:__ Para los camiones que nunca sufrieron reparaciones durante el estudio, se eliminan sistemáticamente sus últimos 48 pasos de tiempo para evitar falsas correlaciones cerca del final del periodo de análisis5\.

__2\. Reducción de Dimensionalidad e Ingeniería de Características Temporales__

Dada la alta complejidad y redundancia del dataset, se ejecuta un proceso en tres etapas para extraer las variables más informativas67:

- __Filtro de Correlación:__ Se evalúa una matriz de correlación eliminando aquellas variables altamente correlacionadas que superan un umbral de coeficiente $r > 0\.90$, reduciendo las variables de sensores de 105 a __51 características únicas__6\.
- __Extracción de Características por Ventana Deslizante:__ Utilizando la biblioteca *tsfresh*, se transforman las series de tiempo en un formato tabular estructurado6\. Se generan ventanas deslizantes secuenciales de longitudes de __4, 8, 16, 32 y 48 pasos de tiempo__6\. Cada nueva ventana se desplaza con un desfase \(*offset*\) de __4 pasos__ para minimizar el solapamiento y mitigar el costo computacional8\.
- __Clasificación de Importancia:__ Tras consolidar los conjuntos de datos, se entrena un modelo *Random Forest* básico para medir la importancia relativa de los nuevos atributos, seleccionando únicamente el subconjunto de las __100 características más discriminativas__ para el modelado definitivo7\.

__3\. Mitigación de Desbalance de Clases__

Los autores prueban y comparan sistemáticamente tres métodos para manejar la severa asimetría del conjunto de datos79:

1. __Submuestreo aleatorio \(downsampling\) de la clase mayoritaria:__ Reduce aleatoriamente las muestras de la Clase 0 \(vehículos sanos\) hasta igualar la suma acumulada de todas las clases de falla minoritarias710\.
2. __Downsampling \+ SMOTETomek:__ Reduce la clase mayoritaria a 20,000 muestras y luego aplica sobremuestreo sintético \(SMOTE\) para las minorías junto con limpieza de fronteras difusas \(enlaces de Tomek\)710\.
3. __Ponderación de Clases \(Class Weighting\):__ Aplica pesos de penalización en los algoritmos según la proporción matemática de severidad calculada como \{0: 1, 1: 10, 2: 20, 3: 30, 4: 40\}11\.

__4\. Fórmulas Matemáticas y Métricas de Evaluación__

Para la validación de los modelos \(ejecutada mediante __validación cruzada de 5 pliegues / 5\-fold CV__12\), los autores definen cuatro métricas de evaluación13:

- __Exactitud \(Accuracy\):__ Mide la proporción de clasificaciones correctas sobre el total de predicciones13: $$\\text\{Accuracy\} = \\frac\{TP \+ TN\}\{TP \+ TN \+ FP \+ FN\}$$ Donde $TP$ son verdaderos positivos, $TN$ verdaderos negativos, $FP$ falsos positivos y $FN$ falsos negativos14\.
- __Puntuación F1 Macro \(Macro F1\-Score\):__ Evalúa el rendimiento armónico de precisión y recuperación de forma independiente para cada clase $i$, promediando el resultado para dar el mismo peso a las clases minoritarias de falla14: $$F1\_i = 2 \\cdot \\frac\{\\text\{Precision\}\_i \\cdot \\text\{Recall\}\_i\}\{\\text\{Precision\}\_i \+ \\text\{Recall\}\_i\} \\quad \\text\{y\} \\quad \\text\{Macro F1\} = \\frac\{1\}\{C\} \\sum\_\{i=1\}^\{C\} F1\_i$$ Donde $C$ es el número total de clases \(5 clases\)15\.
- __Costo Total de Clasificación Errónea \(Total Misclassification Cost\):__ Constituye la métrica principal del estudio y reemplaza las funciones de pérdida estándar en la optimización por GridSearchCV1516\. Integra la penalización económica asimétrica de la matriz de costos de SCANIA1517: $$\\text\{Total Cost\} = \\sum\_\{i=1\}^\{N\} \\text\{Cost\}\(y\_i, \\hat\{y\}\_i\)$$ Donde $y\_i$ es la clase de salud real del vehículo $i$ en su último paso de tiempo registrado, $\\hat\{y\}\_i$ es la clase predicha, y $\\text\{Cost\}$ es el valor de penalización extraído de la matriz \(que varía desde 0 hasta 500 unidades de costo por error\)1516\.
- __Costo Promedio por Vehículo \(Average Cost per Vehicle\):__ Normaliza el impacto financiero total entre la cantidad de vehículos únicos evaluados para una comparación estandarizada18: $$\\text\{Avg\. Cost per Vehicle\} = \\frac\{\\text\{Total Cost\}\}\{N\_\{\\text\{vehicles\}\}\}$$

__5\. Modelado y Ensamble por Votación__

El proceso concluye con el entrenamiento de siete algoritmos supervisados \(SVM, Random Forest, Decision Tree, KNN, MLP, XGBoost y LightGBM\) optimizados mediante búsqueda en cuadrícula para minimizar el costo financiero116\. Finalmente, se estructura un __clasificador de ensamble de votación estricta \(hard\-voting\)__ que combina las predicciones independientes de los tres mejores modelos bajo submuestreo: __SVM, Random Forest y XGBoost__, logrando el costo de operación más bajo del estudio11\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# Para predecir de manera rentable las fallas del Componente X en camiones pesados de SCANIA bajo condiciones extremas de desbalance de clases, los autores Yating Yang y Muhammad Zahid Iqbal \(2025\) diseñan un marco de trabajo de aprendizaje automático estructurado en un flujo secuencial de preprocesamiento, extracción temporal y optimización basada en costos\. El proceso para resolver esta problemática se compone de los siguientes pasos fundamentales:

# Fusión e Imputación de Datos: El flujo de trabajo inicia con la fusión de las lecturas operacionales de los sensores con los registros de reparación de los camiones\. Posteriormente, los datos faltantes se corrigen aplicando interpolación lineal basada en los puntos adyacentes de la serie temporal; los vacíos persistentes se resuelven mediante el método de llenado hacia adelante \(*forward filling*\)\.

# Conversión e Ingeniería de Etiquetas: Los contadores numéricos acumulativos se convierten en valores incrementales para analizar la degradación en intervalos discretos de tiempo\. Luego, se derivan las etiquetas de clase \(0 a 4\) calculando la diferencia temporal \(*delta*\) entre el tiempo de estudio y el paso de tiempo actual, donde la Clase 4 representa fallas inminentes de 0 a 6 pasos de tiempo antes de ocurrir, descendiendo progresivamente hasta la Clase 0 \(intervalos que superan los 48 pasos de tiempo\)\. En vehículos sin reparaciones registradas, se excluyen deliberadamente sus últimos 48 pasos de tiempo para evitar datos ruidosos cerca del cierre del estudio\.

# Reducción de Dimensionalidad: Para eliminar información redundante, se calcula una matriz de correlación eliminando aquellas variables con coeficientes de correlación que superan un umbral de 0\.90, lo que reduce la dimensión de 105 a 51 variables únicas\.

# Extracción de Características Temporales: Utilizando la biblioteca *tsfresh*, se realiza la extracción de características temporales a partir de series de tiempo multivariadas mediante ventanas deslizantes de longitudes de 4, 8, 16, 32 y 48 pasos de tiempo, aplicando un desfase \(*offset*\) de 4 pasos para mitigar el solapamiento y la carga computacional\. Las características generadas se consolidan en un único conjunto y se evalúa su relevancia mediante un modelo *Random Forest* básico, seleccionando únicamente las 100 características más discriminativas para el modelado definitivo\.

# Mitigación del Desbalance y Optimización: Los autores prueban diversas técnicas para mitigar la asimetría de datos, destacando el submuestreo \(*downsampling*\) de la clase mayoritaria \(Clase 0\) como el método más efectivo\. Finalmente, entrenan siete clasificadores supervisados optimizados con GridSearchCV empleando una función de puntuación personalizada construida directamente sobre la matriz de costos asimétricos de SCANIA \(que penaliza con hasta 500 unidades los falsos negativos\) en reemplazo de métricas tradicionales de clasificación\.

# Ejecución de Pruebas: ¿El autor realiza pruebas?

# Sí, los autores realizan pruebas y validaciones sistemáticas utilizando conjuntos de datos independientes y particionados para medir con robustez la capacidad de generalización de sus modelos\.

# Metodología de las Pruebas

# Partición del Dataset: El conjunto de datos original de SCANIA se divide estrictamente en entrenamiento \(74\.00%\), validación \(12\.94%\) y un conjunto de pruebas independiente \(13\.06%\)\. Todos los modelos optimizados se evalúan finalmente sobre este conjunto de pruebas \(*test set*\)\.

# Validación Cruzada: Durante el entrenamiento y ajuste de hiperparámetros, se emplea una estrategia de validación cruzada de 5 pliegues \(5\-fold CV\)\. Los autores deciden usar *k\-fold* estándar en lugar de *k\-fold* estratificada, ya que la severa asimetría del conjunto de datos provocaría que las clases minoritarias de falla estuvieran escasamente representadas en algunos pliegues en la estratificación, introduciendo inestabilidad en las métricas de costo\.

# Evaluación a Nivel de Vehículo: Durante las validaciones y pruebas, las predicciones individuales de las filas se agregan a nivel de vehículo considerando únicamente el último paso de tiempo registrado, garantizando coherencia con el contexto de mantenimiento real de SCANIA, donde las decisiones se toman sobre el estado final de salud del camión\.

# Análisis de los Resultados de las Pruebas

# Tras evaluar los modelos sintonizados bajo submuestreo en el conjunto de pruebas, se extraen las siguientes conclusiones del análisis de resultados:

# Rendimiento de Modelos Individuales:

# Random Forest \(RF\) y Support Vector Machine \(SVM\): Alcanzaron la mayor exactitud \(0\.97\) y el mejor F1\-score macro \(0\.20\) entre los modelos individuales\. RF registró una alta costo\-eficiencia con un costo total de misclasificación de 42,684 unidades y el menor costo promedio por vehículo \(8\.59\)\. SVM le siguió de cerca con un costo promedio de 8\.69\.

# XGBoost: Mostró un rendimiento equilibrado con una exactitud de 0\.93 y un costo promedio por vehículo de 9\.07\.

# KNN: Reportó el desempeño más bajo del estudio con una exactitud de 0\.74 y el costo promedio por vehículo más elevado \(9\.74\), evidenciando su sensibilidad ante datos altamente dimensionales\.

# La Limitación de los Modelos Individuales: El análisis de las matrices de confusión reveló que, a pesar de sus altas exactitudes globales, tanto RF como SVM individuales exhibieron una recuperación \(*recall*\) muy pobre para las clases de falla minoritarias \(Clases 1 a 4\), tendiendo a priorizar de forma sesgada la Clase 0 \(saludable\)\.

# El Éxito del Ensamble por Votación: Para corregir esta deficiencia, el clasificador de ensamble de votación estricta \(*hard\-voting*\) que combina las predicciones de SVM, Random Forest y XGBoost, demostró una cobertura sustancialmente mejorada sobre las clases de falla minoritarias \(identificando correctamente múltiples instancias en cada clase\)\. El ensamble logró la mayor eficiencia económica de todo el estudio, con el costo total más bajo \(41,600 unidades\) y un costo promedio por vehículo de 8\.37\.

# Comparativa con Otras Estrategias de Desbalance: La combinación de submuestreo con SMOTETomek degradó severamente el rendimiento de todos los algoritmos \(por ejemplo, la exactitud de RF cayó a 0\.56 y su costo se elevó a 52,208; la exactitud de SVM cayó a 0\.59\)\. Los autores determinan que SMOTETomek introduce ruido sintético perjudicial y distorsiona la geometría original del espacio de características, afectando negativamente a algoritmos de alta capacidad como SVM y RF\.

# Comparación frente a Modelos de Referencia \(Baselines\): Únicamente el clasificador de ensamble \(8\.37\) y el RF con submuestreo \(8\.59\) lograron superar la línea base ingenua de clasificar todo el conjunto como Clase 0 \(costo de 8\.62\)\. Por el contrario, ninguno de los modelos entrenados con SMOTETomek logró superar siquiera a la segunda línea base que predice todo como Clase 4 \(costo de 9\.88\), acumulando costos promedio por encima de 10\.09 unidades por camión\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

__1\. Métricas Implementadas__

Los autores evalúan su marco de mantenimiento predictivo utilizando cuatro métricas fundamentales para abordar el desbalance de clases y la asimetría financiera:

- __Exactitud \(*Accuracy*\):__ Mide la proporción de predicciones correctas sobre el total de casos\. Se reporta por completitud, pero los autores aclaran que puede ser engañosa debido al severo desbalance de clases, por lo que no es la métrica principal para seleccionar el modelo\.
- __Puntuación F1 Macro \(*Macro F1\-Score*\):__ Calcula la media armónica de precisión y recuperación para cada clase y luego promedia los resultados\. Es apropiada porque otorga la misma importancia a todas las clases de falla \(minorías\) e impide que el rendimiento sobre la clase saludable \(mayoritaria\) opaque la detección de fallas raras pero costosas\.
- __Costo Total de Clasificación Errónea \(*Total Misclassification Cost*\):__ Es la métrica principal para la sintonización fina \(*GridSearchCV*\)\. Suma las penalizaciones de la matriz de costos de SCANIA para todas las clasificaciones erróneas a nivel de vehículo \(evaluadas en el último paso de tiempo para alinearse con el contexto operativo real de toma de decisiones\)\. Castiga con mayor severidad los falsos negativos en comparación con los falsos positivos\.
- __Costo Promedio por Vehículo \(*Average Cost per Vehicle*\):__ Normaliza el costo de misclasificación dividiendo el costo total por el número de vehículos evaluados, permitiendo una comparación estandarizada que evita la distorsión por lecturas múltiples\.

__2\. Resultados Obtenidos y Comparativa__

Tras la sintonización de hiperparámetros con la estrategia de __submuestreo \(*downsampling*\)__, los modelos mostraron los siguientes resultados en el conjunto de pruebas:

- __Random Forest \(RF\):__ Logró la menor penalización entre los modelos individuales, con un costo total de __42,684__ y un costo promedio de __8\.59__ por vehículo \(con un 0\.97 de exactitud y 0\.20 de F1 Macro\)\.
- __Support Vector Machine \(SVM\):__ Empató en exactitud \(0\.97\) y F1 Macro \(0\.20\), pero con un costo ligeramente mayor de __43,195__ \(promedio de __8\.69__ por vehículo\)\.
- __Modelos de Menor Desempeño:__ Algoritmos como KNN registraron los peores resultados con un costo promedio de __9\.74__ y exactitud de 0\.74, evidenciando su vulnerabilidad ante datos de alta dimensión\. El uso de *Downsampling \+ SMOTETomek* degradó drásticamente el rendimiento de todos los algoritmos \(el costo promedio de RF subió a 10\.51 y el de SVM a 10\.51\) debido a que introdujo ruido sintético o distorsionó la geometría espacial original\.
- __El Aporte Definitivo \(Ensamble por Votación\):__ El clasificador de ensamble por votación estricta \(*hard\-voting*\), que unificó a SVM, RF y XGBoost, superó a todos los modelos individuales al registrar el costo más bajo de todo el estudio: un costo total de __41,600__ y un costo promedio por vehículo de __8\.37__ \(exactitud de 0\.98 y F1 Macro de 0\.21\)\.

Al contrastar con los modelos de referencia \(*baselines*\), __únicamente el Ensamble \(8\.37\) y el Random Forest con downsampling \(8\.59\) lograron superar el costo de la línea base ingenua__ que predice que todos los vehículos están sanos \(Clase 0, costo promedio de __8\.62__\)\. Ningún modelo entrenado con SMOTETomek logró superar siquiera al segundo baseline de predecir siempre falla crítica \(Clase 4, costo promedio de __9\.88__\)\.

__Comentarios Críticos sobre la Metodología y Propuestas de Mejora__

__Evaluación del Planteamiento \(Aciertos\)__

- __Uso de una Función de Costo Personalizada en GridSearchCV:__ El reemplazo de métricas clásicas como la exactitud por la función de costo real en el optimizador es __metodológicamente idóneo__\. En el mantenimiento predictivo real, optimizar la exactitud es inviable debido a que un modelo con 99% de exactitud puede generar pérdidas catastróficas al ignorar los escasos pero carísimos falsos negativos\.
- __Agregación del Error al Último Paso del Vehículo:__ Evaluar el error de costo considerando únicamente el estado final del vehículo es correcto, pues simula el comportamiento de un taller donde la decisión de intervenir se toma según el diagnóstico acumulado y no por lecturas aisladas\.

__Áreas de Oportunidad \(¿Qué más se pudo hacer?\)__

- __Mitigar la Pobre Recuperación \(*Recall*\) en Clases Minoritarias:__ A pesar de la alta exactitud de RF y SVM, las matrices de confusión revelaron que estos modelos individuales mostraron un *recall* sumamente deficiente en las clases de falla \(por ejemplo, RF solo clasificó correctamente 2 instancias de falla de más de 3700\)\. Aunque el ensamble mejoró esta cobertura \(identificando 6 en Clase 1, 9 en Clase 2 y 7 en Clase 4\), __se debieron implementar técnicas de reponderación de pérdidas \(*loss reweighting*\) o pérdidas focales \(*focal loss*\)__ en los algoritmos para forzar a los clasificadores a priorizar las muestras difíciles de clasificar\.
- __Superar las Limitaciones de las Ventanas Deslizantes Manuales:__ La extracción de características mediante ventanas deslizantes fijas \(*sliding windows*\) y selección manual con *tsfresh* restringe la capacidad de capturar relaciones temporales complejas que evolucionan lentamente en el tiempo\. __Se pudo implementar modelado secuencial profundo mediante redes recurrentes \(LSTM o GRU\)__ o arquitecturas de Transformers, las cuales están diseñadas específicamente para procesar de forma nativa dependencias de series de tiempo multivariadas de sensores sin requerir ingeniería de atributos previa\.
- __Ampliar la Sintonización hacia Ensambles Sensibles al Costo:__ El ensamble implementado se limitó a un voto por mayoría simple \(*hard\-voting*\)\. El rendimiento se habría potenciado significativamente mediante __esquemas de votación suave \(*soft voting*\), apilamiento \(*stacking*\) o diseñando clasificadores de ensamble que integren directamente la función de costo__ en sus fronteras de decisión y pesos de combinación, en lugar de realizar una votación mayoritaria convencional\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

A partir del análisis crítico de la metodología y del diseño experimental presentados por __Yang e Iqbal \(2025\)__ en su estudio sobre el conjunto de datos de SCANIA, se identifican las siguientes observaciones técnicas y limitaciones en su investigación:

- __La paradoja del alto rendimiento global frente a la inoperancia real \(Bajísimo *Recall*\):__ Aunque los autores destacan con orgullo que el modelo de *Random Forest* \(RF\) y la Máquina de Vectores de Soporte \(SVM\) individuales bajo la estrategia de submuestreo alcanzan una exactitud sobresaliente del __97%__, el análisis detallado de la matriz de confusión revela un fallo operativo crítico\. El modelo RF __clasificó incorrectamente casi la totalidad de las muestras de falla, prediciendo casi todas como saludables \(Clase 0\), y acertando únicamente en 2 de las más de 3,700 instancias de falla reales__\. Un modelo de mantenimiento predictivo con semejante incapacidad para detectar fallas inminentes es completamente inviable en el mundo real, ya que el supuesto ahorro económico es un espejismo matemático derivado del sesgo hacia la clase mayoritaria\.
- __Pérdida masiva de información por submuestreo aleatorio simple \(*Downsampling*\):__ Los autores concluyen que el submuestreo aleatorio simple superó de forma contundente a la técnica combinada SMOTETomek\. Sin embargo, la investigación pasa por alto que al reducir drásticamente la clase mayoritaria \(Clase 0\) para que coincida con el pequeño volumen de las clases de falla, __se descartan miles de registros telemétricos históricos de camiones sanos__\. Esta pérdida masiva de información destruye patrones operativos de variabilidad normal a largo plazo, limitando la capacidad del modelo para discernir desviaciones sutiles antes de que comience la degradación\.
- __Simplificación estática de la dimensión temporal:__ La extracción manual de características mediante ventanas deslizantes de longitud fija \(4, 8, 16, 32 y 48 pasos de tiempo\) procesadas con *tsfresh* __fragmenta la naturaleza continua de las series temporales__\. Al transformar los flujos de sensores en un formato tabular estático y extraer la etiqueta únicamente del último paso de tiempo de la ventana, el marco de trabajo ignora las dinámicas de transición de desgaste que se desarrollan lentamente a largo plazo en la flota de camiones pesados\.
- __Riesgo latente de fuga de datos \(*Data Leakage*\) en la validación cruzada:__ El estudio emplea una estrategia de validación cruzada estándar de 5 pliegues \(*5\-fold CV*\) a nivel de fila individual\. Dado que el conjunto de datos de SCANIA se compone de series de tiempo consecutivas por vehículo, las lecturas de sensores de un mismo camión en pasos de tiempo adyacentes están extremadamente correlacionadas\. Al no realizar una partición agrupada por vehículo \(donde un camión completo pertenezca de forma exclusiva al conjunto de entrenamiento o al de validación\), __las filas de un mismo vehículo se reparten simultáneamente entre entrenamiento y validación__, inflando de manera artificial las métricas de rendimiento y subestimando el verdadero costo de clasificación errónea\.

__Aportes y Propuestas de Mejora al Artículo \(Aportes Nuestros\)__

Con el fin de mitigar las brechas metodológicas detectadas en el artículo de __Yang e Iqbal \(2025\)__ y proyectar su aplicabilidad hacia un estándar industrial robusto, proponemos los siguientes aportes y mejoras científicas:

- __Integración de Funciones de Pérdida Asimétricas y Penalización de Margen \(Focal Loss\):__ Para resolver la alarmante falta de *recall* en las clases minoritarias de falla sin recurrir a la eliminación masiva de datos saludables, proponemos __reemplazar las funciones de pérdida tradicionales de los algoritmos \(como la entropía cruzada en XGBoost y MLP\) por una función de pérdida focal \(*Focal Loss*\) adaptada a costos__\. Al asignar pesos de penalización exponenciales a los errores cometidos en muestras difíciles \(Clases 1 a 4\) en función de la matriz de costos de SCANIA, las fronteras de decisión se verán obligadas a ajustarse para identificar de manera efectiva las fallas sutiles, preservando la riqueza informativa de la clase mayoritaria\.
- __Diseño de un Protocolo de Validación Cruzada Agrupada por Vehículo \(*GroupKFold*\):__ Proponemos reestructurar la fase de validación del marco de trabajo implementando una estrategia de división basada estrictamente en el identificador único del vehículo \(vehicle\_id\)\. Al garantizar que ningún camión utilizado en el entrenamiento tenga registros de sensores presentes en el conjunto de validación o prueba, __se erradica por completo la fuga de datos por correlación temporal__, proporcionando una evaluación del costo promedio por vehículo matemáticamente transparente y representativa para camiones nuevos agregados a la flota\.
- __Implementación de Modelado Temporal Secuencial Nativo \(LSTM\-GRU\) con Capa de Costo:__ En lugar de depender de ingeniería de características manual con ventanas deslizantes estáticas, proponemos el desarrollo de arquitecturas de aprendizaje profundo basadas en __redes de Memoria a Largo y Corto Plazo \(LSTM\) o Unidades Recurrentes Graduadas \(GRU\)__ sintonizadas específicamente para series de tiempo\. La contribución innovadora consistirá en acoplar estas redes con una __capa final de activación sensible al costo__, permitiendo al modelo aprender de forma continua e ininterrumpida la progresión del desgaste físico del Componente X en su secuencia temporal real\.
- __Fusión de Análisis de Supervivencia con Clasificación Multiclase Sensible al Costo:__ Aportamos un enfoque metodológico híbrido que combine modelos de análisis de supervivencia \(como el modelo de riesgos proporcionales de Cox\) para estimar la probabilidad del tiempo hasta el fallo \(*Remaining Useful Life* \- RUL\)\. Esta probabilidad puede actuar como una variable predictora dinámica dentro del clasificador por votación propuesto por los autores, flexibilizando las fronteras de las clases temporales discretas \(Clases 1 a 4\) y reduciendo significativamente los costos de misclasificación mediante una planificación preventiva más suave y realista en los talleres logísticos\.

