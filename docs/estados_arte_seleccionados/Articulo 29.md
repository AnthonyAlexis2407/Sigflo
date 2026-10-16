__Plantilla del Estado del Arte__

__Author \(s\): Fabio Arena, Mario Collotta, Liliana Luca, Marianna Ruggieri y Francesco Gaetano Termine__

__Títle of paper: *Predictive Maintenance in the Automotive Sector: A Literature Review*__

__Journal: *Mathematical and Computational Applications*__

__Volume \(issue\):  Volumen 27, número \(issue\) 2__

__pag – pag \(year\): 1 – 21 \(2022\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

En la sección introductoria y fundamentación teórica de la investigación actual, los autores __Fabio Arena, Mario Collotta, Liliana Luca, Marianna Ruggieri y Francesco Gaetano Termine \(2022\)__ estructuran un análisis sistemático de la literatura científica sobre la evolución del mantenimiento predictivo \(PdM\) dentro de la industria del transporte y la automoción, organizando los aportes previos en las siguientes categorías de estudio:

__1\. Contexto de la Industria 4\.0 y Modelado de Costes de Mantenimiento__

El advenimiento de la digitalización industrial ha transformado los paradigmas de mantenimiento tradicionales\.

- __Rüßmann et al\.:__ Describieron las principales tendencias tecnológicas que constituyen los pilares de la Industria 4\.0, explorando los beneficios técnicos y económicos de la interconexión entre sistemas físicos y software de recolección de datos\.
- __Grall et al\.:__ Propusieron un __modelo de costes matemáticos en tiempo continuo__ para evaluar estrategias de mantenimiento preventivo y predictivo\. Su formulación busca un umbral de prevención óptimo que minimice el coste total de inspección, reparación correctiva, reparación preventiva y tiempo de inactividad de los activos a largo plazo\.
- __Sajid et al\.:__ Clasificaron las metodologías de mantenimiento predictivo en cuatro grandes vertientes científicas: enfoques basados en modelos físicos, modelos basados en conocimiento experto, modelos basados en datos \(estadísticos, estocásticos y de aprendizaje automático\) y tecnología de gemelos digitales\.

__2\. Modelos Físicos y Basados en Conocimiento__

- __Longo et al\.:__ Desarrollaron un modelo físico simplificado para simular el desgaste y envejecimiento por fatiga de componentes mecánicos internos \(resortes de tracción y compresión\) en cabezales de producción automotriz, utilizando redes neuronales artificiales y modelos estocásticos para predecir la vida útil remanente \(RUL\) de los activos\.
- __Tinga y Loendersloot:__ Propusieron metodologías de monitoreo de salud basadas en señales de vibración mecánica\. Su enfoque resalta la importancia de comprender la dinámica física de las fallas para estimar de forma precisa la degradación física del sistema bajo condiciones operativas altamente variables\.
- __Zhou et al\.:__ Diseñaron un método de diagnóstico a bordo para vehículos eléctricos de baja complejidad computacional\. Mediante la __combinación de una red neuronal artificial y lógica difusa__, lograron correlacionar patrones de datos con fallas mecánicas de tres vehículos reales, alcanzando una __precisión de diagnóstico del 88%__ en la predicción de fallas\.

__3\. Enfoques Estadísticos, Estocásticos y de Causalidad__

- __Zhao et al\.:__ Implementaron metodologías de análisis estadístico de grandes volúmenes de datos para evaluar las caídas de voltaje en celdas de batería de vehículos eléctricos, utilizando un método de cribado de distribución Gaussiana \(*3σ*\) acoplado a redes neuronales para diagnosticar fallas en las unidades de energía\.
- __Ma et al\.:__ Utilizaron el error cuadrático medio \(MSE\) y la métrica estadística *Z\-score* para evaluar y detectar desviaciones de voltaje y fallas en conexiones en serie de baterías de iones de litio\.
- __Ashok Raj et al\.:__ Emplearon la técnica de descomposición empírica de modos \(EMD\) para procesar señales de vibración y extraer parámetros estadísticos de cuarto orden \(como la curtosis\) con el fin de predecir la severidad de las fallas en engranajes cilíndricos de automóviles\.
- __Garay et al\.:__ Modelaron matemáticamente el comportamiento de los procesos de degradación industrial empleando funciones estocásticas sujetas a variables de error que caracterizan la incertidumbre del entorno\.
- __Shen et al\.:__ Diseñaron un modelo estocástico basado en el __proceso de Wiener de dos etapas__ para caracterizar cuantitativamente las diferentes fases de degradación física presentes en las baterías de iones de litio\.
- __Ahmed et al\.:__ Integraron el análisis de componentes principales \(PCA\) y modelos de causalidad multivariada para diagnosticar la ruta de propagación de perturbaciones y fallas en sistemas industriales complejos\.
- __Bhat et al\.:__ Evaluaron la robustez del análisis de causalidad de Granger frente al ruido y retrasos en señales de sensores para la detección de cambios de dependencia, contrastándolo con el coeficiente de correlación de Pearson\.
- __Qiu et al\.:__ Desarrollaron algoritmos de optimización en paralelo para acelerar la aplicación de la causalidad de Granger en la detección de anomalías espaciales dentro de series temporales multivariadas\.
- __Kordes et al\.:__ Aplicaron algoritmos de causalidad de Granger para modelar las relaciones de causa y efecto entre señales telemáticas registradas directamente desde el bus de red de datos CAN\-bus en vehículos, logrando la detección automática de desgaste mecánico en carretera\.

__4\. Algoritmos de Aprendizaje Automático Tradicional \(Machine Learning\)__

- __Dehning et al\.:__ Utilizaron el análisis de regresión lineal múltiple \(MLR\) para identificar, cuantificar y pronosticar la demanda de consumo energético en plantas de manufactura automotriz\.
- __Kong et al\.:__ Desarrollaron modelos de durabilidad basados en MLR para predecir la fatiga y vida útil de resortes helicoidales automotrices a partir de señales de vibración vertical del vehículo y frecuencias naturales de la suspensión\.
- __Aye et al\.:__ Propusieron un modelo de regresión por procesos Gaussianos \(GPR\) integrado con kernels específicos para predecir con un margen de error mínimo la degradación de rodamientos de baja velocidad\.
- __Tosun et al\.:__ Compararon el desempeño de modelos de regresión lineal frente a redes neuronales artificiales \(ANN\) para predecir las emisiones y el rendimiento de motores diésel alimentados con mezclas de alcohol y biodiésel, demostrando la superioridad en precisión de las arquitecturas ANN\.
- __Jeong et al\.:__ Diseñaron y evaluaron un algoritmo de diagnóstico robusto para identificar fallas en sensores de sistemas de suspensión automotriz utilizando máquinas de vectores de soporte \(SVM\) entrenadas con datos de simulación\.
- __Biddle et al\.:__ Aplicaron máquinas de vectores de soporte \(SVM\) para detectar e identificar de forma temprana la degradación de sensores en sistemas de control de vehículos autónomos, logrando una __precisión de predicción del 75\.35%__\.
- __Vasavi et al\.:__ Desarrollaron una plataforma de monitoreo de salud vehicular en el borde \(*edge*\) combinando modelos de redes neuronales artificiales \(ANN\) y algoritmos de k\-vecinos más cercanos \(k\-NN\) para obtener niveles de precisión superiores a los obtenidos al aplicar cada método por separado\.

__5\. Enfoques de Aprendizaje Profundo \(Deep Learning\)__

- __Voronov et al\.:__ Diseñaron y compararon dos métodos para pronosticar el ciclo de vida de baterías de plomo\-ácido con datos operativos dispersos: uno basado en redes neuronales de memoria a corto y largo plazo \(LSTM\) y otro en bosques de supervivencia aleatorios \(RSF\)\.
- __Hu et al\.:__ Implementaron una red LSTM entrenada específicamente para monitorear y estimar la fatiga y el ciclo de vida remanente de los sistemas de suspensión en vehículos\.
- __Al\-Zeyadi et al\.:__ Desarrollaron un sistema de diagnóstico inteligente basado en síntomas profundos \(deep\-SBM\) capaz de clasificar y predecir una amplia gama de fallas mecánicas con altos índices de F\-score\.
- __Guo et al\.:__ Desarrollaron un modelo híbrido que integra autoencoders \(AE\) y redes LSTM para la predicción de fallas mecánicas representadas en series de tiempo\.
- __Wang et al\.:__ Propusieron una arquitectura de aprendizaje profundo combinada \(CAE \+ LSTM\) que fusiona autoencoders convolucionales con redes de memoria a largo plazo para predecir la vida útil de válvulas eléctricas en automoción\.
- __Chen:__ Diseñó la arquitectura de red neuronal LSTM fusionada \(Merged\-LSTM\), la cual combina de manera simultánea datos históricos de talleres de mantenimiento mecánico con información telemática GPS transmitida a la nube en tiempo real, mejorando los modelos de predicción de tiempo entre fallas \(TBF\) bajo factores ambientales y de tráfico cambiantes\.
- __Safavi et al\.:__ Propusieron un clasificador basado en redes neuronales convolucionales \(CNN\) para procesar señales provenientes de múltiples sensores en tiempo real para vehículos autónomos, construyendo un índice de salud con una __precisión del 99\.84%__\.
- __Xu et al\.:__ Desarrollaron un modelo predictivo de alta precisión para sensores utilizando algoritmos de regresión de ensamble basados en máquinas de vectores de relevancia \(RVM\)\.

__6\. Aplicación de la Tecnología de Gemelos Digitales \(Digital Twin\)__

- __Rajesh et al\.:__ Desarrollaron un gemelo digital del sistema de frenado automotriz recopilando lecturas de presión de frenado a través de la plataforma IoT ThingWorx y CREO Simulate para modelar y predecir el desgaste físico de las pastillas de freno\.
- __Magargle et al\.:__ Crearon un modelo dinámico de gemelo digital que integra simulaciones físicas multidimensionales \(0\-D, 1\-D y 3\-D\) para diagnosticar la salud de frenos convencionales\.
- __Yujun et al\.:__ Desarrollaron un gemelo digital multidimensional dedicado al ciclo de vida de las juntas de velocidad constante en el sistema de transmisión automotriz, optimizando el diseño físico y el diagnóstico de fallas mecánicas críticas\.
- __Liu et al\.:__ Propusieron un modelo híbrido que unifica la regresión por procesos Gaussianos \(GPR\) y redes LSTM para el gemelo digital de baterías de iones de litio, estimando la capacidad remanente bajo una cuantificación robusta de la incertidumbre\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

La motivación de los autores __Fabio Arena, Mario Collotta, Liliana Luca, Marianna Ruggieri y Francesco Gaetano Termine \(2022\)__ para realizar esta revisión sistemática de la literatura radica en el auge de la Industria 4\.0 y en el acelerado desarrollo de tecnologías de sensores y redes, lo que ha facilitado la recolección masiva de datos en tiempo real \(vibración, temperatura, presión, voltaje, etc\.\)\. Aunque el mantenimiento predictivo \(PdM\) representa el mejor compromiso financiero y operativo al reducir el tiempo de inactividad y prolongar la vida útil de los activos en comparación con los enfoques reactivos o preventivos tradicionales, su implementación sigue siendo un proceso sumamente complejo que exige el desarrollo de modelos matemáticos avanzados y técnicas de Inteligencia Artificial \(IA\)\. Por ello, los autores justifican la necesidad de estructurar y sintetizar el estado del arte específicamente en el sector automotriz para guiar y dar soporte a futuras investigaciones en el área\.

Al analizar las publicaciones científicas previas, los autores plantean __críticas directas y señalan vacíos metodológicos críticos__ que limitan el avance de la disciplina:

- __Obsolescencia de los sistemas tradicionales:__ Critican que los sistemas clásicos de diagnóstico basados en reglas rígidas \(*rule\-based*\) han quedado severamente limitados ante el rápido desarrollo de las características y componentes de los vehículos modernos, lo que hace indispensable migrar hacia enfoques más sofisticados y flexibles basados estrictamente en datos\.
- __La confidencialidad y falta de comparabilidad de los datos \(*Data Gap*\):__ Los autores señalan que una de las mayores limitaciones en las investigaciones de PdM es __la no disponibilidad de conjuntos de datos reales \(*real datasets*\)__\. Debido a que las empresas automotrices consideran estos datos telemétricos y de sensores como información altamente confidencial, no los comparten públicamente\. Esto impide que la comunidad científica pueda comparar de manera cualitativa y objetiva el rendimiento de los nuevos algoritmos propuestos frente al estado del arte, al no poder evaluarlos bajo el mismo escenario de prueba\.
- __La complejidad y coste del etiquetado de datos:__ Exponen que es sumamente difícil validar la eficacia de los modelos en entornos reales porque __los datos de sensores de los vehículos casi nunca están etiquetados__, o solo lo están parcialmente\. Llevar a cabo el proceso de anotación de anomalías de forma manual consume un tiempo desproporcionado y requiere la participación de expertos de dominio costosos, un vacío metodológico que dificulta entrenar modelos robustos capaces de generalizar de manera correcta\.
- __Falta de unificación de criterios:__ Los autores critican el aislamiento de los modelos evaluados en la literatura y proponen que el trabajo futuro debe enfocarse en __diseñar modelos híbridos__ que combinen distintos enfoques y en someter a prueba las diferentes metodologías bajo un mismo conjunto de datos real para validar su verdadera eficiencia operativa\.

# Descripción del aporte del autor		\(2 páginas\)

__1\. Introducción y Contextualización del Problema de Mantenimiento__

En el marco de la __Industria 4\.0 \(I4\.0\)__, la digitalización ha permitido un hito histórico: la __interconexión física y virtual__ entre la maquinaria de producción, los vehículos de transporte y los sistemas informáticos de adquisición de datos en tiempo real1\. Tecnologías como el __Internet de las Cosas \(IoT\)__ facilitan la captura masiva de datos operacionales físicos y mecánicos, tales como vibraciones, temperaturas, presión de fluidos, voltajes de baterías y corriente eléctrica23\. Sin embargo, la acumulación masiva de estos flujos de información \(Big Data\) carece de valor si las organizaciones no disponen de herramientas analíticas sofisticadas para traducirla en decisiones estratégicas de soporte de negocio12\.

El problema fundamental identificado por los autores __Fabio Arena, Mario Collotta, Liliana Luca, Marianna Ruggieri y Francesco Gaetano Termine \(2022\)__ radica en que la gestión convencional del mantenimiento de activos en el sector automotriz sigue estando fuertemente rezagada por esquemas ineficientes de mantenimiento reactivo o preventivo rígido34\. Para comprender la naturaleza de este conflicto operacional, los autores describen las tres vertientes tradicionales de gestión:

                  ┌─────────────────────────────────────────┐

                  │       Run\-to\-failure \(RtF\) / Reactivo   │

                  │   • Solo se interviene tras la falla    │

                  │   • Sin costes de prevención            │

                  │   • Altos costes por fallas inesperadas │

                  └────────────────────┬────────────────────┘

                                       │

                                       ▼

                  ┌─────────────────────────────────────────┐

                  │    Planned Preventive \(PvM\) / Preventivo│

                  │   • Intervenciones fijas calendarizadas │

                  │   • Regularmente con el activo activo   │

                  │   • Costes por prevención excesiva      │

                  └────────────────────┬────────────────────┘

                                       │

                                       ▼

                  ┌─────────────────────────────────────────┐

                  │     Predictive Maintenance \(PdM\)        │

                  │   • Monitoreo continuo vía IoT / AI     │

                  │   • Compromiso óptimo coste\-prevención │

                  │   • Estimación de la Vida Útil \(RUL\)    │

                  └─────────────────────────────────────────┘

1. __Mantenimiento Reactivo o Run\-to\-failure \(RtF\):__ Las reparaciones mecánicas se ejecutan únicamente después de que ocurre la falla física del componente4\. Aunque este enfoque reporta el coste de prevención más bajo de la industria, es financieramente insostenible cuando la rotura repentina del activo detiene la productividad general o afecta severamente la seguridad operativa45\.
2. __Mantenimiento Preventivo Planificado \(PvM\):__ Consiste en intervenciones calendarizadas de forma regular mientras los vehículos aún están en funcionamiento4\. Su limitación radica en que introduce un __gasto excesivo de prevención innecesaria__, reemplazando piezas o deteniendo flotas completas de vehículos cuando sus componentes todavía conservan una vida útil significativa, lo que genera gastos artificiales de mantenimiento y logística de repuestos45\.
3. __Mantenimiento Predictivo \(PdM\):__ Utiliza tecnologías de monitoreo de condiciones \(IoT\) para medir el rendimiento de los equipos a lo largo del tiempo, construyendo modelos matemáticos avanzados de Inteligencia Artificial para pronosticar fallas y programar intervenciones solo cuando es físicamente indispensable4\.

Para ilustrar este conflicto, los autores analizan el __modelo matemático de costes de Grall et al\. \(2002\)__ para mantenimiento predictivo en tiempo continuo, el cual busca minimizar el coste total acumulado de inspección, prevención, reemplazo correctivo e inactividad67:

$$C\(t\) = C\_i \\cdot N\_i\(t\) \+ C\_p \\cdot N\_p\(t\) \+ C\_c \\cdot N\_c\(t\) \+ C\_t \\cdot d\(t\)$$

Donde $C\_i$, $C\_p$ y $C\_c$ son los costes individuales de inspección, reparación preventiva y reparación correctiva \(reemplazo físico tras la rotura\); $N\_i\(t\)$, $N\_p\(t\)$ y $N\_c\(t\)$ representan la cantidad de veces que se ejecutaron estas tareas en el intervalo de tiempo $\[0, t\]$; y $C\_t \\cdot d\(t\)$ penaliza directamente el coste por el tiempo de inactividad de las máquinas \(*downtime*\)7\.

El verdadero desafío de la industria reside en __resolver la complejidad de este modelo dinámico de coste\-beneficio__, ya que la estimación precisa de la Vida Útil Remanente \(RUL\) depende estrictamente de un proceso analítico compuesto por cuatro etapas: adquisición de señales, preprocesamiento de datos, diagnóstico/pronóstico de fallas y, finalmente, toma de decisiones coordinadas58\.

__2\. Impacto de la Problemática en la Empresa__

La carencia de una estrategia de control inteligente y predictivo de mantenimiento impacta negativamente en la salud financiera y la estabilidad operativa de las corporaciones bajo múltiples dimensiones:

- __Pérdida Crítica de Productividad y Costes Operativos Inflados:__ Bajo esquemas reactivos, las fallas catastróficas inesperadas en el motor, la transmisión o el sistema de energía paralizan por completo los flujos logísticos y de transporte4\. Esto eleva exponencialmente el coste del reemplazo correctivo \($C\_c$\) de repuestos en situaciones de emergencia y genera pérdidas financieras directas por el tiempo que la maquinaria permanece detenida \($d\(t\)$\) sin producir67\. En contraste, depender del mantenimiento preventivo tradicional genera un despilfarro sistemático de recursos debido a las inspecciones redundantes y el reemplazo prematuro de componentes útiles45\.
- __Retorno de Inversión \(ROI\) y Costes de Capital Inicial:__ Aunque las encuestas industriales promediadas recopiladas por los autores demuestran que la implementación de un sistema predictivo robusto __elimina entre un 70% y un 75% de las averías físicas de los activos__, __reduce los costes de mantenimiento generales en un 25\-30%__ e __incrementa la producción total entre un 20% y un 25%__ \(generando un ROI promedio de __10 veces la inversión inicial__\)9, el principal obstáculo para las empresas es la barrera financiera de entrada\. Desarrollar este programa requiere una __alta inversión de capital inicial__ para adquirir equipos de sensores de última generación, establecer plataformas en la nube y financiar planes continuos de capacitación técnica del personal humano en el uso de herramientas de analítica avanzada9\.
- __La Brecha de Datos y Confidencialidad Comercial \(The Data Gap\):__ A nivel corporativo de R&D, existe una barrera de confidencialidad que frena el avance tecnológico: __las empresas automotrices consideran los datos telemétricos y de sensores como información altamente sensible y confidencial__, por lo que no los comparten públicamente10\. Este aislamiento de la información impide que las organizaciones puedan comparar cualitativamente la precisión de sus nuevos modelos de IA con el estado del arte10\.
- __Coste y Tiempo de Etiquetado de Datos de Sensores:__ Para entrenar de forma supervisada modelos de Machine Learning de alta fidelidad, se requieren datos históricos perfectamente etiquetados\. En las operaciones de campo reales de una empresa de transporte, __los datos recolectados por los sensores de los vehículos casi nunca están anotados o clasificados__10\. Realizar esta labor de etiquetado de anomalías e identificación de fallas de forma manual es una tarea sumamente lenta, costosa y que exige la participación permanente de expertos de dominio con un alto coste de honorarios técnicos10\.

__3\. Impacto de la Problemática en la Sociedad__

Más allá del ámbito corporativo y fabril, el diseño ineficiente de las estrategias de mantenimiento en el transporte tiene consecuencias graves que afectan directamente la calidad de vida y el bienestar social:

- __Preservación de la Seguridad Física de los Ciudadanos:__ Las fallas repentinas en los sistemas dinámicos de los vehículos \(tales como la pérdida repentina de presión en el sistema de frenado automotriz, fallas de torque en la transmisión o la degradación crítica de baterías eléctricas de potencia\) representan un __peligro inminente para la vida humana de los conductores, pasajeros y peatones__ que comparten la vía pública311\. Disponer de un algoritmo de diagnóstico a bordo en tiempo real es una necesidad social que permite alertar de forma oportuna a los usuarios antes de que ocurra un accidente vial fatal3\.
- __Eficiencia Energética y Conservación Ambiental:__ El mal funcionamiento de sistemas mecánicos o el desgaste excesivo de componentes internos de los motores diésel o gasolina deterioran drásticamente el rendimiento energético, incrementando sustancialmente las emisiones de gases de efecto invernadero \(como el $\\text\{CO\}\_2\\text\{\-eq\}$\) y material particulado que daña la salud pública urbana912\. La optimización predictiva del funcionamiento de la flota mitiga estos impactos al traducirse en __ahorros de energía inmediatos y una reducción de la huella de carbono__ en el transporte9\.
- __Fiabilidad de las Redes de Movilidad Urbana:__ La inestabilidad y las fallas masivas no programadas en sistemas de transporte público urbano de autobuses o flotas de distribución deterioran la confianza en la movilidad compartida, alargando los tiempos de viaje de la población civil y entorpeciendo la actividad comercial diaria34\.

__4\. Descripción del Aporte Metodológico y Científico de los Autores__

Para superar estas limitaciones, estructurar el conocimiento fragmentado de la literatura y brindar una base de desarrollo para futuros científicos de datos e ingenieros automotrices, los autores proponen y ejecutan una __revisión sistemática integral del estado del arte__ enfocado en las tecnologías matemáticas, estocásticas y de IA aplicadas al mantenimiento predictivo de vehículos2\.

El aporte de la investigación de Arena et al\. \(2022\) se desglosa en los siguientes componentes metodológicos fundamentales:

- __Estructuración Científica de las Fases del PdM:__ Los autores sintetizan de manera ordenada y visual \(Figura 3\) el ciclo de vida del PdM en __cuatro etapas unificadas__, definiendo con precisión sus objetivos técnicos e interconexiones lógicas:
	1. *Recopilación de Datos:* Captura de variables físicas por medio de acelerómetros, sensores de ultrasonido, sensores acústicos de emisión y telemática8more\_horiz\.
	2. *Preprocesamiento de Datos:* Métodos de limpieza, normalización, reducción dimensional y transformación de señales crudas8more\_horiz\.
	3. *Diagnóstico y Pronóstico de Fallas \(Prognosis\):* Dividido en la extracción/selección de características discriminantes, la construcción del Indicador de Salud \(HI\), la división de las etapas de vida útil \(HS\) y la estimación numérica de la RUL13more\_horiz\.
	4. *Soporte a la Toma de Decisiones:* Traducir las alarmas de RUL en planes logísticos y de taller18\.
- __Taxonomía y Clasificación de las Metodologías de Modelado:__ Los autores clasifican y caracterizan críticamente los cuatro enfoques científicos descritos en la literatura para el desarrollo de algoritmos de mantenimiento predictivo en vehículos19:
	1. *Enfoques Físicos:* Correlacionan el desgaste físico y la fatiga estructural interna \(como el desgaste elástico en resortes helicoidales o componentes de transmisión\) utilizando ecuaciones mecánicas precisas, destacando que exigen un conocimiento experto de dominio muy alto y son difíciles de reutilizar en otros sistemas20more\_horiz\.
	2. *Enfoques de Conocimiento Experto:* Emulan la lógica humana mediante motores de inferencia estructurados por reglas fijas o __lógica difusa \(fuzzy logic\)__, evaluando cómo el estudio híbrido de Zhou et al\. \(2020\) combinó redes neuronales artificiales \(ANN\) con lógica difusa para diagnosticar fallas de vehículos eléctricos en tiempo real con una __precisión de diagnóstico del 88%__2324\.
	3. *Enfoques de Datos \(Estadísticos y Estocásticos\):* Análisis de correlaciones multivariadas complejas mediante herramientas como la __Causalidad de Granger__ aplicada para monitorizar señales telemáticas directamente desde el CAN\-bus de red interna de los vehículos para detectar de forma automática el desgaste mecánico en carretera25\.
	4. *Enfoques de Aprendizaje Automático Tradicional \(ML\):* Evaluación exhaustiva de algoritmos como Regresión de Procesos Gaussianos \(GPR\), Máquinas de Vectores de Soporte \(SVM\) y k\-NN2627\. Por ejemplo, evalúan el algoritmo de Biddle et al\. \(2021\) que emplea SVM para clasificar anomalías de sensores en sistemas de control de vehículos autónomos alcanzando una __precisión del 75\.35%__27\. Asimismo, evalúan que combinar ANN con k\-NN en el borde \(*edge*\) permite alcanzar una exactitud significativamente superior frente a la aplicación de cada modelo por separado28\.
	5. *Enfoques de Aprendizaje Profundo \(Deep Learning \- DL\):* Analizan el uso de redes convolucionales \(CNN\) para procesar datos de múltiples sensores simultáneamente en el borde \(como el clasificador de Safavi et al\., 2021, que reporta una __precisión sobresaliente del 99\.84%__ en la detección de fallas en vehículos autónomos\) y arquitecturas como __Merged\-LSTM__, que integran por primera vez datos telemáticos GPS en la nube con el historial de mantenimiento de talleres mecánicos1429\.
	6. *Enfoques de Gemelos Digitales \(Digital Twin\):* Ilustran el uso de simuladores dinámicos multidimensionales \(0\-D, 1\-D, 3\-D\) conectados por plataformas IoT \(como ThingWorx\) para predecir el desgaste por fricción de las pastillas de freno en autos convencionales y la salud de juntas de velocidad constante11\.
- __Identificación de Desafíos y Recomendación de Modelos Híbridos:__ Los autores concluyen aportando recomendaciones concretas para guiar el trabajo científico del sector\. Proponen que, ante la escasez física de grandes bases de datos \(debido a la confidencialidad de la industria\), la comunidad investigadora debe enfocar sus esfuerzos en el desarrollo de __modelos híbridos__ que fusionen el rigor explicativo de los modelos físicos con la flexibilidad predictiva del aprendizaje automático, sugiriendo la evaluación de los diferentes algoritmos propuestos bajo un mismo conjunto de datos real estandarizado para validar científicamente su verdadera viabilidad10more\_horiz\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

Para estructurar la revisión sistemática de la literatura y unificar el conocimiento sobre el mantenimiento predictivo en el sector automotriz, los autores __Fabio Arena, Mario Collotta, Liliana Luca, Marianna Ruggieri y Francesco Gaetano Termine \(2022\)__ desarrollan un proceso analítico y taxonómico que recopila, clasifica y formaliza matemáticamente los enfoques de optimización de costes y los algoritmos de Inteligencia Artificial descritos en la comunidad científica\.

Este proceso se compone de las siguientes fases metodológicas y formulaciones conceptualizadas enteramente con palabras:

__1\. Justificación de Costes: El Modelo de Mantenimiento en Tiempo Continuo__

Para fundamentar científicamente la viabilidad económica del mantenimiento predictivo frente a las estrategias reactivas y preventivas, los autores introducen la formulación de costes en tiempo continuo de Grall y colaboradores\.

- __Fórmula del Costo Acumulado en el Tiempo:__ El costo total de mantenimiento acumulado en un intervalo temporal específico se define como la suma de cuatro componentes esenciales: el costo de una inspección individual multiplicado por el número de inspecciones realizadas en ese intervalo de tiempo, más el costo de una reparación preventiva multiplicado por el número de reparaciones preventivas efectuadas, más el costo de una reparación correctiva multiplicado por el número de reparaciones correctivas ejecutadas tras una avería, más el costo de inactividad de la maquinaria por unidad de tiempo multiplicado por la duración total del tiempo en que la máquina permaneció inactiva\.
- __Fórmula del Costo Esperado a Largo Plazo:__ El objetivo de optimización para hallar un umbral de prevención óptimo se describe con palabras de la siguiente forma: el costo total esperado para el mantenimiento a largo plazo es igual al límite, cuando el tiempo tiende al infinito, de la división entre el valor esperado del costo acumulativo de mantenimiento y el tiempo transcurrido\.

__2\. Estructuración del Flujo Operativo del Mantenimiento Predictivo__

Los autores establecen que el proceso de obtención de un diagnóstico y pronóstico de fallas en vehículos debe seguir estrictamente un flujo metodológico de cuatro fases secuenciales: recopilación de datos físicos mediante sensores e Internet de las Cosas, preprocesamiento y limpieza de datos, diagnóstico o pronóstico de fallas \(que implica extraer características discriminantes, clasificar la falla y estimar la vida útil remanente\), y la toma de decisiones logísticas de taller en base a los resultados\.

__3\. Métodos y Fórmulas de Aprendizaje Automático Descritos con Palabras__

Para proporcionar un marco de comparación riguroso entre las tecnologías analizadas, los autores formalizan y describen los principios de aprendizaje de los algoritmos tradicionales de Machine Learning utilizando descripciones puramente verbales:

- __Procesos de Degradación Estocástica:__ Se modelan estableciendo que la variable de degradación del sistema en un tiempo dado es igual a una función matemática del tiempo que depende directamente de un término de error estocástico, el cual caracteriza la variabilidad y la incertidumbre física de los componentes en el entorno real\.
- __Regresión Lineal Múltiple:__ Se utiliza para predecir la fatiga de componentes \(como resortes automotrices\) estableciendo que la variable dependiente de respuesta es igual a un parámetro constante de intersección con el eje vertical, más la suma de cada una de las variables predictoras independientes multiplicadas por sus respectivos coeficientes o parámetros de regresión lineal, más un término de error aleatorio\. Este término de error representa la desviación de ajuste del modelo e indica que sigue una distribución normal con una media igual a cero y una varianza constante\.
- __Redes Neuronales Artificiales:__ Los autores describen la transición de señales neuronales y el ajuste de pesos mediante el algoritmo de retropropagación del error\. Con palabras, la señal de salida que llega a un nodo específico en una capa superior es igual a una función de activación no lineal y no decreciente aplicada sobre el resultado de sumar el producto del vector de pesos de conexión de la capa anterior \(representado como un vector traspuesto\) por el vector de señales de salida de dicha capa previa, más el término de sesgo o peso de umbral de ese nodo específico\.
	- *Función de Activación Sigmoide:* Se define matemáticamente como el valor de uno dividido entre la suma de uno más la constante matemática e elevada a la potencia del valor de entrada con signo negativo\.
- __Máquinas de Vectores de Soporte \(SVM\):__ El algoritmo busca el hiperplano óptimo en un espacio de dimensiones superiores que maximice el margen de separación entre clases de fallas\.
	- *Fórmula de Optimización Convexa:* El objetivo se define como minimizar la mitad del producto del vector de pesos traspuesto por el propio vector de pesos, sujeto a la restricción de que, para cada patrón del conjunto de entrenamiento, la etiqueta de clase multiplicada por la suma del vector de pesos traspuesto por el vector de características del patrón más el sesgo constante sea mayor o igual a uno\.
	- *Optimización con Variables de Holgura:* Para datos no linealmente separables, la ecuación se modifica para minimizar la mitad del producto del vector de pesos traspuesto por sí mismo, más un coeficiente de penalización constante elegido por el usuario multiplicado por la sumatoria de las variables de holgura \(que codifican la desviación de margen de cada patrón\), sujeto a que la etiqueta de clase multiplicada por su proyección lineal sea mayor o igual a uno menos su correspondiente variable de holgura\.
	- *El Truco del Kernel:* El producto escalar de dos patrones proyectados en un espacio de características de alta dimensión se calcula simplemente como una función kernel evaluada directamente sobre los dos patrones en su espacio de origen de menor dimensión, facilitando la resolución de superficies complejas de separación\.
- __Algoritmo de k\-Vecinos más Cercanos \(k\-NN\):__ Se aplica para clasificar la gravedad de vibraciones de motores\. La distancia entre dos instancias o vectores de datos se calcula como la raíz cuadrada de la sumatoria, desde la primera característica del conjunto de datos hasta la última, de la ponderación asignada a cada característica multiplicada por el cuadrado de la diferencia entre los valores de dicha característica para ambas instancias\.

A través de esta rigurosa unificación taxonómica y de la formalización de estas ecuaciones en un lenguaje estructurado, los autores consiguen mapear con precisión el comportamiento y los límites de las metodologías que rigen el mantenimiento predictivo moderno\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# El problema central que abordan Fabio Arena, Mario Collotta, Liliana Luca, Marianna Ruggieri y Francesco Gaetano Termine \(2022\) en su investigación es la falta de un marco unificado, estructurado y crítico que sintetice la rápida proliferación de metodologías de Mantenimiento Predictivo \(PdM\) dentro del sector automotriz e identifique las barreras operativas de la disciplina\.

# Para resolver este problema de fragmentación y dispersión del conocimiento científico, los autores diseñan y ejecutan un proceso de revisión sistemática de la literatura estructurado en las siguientes fases metodológicas:

# Fundamentación de Costes de la Estrategia: Los autores justifican la superioridad del mantenimiento predictivo sobre el preventivo y el reactivo mediante la incorporación del modelo de costes en tiempo continuo de Grall y colaboradores\. Este análisis matemático demuestra cómo el PdM alcanza el punto de equilibrio óptimo entre costes de reparación y prevención\.

# Estructuración del Flujo Operativo Estándar: Para dar un marco de referencia a cualquier solución tecnológica, unifican el desarrollo del PdM en cuatro fases secuenciales: recopilación de datos de sensores, preprocesamiento de la información, diagnóstico y pronóstico de fallas \(estimación de la vida útil remanente o RUL\) y toma de decisiones\.

# Clasificación y Taxonomía Teórica: Organizan las investigaciones de la comunidad científica en cuatro grandes vertientes: enfoques basados en modelos físicos, basados en conocimiento experto, basados en datos \(subdivididos en estadísticos, estocásticos y de aprendizaje automático tradicional o profundo\) y tecnología de gemelos digitales\.

# Consolidación y Mapeo en una Tabla Comparativa: Sintetizan los trabajos más recientes \(del periodo de 2016 a 2021\) en la Tabla 1, detallando los métodos específicos aplicados, sus campos de uso en el vehículo y si se validaron empleando datos reales o datos sintéticos\.

# Ejecución de Pruebas: ¿Los autores realizan pruebas propias?

# No, los autores de la fuente actual no realizan pruebas empíricas directas, simulaciones por computadora ni experimentos físicos con vehículos propios\.

# Debido a que la naturaleza metodológica de su manuscrito es estrictamente una revisión sistemática de la literatura \(*literature review*\), el proceso para validar la efectividad de las tecnologías no se basa en pruebas de laboratorio propias, sino en el análisis riguroso y la comparación cualitativa de las pruebas y resultados reportados por los terceros investigadores evaluados en la literatura\.

# Análisis de los Resultados de las Pruebas de la Literatura Revisada

# A través de la sistematización de la literatura, los autores analizan los resultados de los experimentos de otros investigadores para determinar qué algoritmos resultan más eficientes en escenarios específicos:

# Rendimiento Macroeconómico del PdM en la Industria: El análisis de encuestas industriales promediadas revela que la adopción de un programa de mantenimiento predictivo es altamente rentable, logrando que las empresas eliminen entre un 70% y un 75% de las averías físicas, reduzcan sus costes de mantenimiento generales en un 25\-30%, incrementen la producción entre un 20% y un 25% y obtengan un retorno de inversión \(ROI\) promedio de 10 veces la inversión inicial\.

# Precisión en Enfoques Basados en Conocimiento: Al evaluar el estudio híbrido de *Zhou y colaboradores \(2020\)*, que combina redes neuronales artificiales con lógica difusa para el diagnóstico a bordo de fallas en tres vehículos eléctricos reales, los autores destacan que el modelo logró resolver las limitaciones de almacenamiento del hardware del coche, alcanzando una precisión de diagnóstico del 88%\.

# Resultados en Algoritmos de Aprendizaje Automático Tradicional:

# *Máquinas de Vectores de Soporte \(SVM\):* En las pruebas de *Biddle y colaboradores \(2021\)* para identificar degradación y predecir fallas en sensores de control de vehículos autónomos, el algoritmo SVM reportó una precisión del 75\.35%\. Asimismo, en el estudio de *Shafi y colaboradores \(2018\)*, el clasificador SVM demostró ser el más preciso sobre cuatro sistemas operativos del vehículo, registrando una exactitud de entre el 96\.6% y el 98\.7% frente a árboles de decisión \(DT\), bosques aleatorios \(RF\) y k\-vecinos más cercanos \(k\-NN\)\.

# *Bosques Aleatorios \(Random Forest\):* En contraste, en las pruebas de *Tessaro y colaboradores \(2020\)* para el diagnóstico de fallas en motores de gasolina turboalimentados, el método de Random Forest obtuvo el mejor desempeño con una precisión mínima del 88\.54%, superando el valor máximo de 80\.61% alcanzado por SVM\.

# *Hibridación en el Borde:* El estudio de *Vasavi y colaboradores \(2021\)* demostró que la combinación de redes neuronales artificiales \(ANN\) y algoritmos k\-NN en sistemas de computación en el borde \(*edge computing*\) mejora la precisión del diagnóstico en comparación con la ejecución individual de cada modelo\.

# Desempeño en Enfoques de Aprendizaje Profundo \(Deep Learning\): Los autores analizan que las redes neuronales convolucionales \(CNN\) aplicadas por *Safavi y colaboradores \(2021\)* para el monitoreo en tiempo real de señales de falla multisupervisadas en vehículos autónomos alcanzaron una precisión sobresaliente del 99\.84%\. Igualmente, las arquitecturas combinadas de autoencoders y redes de memoria a largo plazo \(CAE \+ LSTM\) de *Wang y colaboradores \(2021\)* demostraron mejoras sustanciales en la estimación de la vida útil de válvulas eléctricas frente a otros métodos de aprendizaje tradicionales\.

# A pesar de estos excelentes resultados individuales, el análisis final de los autores identifica dos limitaciones críticas compartidas por la literatura: la falta de disponibilidad pública de conjuntos de datos reales debido a las políticas de confidencialidad de las compañías automotrices, y la escasez de datos etiquetados o anotados, lo que dificulta la validación objetiva y la comparación equitativa de los nuevos algoritmos propuestos ante un mismo escenario de prueba\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

Para evaluar y comparar el desempeño de las tecnologías de mantenimiento predictivo \(PdM\) en el sector automotriz, los autores recopilan tanto las métricas de impacto macroeconómico a nivel de planta como las métricas estadísticas y de clasificación reportadas por diversos investigadores en la literatura científica:

- __Métricas de Impacto Industrial y Financiero:__ A nivel macro, la eficiencia de los programas de PdM se mide mediante tasas de reducción de fallas, ahorros operativos y retorno de inversión \(ROI\)1\. El informe del Departamento de Energía de EE\. UU\. y diversas encuestas promediadas revelan que la implementación de PdM permite __ahorrar entre un 8% y un 12%__ en comparación con el mantenimiento preventivo programado1\. Asimismo, las empresas logran __eliminar entre un 70% y un 75% de las averías de activos__, __reducir los costes de mantenimiento entre un 25% y un 30%__, e __incrementar la producción general entre un 20% y un 25%__, generando un __ROI promedio de 10 veces__ la inversión inicial1\.
- __Métrica de Exactitud en la Clasificación de Fallas \(Accuracy\):__ Es la métrica de rendimiento más utilizada para evaluar modelos de diagnóstico y detección de anomalías en los sistemas vehiculares2more\_horiz\. Los resultados de los estudios individuales revisados demuestran que las técnicas avanzadas superan consistentemente a las tradicionales:
	- El modelo híbrido de *Zhou et al\. \(2020\)* \(red neuronal y lógica difusa\) para diagnóstico a bordo de vehículos eléctricos alcanzó una __exactitud del 88%__2\.
	- El algoritmo de *Biddle et al\. \(2021\)*, basado en Máquinas de Vectores de Soporte \(SVM\) para detectar la degradación de sensores en vehículos autónomos, reportó una __exactitud del 75\.35%__3\.
	- El clasificador de Redes Neuronales Convolucionales \(CNN\) de *Safavi et al\. \(2021\)* para el monitoreo en tiempo real de señales de falla multisupervisadas en vehículos autónomos alcanzó una __exactitud sobresaliente del 99\.84%__4\.
	- En la comparación de clasificadores de *Shafi et al\. \(2018\)*, la SVM obtuvo el mejor desempeño sobre cuatro sistemas operativos del vehículo \(ignición, enfriamiento, combustible, etc\.\), con una exactitud que osciló __entre el 96\.6% y el 98\.7%__ \(con un valor reportado del __98\.5%__ en el sistema de combustible\)5\.
	- En las pruebas de *Tessaro et al\. \(2020\)* para motores turbocargados, el método de Bosques Aleatorios \(*Random Forest*\) superó significativamente a la SVM al registrar una __exactitud mínima del 88\.54%__ frente al máximo de __80\.61%__ de la SVM6\.
- __Métrica de Error en Modelos de Estimación de Carga \(SoC\):__ Para modelos de regresión y predicción del Estado de Carga \(SoC\) en baterías de iones de litio, el estudio de *Chandran et al\. \(2021\)* comparó seis algoritmos y demostró que la combinación de Redes Neuronales Artificiales \(ANN\) y Regresión por Procesos Gaussianos \(GPR\) superó a los demás métodos al reportar un fuerte desempeño con una métrica de __85% de error absoluto medio__ \(reflejando la escala de error del estudio original\)7\.

__Comentarios Críticos sobre las Métricas e Implementaciones__

Al analizar de manera crítica las fórmulas, los modelos y las métricas presentados en la revisión de la literatura, se identifican valiosos aciertos metodológicos, pero también vacíos críticos que limitan la aplicabilidad real del artículo:

__1\. Aciertos de la Metodología__

- __La Inclusión del Modelo Matemático de Costes:__ Introducir la ecuación de costes en tiempo continuo de Grall et al\. es un __acierto conceptual excelente__89\. Esta fórmula desglosa matemáticamente el coste acumulativo en función del número de inspecciones, reparaciones preventivas, reemplazos correctivos y la duración de la inactividad de la máquina9\. Permite justificar científicamente que el PdM es el mejor compromiso financiero al minimizar de forma matemática el coste total esperado a largo plazo10\.
- __Enfoque en la Hibridación de Algoritmos:__ Los autores aciertan al destacar y recomendar las implementaciones que fusionan diferentes métodos \(como combinar ANN y k\-NN en el borde11 o autoencoders con redes LSTM12\)\. Las pruebas de los artículos analizados demuestran que estos enfoques híbridos logran mejores exactitudes de diagnóstico en comparación con el uso individual de cada técnica\.

__2\. Limitaciones de las Métricas y "Qué más se pudo hacer"__

- __El Problema Crítico del Desbalance de Clases e Ineficiencia de la Exactitud \(Accuracy\):__ La gran mayoría de los trabajos analizados por los autores basan el éxito de sus modelos en la métrica de exactitud general \(*accuracy*\)2more\_horiz\. En el campo del mantenimiento predictivo, esto constituye un __error metodológico y un sesgo analítico grave__\. Las bases de datos de mantenimiento vehicular están inherentemente desbalanceadas \(las fallas representan menos del 1% de los datos de operación normal\)\. Un modelo inútil que simplemente prediga "no hay falla" logrará una exactitud del 99% si las anomalías representan el 1%\. Los autores debieron criticar esta limitación en la literatura y proponer el uso estandarizado de métricas inmunes al desbalance, tales como la __Sensibilidad \(Recall\)__, la __Precisión específica de clase__, la __F1\-score__ o el __Área Bajo la Curva ROC \(AUC\-ROC\)__, las cuales penalizan adecuadamente los falsos negativos \(el peligro de no predecir una avería catastrófica\)\.
- __Desconexión Absoluta entre el Modelo de Costes y las Métricas de Machine Learning:__ Existe un vacío de integración matemática en el artículo\. Presentan la fórmula del costo continuo de Grall en la introducción9 y las métricas de exactitud de clasificación del aprendizaje automático en las secciones posteriores56, pero __no establecen ninguna relación o fórmula que conecte ambos mundos__\. No se modela de qué manera una tasa de falsos negativos \(fallas no detectadas por el algoritmo\) incrementa el término de reemplazo correctivo \($C\_c$\) y el downtime de inactividad \($d\(t\)$\), o cómo una tasa de falsos positivos \(falsas alarmas del software\) eleva innecesariamente el coste preventivo \($C\_p$ o $C\_i$\)\. El artículo habría aportado un valor científico extraordinario si hubiese propuesto o analizado __métricas de evaluación sensibles al costo \(cost\-sensitive evaluation metrics\)__, que permitieran optimizar los hiperparámetros de los modelos de Machine Learning en función del impacto financiero real en la ecuación de costes de la flota\.
- __Falta de Métricas de Incertidumbre en la Estimación de RUL:__ Al analizar modelos de pronóstico de vida útil remanente \(RUL\) o estado de carga \(SoC\)713, la literatura suele reportar estimaciones puntuales de error\. Los autores omitieron discutir de manera crítica la falta de métricas que cuantifiquen la __incertidumbre de la predicción__ \(como intervalos de confianza o distribuciones de probabilidad del tiempo de falla\)\. En la conducción real y la seguridad vial de automóviles de pasajeros o vehículos autónomos, conocer la varianza y el margen de error de la predicción de RUL es indispensable antes de delegar la toma de decisiones críticas al software\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

Al realizar un examen minucioso de la revisión sistemática de la literatura presentada por los autores, se identifican varios vacíos metodológicos y conceptuales que limitan el alcance científico del artículo:

- __Desconexión Absoluta entre el Modelo de Costes y los Modelos de Inteligencia Artificial:__ Los autores introducen de manera excelente el __modelo de costes en tiempo continuo de Grall et al\. \(2002\)__, detallando cómo se calcula el coste acumulado en función de las inspecciones, las reparaciones preventivas, los reemplazos correctivos y la inactividad de la máquina12\. Sin embargo, en las secciones donde analizan los algoritmos de Machine Learning y Deep Learning, __esta dimensión económica se ignora por completo__3more\_horiz\. La literatura revisada evalúa los modelos basándose estrictamente en métricas estadísticas de exactitud \(*accuracy*\)4more\_horiz, pero el artículo no discute cómo integrar estos algoritmos con la optimización de costes\. No se menciona si un falso negativo \(no predecir una falla catastrófica\) penaliza más al sistema que un falso positivo \(generar una falsa alarma de reparación preventiva\) dentro de la ecuación financiera global12\.
- __Sesgo en la Comparación de Métricas de Exactitud \(Accuracy\):__ El artículo recopila y compara de forma directa los porcentajes de exactitud de diversos estudios \(por ejemplo, el 88% de Zhou et al\.6, el 75\.35% de Biddle et al\.4 o el 99\.84% de Safavi et al\.7\)\. No obstante, __esta comparación carece de rigor metodológico y científico__\. Los modelos fueron evaluados con conjuntos de datos completamente heterogéneos, algunos utilizando datos reales \(RD\) altamente confidenciales89 y otros recurriendo a simulaciones de datos sintéticos \(SD\) bajo entornos controlados4more\_horiz\. Comparar la exactitud de algoritmos probados en condiciones y conjuntos de datos tan dispares no permite concluir de forma objetiva cuál es el método más eficiente\.
- __Falta de Discusión sobre el Desbalance de Clases:__ En el mantenimiento predictivo vehicular de la vida real, las anomalías o fallas mecánicas representan una fracción insignificante \(comúnmente menor al 1%\) de la telemetría recolectada en estado de operación normal11\. Reportar un __99\.84% de exactitud general \(accuracy\)__7 bajo un desbalance de clases severo es una métrica engañosa, ya que un modelo inútil que prediga "no hay falla" de manera constante logrará una exactitud del 99% si las anomalías representan solo el 1% de la base de datos\. Los autores omitieron discutir esta limitación crítica en los trabajos analizados, fallando en recomendar el uso estandarizado de métricas inmunes al desbalance, como la __Sensibilidad \(Recall\)__, la __Precisión__ o el __F1\-score__912\.
- __Omisión de las Restricciones de Cómputo en el Borde \(Edge Computing\):__ Aunque los autores reconocen las limitadas capacidades de cálculo y almacenamiento a bordo de los vehículos para ejecutar diagnósticos en tiempo real6, e introducen la computación en el borde como un pilar tecnológico13, el estudio __no analiza el costo computacional ni la viabilidad de despliegue__ de las redes neuronales profundas \(como CNN o Merged\-LSTM\) en el hardware real del coche1214\. Las arquitecturas complejas exigen una alta demanda de memoria RAM y energía que no ha sido cuantificada críticamente frente a los métodos estadísticos o lineales tradicionales4more\_horiz\.

__Aportes y Propuestas de Mejora al Trabajo de los Autores \(Aportes Nuestros\)__

Con el propósito de mitigar los vacíos identificados en la revisión de Arena et al\. \(2022\) y ofrecer soluciones viables a las barreras operativas descritas \(como el etiquetado y la confidencialidad de los datos9\), planteamos las siguientes contribuciones metodológicas:

- __Diseño de un Marco de Aprendizaje Sensible al Costo \(Cost\-Sensitive Learning\):__ Proponemos unificar formalmente la ecuación del costo total esperado de Grall et al\.2 con las funciones de pérdida \(*loss functions*\) de los algoritmos de Machine Learning\. Al modificar los hiperparámetros de penalización de los clasificadores \(como el parámetro $C$ en las Máquinas de Vectores de Soporte17 o los pesos de clase en las Redes Neuronales18\), el modelo no se entrenará para maximizar una exactitud plana, sino para __minimizar directamente el impacto financiero real en el presupuesto operativo de la empresa__, balanceando de forma óptima el costo de inactividad \($C\_t$\) frente a la prevención excesiva \($C\_p$\)12\.
- __Implementación de Aprendizaje Federado \(Federated Learning\) contra la Confidencialidad de Datos:__ Los autores destacan que la falta de bases de datos públicas debido a las políticas de confidencialidad comercial \(*data gap*\) bloquea el avance de la disciplina9\. Para resolver esta limitación, proponemos un marco de __Aprendizaje Federado__\. Esta arquitectura permite que múltiples compañías automotrices o flotas logísticas entrenen de manera colaborativa un modelo global de mantenimiento predictivo utilizando sus datos de sensores locales privados, __sin necesidad de transferir ni exponer la telemetría confidencial a servidores externos__913\. Solo se comparten las actualizaciones de los gradientes, rompiendo la barrera de confidencialidad de la industria\.
- __Protocolo de Métricas Estandarizadas para Datos Desbalanceados:__ Sugerimos establecer un protocolo de evaluación científica obligatorio para futuros investigadores del área, donde se reemplace el uso de la exactitud \(*accuracy*\)4more\_horiz por métricas robustas\. Proponemos el uso del __Área Bajo la Curva de Precisión y Sensibilidad \(PR\-AUC\)__ y el __F1\-score ponderado__, garantizando que el modelo sea evaluado críticamente por su capacidad para identificar falsos negativos \(el peligro vial de omitir una falla en el motor o frenos\)1319, y no solo por acertar en el estado de conducción normal de la flota\.
- __Uso de Modelos Generativos \(GANs/VAEs\) para Solventar la Falta de Datos Etiquetados:__ Ante la severa problemática de que los datos reales de sensores de vehículos carecen de etiquetas de falla y que la anotación manual es costosa9, proponemos emplear __Redes Generativas Adversarias \(GANs\)__ o __Autoencoders Variacionales \(VAEs\)__\. Entrenando estos modelos generativos con las escasas señales anómalas reales disponibles, se pueden generar flujos de datos sintéticos de alta fidelidad que simulen degradaciones físicas de componentes \(como el estado de carga de baterías o desgaste de frenos\)1920\. Esto proporcionará bases de datos masivas perfectamente etiquetadas para entrenar clasificadores de mantenimiento robustos de forma 100% supervisada921\.

