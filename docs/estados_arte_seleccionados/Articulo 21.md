__Plantilla del Estado del Arte__

__Author \(s\): Ashraf Labib, Coralia Tǎnǎsuicǎ \(Zotic\), Turuna S\. Seecharan y Mihai\-Daniel Roman__

__Títle of paper: Data\-Driven Fleet Optimization Using ML Algorithms and a Decision\-Making Grid Framework__

__Journal: *Applied System Innovation*__

__Volume \(issue\): Volumen 9, Número 2__

__pag – pag \(year\): 1 – 48 \(2026\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

1\. Estilo de Conducción, "Eco\-Driving" e Impacto Energético/Ambiental

La literatura clásica clasifica los estilos de conducción en __calmo, normal y agresivo__\. El __"Eco\-Driving"__ se define como un estilo de conducción calmo caracterizado por la reducción de aceleraciones bruscas, frenadas repentinas y excesos de velocidad\. Los estudios previos demuestran que su adopción tiene un impacto directo y medible:

- Mejora la eficiencia en el consumo de combustible entre un __15% y 25%__\.
- Reduce las emisiones de gases de efecto invernadero \(GEI\) en al menos un __30%__\.
- Promueve de forma directa la __seguridad vial__ en el transporte terrestre\.

2\. Reconocimiento y Predicción de Conductas mediante Machine Learning y AI

La integración de la telemetría en la red del controlador de área del vehículo \(CAN\) permite capturar grandes volúmenes de datos que anteriormente no podían procesarse con métodos clásicos\. Los autores detallan los siguientes hitos de investigación:

- __Wan et al\. \(2024\):__ Utilizaron clasificadores basados en __Random Forest \(RF\) y Adaptive Boosting \(AdaBoost\)__ acoplados con técnicas avanzadas de sobremuestreo como __ADASYN y SMOTE__ para balancear los datos de conducción\. Su modelo, enfocado en secciones de túneles de autopistas, demostró que la combinación de espectros conductuales multivariados y el algoritmo ADASYN\-RF lograban la mayor precisión en el reconocimiento de comportamientos riesgosos\.
- __Rahman et al\. \(2022\):__ Diseñaron un sistema en tiempo real para clasificar el estado de fatiga del conductor \(activo, adormilado, dormido\)\. Implementaron un modelo de __aprendizaje profundo basado en Redes Neuronales Convolucionales \(CNN\)__ que procesa variables biométricas e indicadores visuales \(como el *Eye Aspect Ratio* \- EAR, bostezos y ritmo cardíaco\) desplegado físicamente en un hardware de computación de borde __NVIDIA Jetson Nano__\.
- __Gatteschi et al\. \(2021\):__ Evaluaron algoritmos para la detección de eventos agresivos a partir de datos de teléfonos inteligentes y cajas negras, concluyendo la __superioridad absoluta de las aproximaciones basadas en Machine Learning \(ML\)__ por encima de modelos basados en anomalías o umbrales estáticos, destacando __SVM y Random Forest__ como los algoritmos líderes en rendimiento\.
- __Análisis Telemático Avanzado:__ Estudios recientes consolidan el uso de datos telemáticos con IA como herramientas de alta precisión\. Resaltan que los patrones conductuales cambian según el tiempo, el espacio y las condiciones operativas \(siendo las arrancadas bruscas y frenadas peligrosas los predictores más relevantes\), y que el entorno laboral influye directamente en el desempeño del conductor\.

3\. El Estilo de Conducción Agresivo y su Impacto en el Mantenimiento

La relación directa entre comportamiento del conductor y el desgaste mecánico físico había sido poco explorada hasta estudios recientes\.

- __Mikulic et al\. \(2024\):__ Postularon que el estilo de conducción afecta de forma crítica la aptitud para la circulación vial \(*roadworthiness*\) del vehículo, de manera independiente a su edad o programas de mantenimiento preventivo\. Analizando datos de Inspección Técnica Periódica \(ITP\), determinaron que los __propietarios particulares conducen de forma significativamente menos agresiva__ y logran mejores tasas de aptitud vial que las flotas comerciales propiedad de personas jurídicas\.

4\. Origen, Evolución e Integración Científica de la Grilla de Toma de Decisiones \(DMG\)

La Grilla de Toma de Decisiones \(DMG\) es el núcleo conceptual propuesto en el artículo\.

- __Origen y Estructura:__ Diseñada a finales de la década de 1990, mapea activos físicos en una __matriz de 3 × 3 \(nueve zonas\)__ basada en dos ejes: __frecuencia de falla__ y __tiempo de inactividad \(*downtime*\)__\. Cada cuadrante sugiere una política de mantenimiento adaptativa \(correctiva, preventiva, rediseño, etc\.\)\.
- __Validación Industrial:__ Ha sido aplicada exitosamente en manufactura, pequeñas y medianas industrias \(SMI\), industrias de alimentos, palma aceitera, plantas nucleares e hidroeléctricas, integrándose en sistemas CMMS con resultados probados en reducción de costos de parada y confiabilidad operativa\.
- __Hibridación:__ Estudios previos la han integrado con diagramas Jack\-Knife, la curva de bañera, indicadores de OEE, criticidad de activos, análisis multicriterio \(AHP, MCDM\), control por lógica difusa y algoritmos genéticos\.

5\. Limitaciones Críticas de los Enfoques Tradicionales \(El Vacío Metodológico\)

Los autores señalan que, a pesar de sus ventajas visuales y operativas, __la DMG clásica es una herramienta estática__\. Si no se vincula a flujos de datos dinámicos en tiempo real, pierde relevancia analítica ante sistemas con alta variabilidad\. La investigación de Labib et al\. \(2026\) aborda esta brecha al proponer la primera integración de la DMG con Machine Learning y telemetría dinámica\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

1\. Motivación del Autor y Justificación del Estudio

La motivación central de la investigación de Labib et al\. \(2026\) radica en optimizar los procesos de toma de decisiones operativas y reducir el impacto económico de la gestión de flotas comerciales, donde el combustible representa aproximadamente el __20%__ del costo total de propiedad \(TCO\) y el mantenimiento y reparación suman un __15%__ adicional\. En contextos globales de creciente incertidumbre financiera, el control riguroso de costos tiene un efecto directo y vital para la supervivencia de las empresas de transporte\. Los autores justifican la urgencia del estudio ante la necesidad de desarrollar una arquitectura de Machine Learning que permita a los gerentes de flotas correlacionar de forma directa la telemetría dinámica de conducción \(CAN\) con su verdadero impacto en los costos, permitiendo realizar simulaciones de ahorro en tiempo real\.

2\. Críticas Específicas a Trabajos y Enfoques Anteriores

Los autores validan el carácter original de su propuesta científica delineando severos vacíos metodológicos en los enfoques precedentes:

- __Carácter puramente descriptivo en gestión de flotas:__ Critican que las aproximaciones tradicionales de monitoreo son ineficaces porque tienden a describir los sucesos de forma reactiva en lugar de predecirlos de forma proactiva\. Esto imposibilita capturar la conexión causal entre el comportamiento del conductor y sus consecuencias financieras directas a partir de los datos continuos recopilados\.
- __Complejidad y dimensionalidad inmanejable de los sensores CAN:__ Señalan que, aunque los sensores modernos recolectan millones de registros telemáticos dinámicos, las metodologías analíticas tradicionales o clásicas se ven superadas e incapacitadas de procesar dicha información debido a su alta dimensionalidad y la falta de un entendimiento real sobre qué variables específicas gobiernan la degradación del vehículo\.
- __Vacíos científicos en la Grilla de Toma de Decisiones \(DMG\) clásica:__
	1. __Naturaleza Estática:__ Critican que el marco de la DMG convencional es inherentemente estático, perdiendo validez y capacidad predictiva en tiempo real a menos que se alimente de forma constante de flujos dinámicos de telemetría\.
	2. __Límites de segmentación arbitrarios o puramente heurísticos:__ Censuran que los estudios precedentes definan los límites de las nueve zonas de la matriz de manera empírica, subjetiva o basada en reglas generales, destacando que __existe una falta total de literatura relevante que ofrezca guía o bases científicas__ para determinar una estrategia de segmentación óptima para la grilla\.
	3. __Encajonamiento de Dominio:__ Apuntan que la DMG se ha implementado tradicionalmente solo en sectores industriales y manufactureros cerrados\. Su transferencia al ámbito del comportamiento de conductores y transporte dinámico es prácticamente inexistente en estudios previos\.
- __El dilema entre Explicabilidad e Ingeniería de Dimensionalidad \(PCA\):__ Los autores lanzan una severa crítica técnica al uso indiscriminado de técnicas de reducción de dimensionalidad como el Análisis de Componentes Principales \(PCA\)\. Argumentan que, aunque el PCA elimina la correlación y puede incrementar la precisión estadística teórica, __disminuye de forma catastrófica la explicabilidad del modelo__\. Al agrupar variables en componentes abstractos no legibles, destruye el valor práctico para el gerente de flotas, quien ya no es capaz de identificar qué variables físicas \(ej\. aceleraciones agresivas o frenadas inestables\) debe corregir en el conductor para propiciar la migración a una zona de la matriz menos costosa\.

Tareas en Curso para la Fuente 21:

\- \[x\] Extract and synthesize "Estado del arte" for Source 21 \(Labib et al\., 2026\)

\- \[x\] Publish "Estado del arte" as \`estado\-del\-arte\-v21\.md\`

\- \[x\] Extract and synthesize "Motivación del autor y críticas" for Source 21 \(Labib et al\., 2026\)

\- \[x\] Publish "Motivación y Críticas" as \`motivacion\-critica\-v21\.md\`

\- \[ \] Extract and synthesize "Descripción del aporte del autor" for Source 21 \(Labib et al\., 2026\)

\- \[ \] Extract and synthesize "Proceso para obtener el aporte" for Source 21 \(Labib et al\., 2026\)

\- \[ \] Extract and synthesize "Proceso para resolver el problema \(pruebas y análisis de resultados\)" for Source 21 \(Labib et al\., 2026\)

\- \[ \] Extract and synthesize "Métricas y resultados obtenidos" for Source 21 \(Labib et al\., 2026\)

\- \[ \] Extract and synthesize "Observaciones y críticas suyas al artículo" for Source 21 \(Labib et al\., 2026\)

# Descripción del aporte del autor		\(2 páginas\)

1\. El Problema Central Identificado por los Autores

La gestión de flotas comerciales terrestres sufre de una brecha estructural histórica: __la incapacidad para conectar la telemetría dinámica de los vehículos con el comportamiento del conductor y sus consecuencias financieras de mantenimiento y combustible__\. Los autores señalan que, aunque los sensores modernos recolectan millones de registros dinámicos a través del CAN Bus del vehículo, esta información queda subutilizada\.

Esto se debe a:

- __Alta dimensionalidad y volumen de los datos CAN:__ Lo que satura los métodos analíticos convencionales de los administradores de flotas\.
- __Enfoques reactivos y descriptivos:__ Las herramientas tradicionales solo informan de eventos de taller e ineficiencias cuando ya han ocurrido \(*después de los fallos*\), en lugar de anticiparlos proactivamente\.
- __Falta de causalidad directa conducta\-costo:__ La carencia de marcos matemáticos que vinculen empíricamente hábitos como las aceleraciones bruscas, frenadas inseguras o giros agresivos con el costo específico de repuestos y combustible\.

2\. Impacto de la Avería y los Procesos Suboptimales

- __Impacto en la Empresa \(Nivel Micro\):__ El sector del transporte terrestre representa el __5% del PIB de la Unión Europea__\. En una flota comercial típica, el consumo de combustible equivale al __20% del costo total de propiedad \(TCO\)__, y el mantenimiento mecánico añade un __15%__ adicional\. Juntos, __representan el 35% de los egresos operativos__\. Al no predecir los hábitos destructivos de conducción, las empresas asumen de forma ineficiente un desgaste prematuro y fallas inesperadas en motor, transmisión, neumáticos y frenos, lo que deteriora drásticamente sus márgenes de ganancia\.
- __Impacto en la Sociedad y el Medio Ambiente \(Nivel Macro\):__ La conducción agresiva tiene un impacto directo en la huella de carbono\. La adopción del "Eco\-Driving" \(conducción ecológica\) reduce el consumo de combustible entre un __15% y 25%__, y disminuye las emisiones de gases de efecto invernadero \(CO2\) en al menos un __30%__\. Asimismo, la conducción temeraria de vehículos pesados incrementa los accidentes de tráfico, causando costosos daños materiales e invaluables pérdidas de vidas humanas\.

3\. Descripción del Aporte Metodológico y Tecnológico

Los autores diseñan e implementan un __framework predictivo y prescriptivo de optimización de flotas__, integrando por primera vez en el dominio automotriz el modelo clásico de la __Grilla de Toma de Decisiones \(DMG\) con Machine Learning \(ML\) y telemetría CAN Bus__:

- __La DMG Automotriz Dinámica:__ Redefinieron los ejes tradicionales de la DMG \(frecuencia de falla e inactividad\) para adaptarlos al contexto financiero de las flotas\. El __eje X representa la frecuencia de ingreso al taller__ y el __eje Y el costo monetario real de las reparaciones__\.
- __Segmentación Híbrida de Umbrales:__ Superaron las clasificaciones empíricas o arbitrarias del pasado mediante un __Método de Segmentación Híbrido__ que fusiona percentiles con análisis de saltos absolutos \(*Largest Gap*\)\. Este método híbrido optimizó la distribución interna de las 9 zonas de la grilla y elevó la precisión predictiva de los clasificadores de un 58% inicial a un __93% de exactitud__\.
- __Procesamiento Semántico Multimodal \(LLM \+ K\-Means\):__ Utilizaron el modelo de lenguaje de código abierto __GPT\-Neo 1\.3B__ para traducir texto libre de mecánicos a 13 categorías normalizadas de gastos de mantenimiento\. Esto se acopló con el algoritmo K\-means para aislar 5 clusters conductuales de riesgo y análisis probabilísticos de __Weibull y Kaplan\-Meier__\.
- __Preservación de la Explicabilidad \(XAI\):__ Descartaron el uso de reducciones dimensionales como el PCA para entrenar sus modelos finales, priorizando la interpretabilidad\. Usando __SHAP__, mapearon de forma transparente cómo influyen variables dinámicas específicas \(como las aceleraciones bruscas y excesos de velocidad\) en la asignación del nivel de riesgo\.

4\. Propuestas de Mejora Estratégica Diseñadas

- __Herramienta de Simulación Interactiva en Tiempo Real:__ Permite al administrador de flotas seleccionar un conductor ubicado en la zona de máximo riesgo \(Zona High\-High\), reducir hipotéticamente sus métricas de conducción agresiva en el software y observar al instante cómo migraría a una zona más eficiente de la DMG, calculando de manera directa el ahorro financiero proyectado\.
- __Driver Coaching Selectivo:__ En lugar de planes de capacitación generalizados para todos los conductores, la empresa puede focalizar entrenamientos específicos sobre hábitos de frenada y velocidad media en los grupos de conductores identificados de alto riesgo\.
- __Monitoreo Diferenciado en Rutas Urbanas:__ Los autores demostraron empíricamente que la conducción en zonas urbanas congestionadas \(con frenadas constantes y arranques reiterados a baja velocidad\) es significativamente más dañina mecánicamente para los frenos y la transmisión que la conducción en autopistas\. Propusieron adaptar de forma dinámica las alertas de inspección de los vehículos destinados con mayor frecuencia a áreas céntricas urbanas\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

Proceso para Obtener el Aporte que Considera el Autor

La investigación de Labib et al\. \(2026\) se fundamenta en un flujo analítico estructurado en cinco fases clave, orientadas a transformar la telemetría masiva en decisiones estratégicas de mantenimiento y optimización de costos:

1\. Procesamiento Semántico de Datos \(NLP\)

Para estructurar los registros históricos de taller escritos originalmente en texto libre e idioma rumano por parte de los mecánicos, los autores utilizaron el modelo de lenguaje de gran escala \(LLM\) de código abierto __GPT\-Neo 1\.3B__1\. Este modelo tradujo y clasificó las descripciones en 13 categorías normalizadas de gastos de mantenimiento \(ej\. frenos, motor, suspensión, etc\.\)2, proceso que luego fue validado de manera cuantitativa utilizando un esquema *human\-in\-the\-loop* \(revisión manual de una muestra de control\)13\.

2\. Segmentación Conductual \(K\-Means Clustering\)

Los autores implementaron el algoritmo no supervisado __K\-Means__ para agrupar a la población de conductores en clústeres basados en sus perfiles conductuales \(aceleraciones bruscas, frenadas a diferentes velocidades y giros peligrosos\)45:

- __Fórmulas de Clúster y Centroide:__ $$\\text\{Cluster\}\(x\_i\) = \\arg\\min\_j \\|x\_i \- \\mu\_j\\| \\quad$$6 $$\\mu\_j = \\frac\{1\}\{|c\_j|\} \\sum\_\{x\_i \\in c\_j\} x\_i \\quad$$6
- __Determinación de Clústeres Óptimos:__ Se combinó el __método del codo \(Elbow Plot\)__ y la métrica de __Silhouette Score__ para aislar $k=5$ \(para datos de aceleración\) y $k=7$ \(para comportamiento general\)7more\_horiz: $$s\(i\) = \\frac\{b\(i\) \- a\(i\)\}\{\\max\\\{a\(i\), b\(i\)\\\}\} \\quad$$10
- __Reducción de Dimensionalidad \(PCA\):__ Se aplicó el Análisis de Componentes Principales con fines gráficos y de mitigación de multicolinealidad, demostrando que la componente __PCA1__ captura la agresividad de conducción y __PCA2__ el kilometraje acumulado9more\_horiz\.

3\. Pruebas de Hipótesis y Fiabilidad \(Survival Analysis\)

Para verificar la estabilidad de los grupos y modelar la probabilidad de falla en función de la edad del vehículo, se aplicó:

- __ANOVA y Tukey HSD:__ Para confirmar si las diferencias de gastos mecánicos entre los clústeres conductuales eran significativamente relevantes \($p < 0\.05$\)1314\.
- __Prueba de Chi\-Cuadrado \(__$\\chi^2$__\):__ Para validar la correlación entre la edad de la unidad y su costo/frecuencia de entradas a taller15\.
- __Análisis de Weibull:__ Modelo paramétrico para calcular la evolución de las visitas al taller en función de la edad16: $$F\(t\) = 1 \- e^\{\-\(t/\\lambda\)^\\beta\} \\quad$$17 Donde $\\beta > 1$ evidenció que para vehículos grandes y medianos las fallas se aceleran estrictamente con la edad \(desgaste físico acelerado\), mientras que para vehículos pequeños la tasa es más aleatoria1718\. Se usó __Bootstrap Resampling__ para dar estabilidad al parámetro $\\beta$ ante muestras pequeñas17\.
- __Kaplan\-Meier Survival Curves:__ Estimación no paramétrica de la probabilidad de supervivencia \(tiempo sin requerir taller\) según la categoría de tonelaje1920\.

4\. Umbralización de la Grilla de Toma de Decisiones \(DMG\)

La Grilla \(frecuencia de mantenimiento en el eje X frente a gastos totales en el eje Y\) divide sus ejes en bajo, medio y alto21\. Para evitar límites heurísticos o arbitrarios, los autores compararon tres métodos de umbralización evaluando la precisión de clasificación resultante2223:

- *Percentil\-Based Quantiles \(Tertiles 33 y 66\)*2324\.
- *Largest Gap Method \(Máximos Saltos de Datos consecutivos\)*2325\.
- __Hybrid Segmentation Method \(Ganador\):__ Promedio ponderado que da el doble de peso a los tertiles para lograr fronteras altamente estables y evitar zonas vacías2426: $$\\text\{Threshold\}\_1 = \\frac\{Q\_\{33\} \+ \\text\{Tertile\}\_1 \+ \\text\{Gap\}\_1\}\{3\} \\quad$$27 $$\\text\{Threshold\}\_2 = \\frac\{Q\_\{33\} \+ \\text\{Tertile\}\_2 \+ \\text\{Gap\}\_2\}\{3\} \\quad$$27

5\. Clasificación, Balanceo y Explicabilidad \(XAI\)

- __Algoritmos y Balanceo:__ Se entrenaron 14 clasificadores \(destacando RandomForest, ExtraTrees y XGBoost\)2829\. Para contrarrestar el desbalance de clases de la grilla, aplicaron ruido gaussiano \($\\mu=0, \\sigma=0\.01$\) a observaciones únicas y la técnica __SMOTE__ en el set de entrenamiento2830\.
- __Filtro de Variables Accionables:__ Mediante valores __SHAP__, identificaron que el kilometraje histórico acumulado sesgaba la predicción pero no se podía modificar operativamente2731\. Retiraron estas variables no operacionales y reentrenaron los modelos únicamente con __variables accionables__ \(hábitos de aceleración/frenada, gasto relativo, consumo telemático\), logrando que el clasificador __ExtraTrees__ alcanzara una __exactitud del 86%__ bajo la segmentación híbrida3233\.

Tareas en Curso para la Fuente 21:

\- \[x\] Extract and synthesize "Estado del arte" for Source 21 \(Labib et al\., 2026\) \-> Saved as \`estado\-del\-arte\-v21\.md\`

\- \[x\] Extract and synthesize "Motivación del autor y críticas" for Source 21 \(Labib et al\., 2026\) \-> Saved as \`motivacion\-critica\-v21\.md\`

\- \[x\] Extract and synthesize "Descripción del aporte del autor" for Source 21 \(Labib et al\., 2026\) \-> Saved as \`aporte\-autor\-v21\.md\`

\- \[x\] Extract and synthesize "Proceso para obtener el aporte" for Source 21 \(Labib et al\., 2026\) \-> Saved as \`proceso\-aporte\-v21\.md\`

\- \[ \] Extract and synthesize "Proceso para resolver el problema \(pruebas y análisis de resultados\)" for Source 21 \(Labib et al\., 2026\)

\- \[ \] Extract and synthesize "Métricas y resultados obtenidos" for Source 21 \(Labib et al\., 2026\)

\- \[ \] Extract and synthesize "Observaciones y críticas suyas al artículo" for Sourc

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

1\. El Entorno de Pruebas y Recolección de Datos

Los autores validaron su propuesta metodológica realizando pruebas empíricas sobre una flota real de __91 vehículos de transporte de mercancías__1\. Para un análisis preciso, la flota fue clasificada por su tonelaje en tres segmentos1:

- __Large \(Grandes\):__ 11 camiones pesados \(>12 toneladas\)1\.
- __Midsize \(Medianos\):__ 21 vehículos medianos \(entre 4 y 12 toneladas\)1\.
- __Small \(Pequeños\):__ 59 furgonetas y coches \(<4 toneladas\)2\.

Cada vehículo fue equipado con __dispositivos telemáticos IoT__ conectados al __CAN Bus__ de la unidad, recopilando continuamente datos de acelerómetros \(G\-forces en tres ejes3\), variables de uso \(GPS, kilometraje acumulado, velocidad media45\) y registros de entradas al taller con sus respectivos costos durante un periodo extendido entre enero de 2023 y noviembre de 202446\. Las descripciones escritas en texto libre por los mecánicos fueron categorizadas de forma automática en 13 sistemas de fallas del vehículo mediante el LLM __GPT\-Neo 1\.3B__, validado a través de un esquema de control manual *human\-in\-the\-loop*7more\_horiz\.

2\. Métodos de Validación y Análisis Estadístico

Antes del entrenamiento de los modelos, los autores realizaron pruebas matemáticas para verificar el comportamiento del desgaste físico:

- __Análisis de Supervivencia \(Weibull y Kaplan\-Meier\):__ Demostró que para los vehículos "Large" y "Midsize", las tasas de visitas al taller aumentan drásticamente con la edad \($\\beta > 1$\), evidenciando un desgaste acelerado típico10\. Sin embargo, para la categoría "Small", las fallas se mostraron más distribuidas y menos ligadas a la edad del activo, sugiriendo que factores operativos y hábitos de conducción tienen una influencia preponderante1011\.
- __Prueba de Chi\-Cuadrado \(__$\\chi^2$__\):__ Confirmó que, aunque existe una fuerte relación general entre la edad del vehículo y sus gastos de reparación12, al analizar a nivel de segmento de tonelaje, __no hay una asociación significativa entre la edad física del activo y su posicionamiento en las zonas de la DMG__13\. Esto sustentó la necesidad de buscar variables predictivas de carácter conductual para explicar los costos1314\.

3\. Resultados de las Pruebas Comparativas de la Grilla \(DMG\)

El núcleo experimental evaluó el desempeño de 14 clasificadores de Machine Learning entrenados sobre tres configuraciones de umbrales para segmentar las 9 zonas de la DMG1516\. Los resultados demostraron la efectividad de los distintos métodos:

- __A\. Grilla Basada en Percentiles \(Quantiles clásicos 33% y 66%\):__ Al entrenar los modelos con todas las variables, el mejor algoritmo \(un SVC de kernel lineal\) alcanzó únicamente un __67% de exactitud y 74% de F1\-Score__ debido al severo desbalance de clases de la grilla1718\. Cuando los modelos se entrenaron únicamente con __variables operativas accionables__ \(eliminando variables no modificables como el kilometraje acumulado\), la precisión cayó a un inaceptable __58%__ empleando Random Forest619\.
- __B\. Grilla Basada en Máximos Saltos \(Largest Gap\):__ Este enfoque agrupó los datos de forma tan asimétrica que dejó múltiples zonas de la matriz vacías20\. Para el segmento "Small", el clasificador solo logró predecir 2 de las 9 zonas, inhabilitando este método para la toma de decisiones20\.
- __C\. Grilla Basada en Segmentación Híbrida \(Propuesta de los autores\):__ Al proponer un promedio ponderado que combina quantiles y máximos saltos, la densidad de datos se equilibró de forma óptima21\. Bajo esta segmentación, los resultados fueron sumamente superiores:
	- __Con todas las variables:__ Los modelos de ensamble \(__Random Forest, Extra Trees y Bagging__\) alcanzaron una sobresaliente __exactitud del 93% y un F1\-score de 90%__22more\_horiz\.
	- __Con variables accionables únicamente:__ Al remover las variables de kilometraje histórico y reentrenar los modelos con datos manipulables por la operación \(costo de mantenimiento por km, consumo por km y métricas de conducción agresiva\), el algoritmo __ExtraTrees/Nystroem\+SVC mantuvo una excelente exactitud del 86% \(F1\-score de 79%\)__2526\.

4\. Interpretación y Simulación Práctica \(XAI\)

Utilizando la técnica de explicabilidad __SHAP__, las pruebas revelaron de forma transparente que las variables conductuales como el frenado inseguro a media velocidad y el tiempo de conducción inestable son las que más influyen en clasificar un vehículo en las zonas rojas de alto costo de la DMG2728\.

Esto permitió a los autores diseñar una __herramienta de simulación predictiva en tiempo real__: el gerente de flotas puede reducir hipotéticamente los eventos de frenadas agresivas de un conductor de alto riesgo y observar de manera instantánea cómo el vehículo migraría a una zona más eficiente \(bajo costo y baja frecuencia de taller\) de la DMG, calculando de manera directa el retorno financiero de la capacitación aplicada29\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

1\. Métricas de Desempeño Implementadas y sus Fórmulas

Para evaluar el comportamiento de la flota y el desempeño de los modelos predictivos, los autores implementaron un robusto conjunto de métricas analíticas:

- __Para el Agrupamiento Conductual \(K\-Means\):__ Utilizaron la inercia para trazar el __método del codo__12 y el __Silhouette Score__13, obteniendo un coeficiente de silueta óptimo de __0\.48__ al aplicar Análisis de Componentes Principales \(PCA\)4, frente al 0\.31 sin reducción de dimensiones\.
- __Para las Pruebas de Fiabilidad y Supervivencia:__ Aplicaron el parámetro de forma \($\\beta$\) y de escala \($\\lambda$\) de la __Distribución de Weibull__ para medir la aceleración de fallas con la edad56, evaluando su estabilidad estadística mediante remuestreo __Bootstrap__57 y validación no paramétrica mediante curvas de __Kaplan\-Meier__8more\_horiz\.
- __Para los Clasificadores de la Grilla \(DMG\):__ Descartaron la exactitud \(*Accuracy*\) simple debido al alto desbalance de clases de la matriz11more\_horiz, fundamentando sus decisiones en la métrica __F1\-Score__ sobre cada una de las 9 de zonas de la grilla1415: $$\\text\{F1\-Score\} = 2 \\times \\frac\{\\text\{Precision\} \\times \\text\{Recall\}\}\{\\text\{Precision\} \+ \\text\{Recall\}\}$$

2\. Resultados Obtenidos y Comparación Competitiva

La estrategia de __Segmentación Híbrida__ \(promedio ponderado entre tertiles y saltos de datos\) demostró una superioridad estadística absoluta frente a las segmentaciones tradicionales \(basadas únicamente en percentiles o máximos saltos\)16more\_horiz:

- __Resultados con todas las variables operacionales:__ Bajo la segmentación híbrida, algoritmos de ensamble como __Random Forest, Extra Trees y Bagging__ alcanzaron una sobresaliente __exactitud del 93% y un F1\-score del 90%__1619\. Esto supera drásticamente a la configuración clásica basada en cuantiles, cuyo mejor resultado \(SVC Lineal\) alcanzó únicamente un __67% de exactitud y un 74% de F1\-Score__1220\.
- __Resultados con variables accionables únicamente:__ Al remover variables no modificables \(como el kilometraje acumulado\) y reentrenar los modelos con datos puramente operacionales \(costos por km, consumo telemático y hábitos de conducción agresiva\), el modelo __ExtraTrees__ mantuvo una excelente __exactitud del 86% \(F1\-score del 79%\)__ bajo la grilla híbrida1721, superando ampliamente el modesto __58% de exactitud__ de la grilla de percentiles clásicos17\.

3\. Comentarios Críticos de Viabilidad Metodológica

Aciertos de la Metodología:

1. __Priorización del F1\-Score:__ Debido al fuerte desbalance de clases en la DMG \(donde algunas de las 9 zonas contienen muy pocas observaciones en flotas reales\), la elección del F1\-Score sobre el *Accuracy* global fue matemáticamente correcta para evitar sesgar el clasificador hacia las zonas mayoritarias11more\_horiz\.
2. __Validación no Paramétrica con Kaplan\-Meier:__ Complementar las estimaciones de Weibull con curvas de supervivencia de Kaplan\-Meier permitió analizar el declive de la flota pequeña sin forzarla a una distribución rígida predefinida89\.

Limitaciones y Áreas de Oportunidad \(¿Qué más se pudo hacer?\):

1. __Grave Error Metodológico de Fuga de Datos \(Data Leakage\):__ El estudio detalla explícitamente que *"esta versión de la tubería de entrenamiento introduce la aumentación de datos previo a la partición de entrenamiento\-prueba \(train\-test split\)"*22\. Al aplicar técnicas sintéticas como SMOTE y perturbaciones de ruido gaussiano antes de la separación de los conjuntos, observaciones "gemelas" se distribuyen en ambos sets, provocando un sobreajuste severo y un rendimiento inflado artificialmente \(93%\)16\. Lo correcto era separar el set de prueba primero, y aplicar balanceo de clases únicamente sobre el set de entrenamiento\.
2. __Omisión de Costos de Error Asimétricos:__ En la gestión de flotas, un Falso Negativo \(clasificar a un conductor crítico "High\-High" como seguro "Low\-Low"\) es infinitamente más costoso \(averías catastróficas, consumo excesivo de combustible\) que un Falso Positivo \(reentrenar innecesariamente a un conductor seguro\)\. Los autores debieron incorporar una matriz de penalización de costos dentro de la función de pérdida o utilizar la medida __F2\-Score__ para priorizar la sensibilidad \(*Recall*\) sobre la precisión\.
3. __Uso del Área Bajo la Curva PR \(AUPRC\):__ En lugar de evaluar los modelos bajo un único umbral estático de clasificación de 0\.5, el reporte se habría enriquecido enormemente al incluir métricas continuas e inmunes al desbalance como el AUPRC\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

1\. Observaciones Críticas al Planteamiento del Autor

A pesar de la novedad de integrar Machine Learning con la Grilla de Toma de Decisiones \(DMG\) para la gestión predictiva de flotas1, el diseño experimental de los autores adolece de varias debilidades metodológicas severas:

- __Fuga de Datos Crítica \(Data Leakage\) en el Flujo de Machine Learning:__ Los autores admiten explícitamente haber aplicado técnicas de aumentación de datos \(como el ruido gaussiano y el algoritmo SMOTE\) __antes de realizar la partición de entrenamiento\-prueba \(train\-test split\)__2\. Este es un error metodológico básico y grave en ciencia de datos\. Al interpolar observaciones sintéticas sobre la totalidad del dataset antes de separarlo, se comparte información de la clase minoritaria entre ambos conjuntos, provocando un sobreajuste masivo que infla de forma ficticia la exactitud del modelo al 93%34\.
- __Representatividad Operacional Limitada de la Flota:__ Las pruebas se validan utilizando únicamente una flota de __91 vehículos de una sola compañía transportista__, donde además __más del 70% de las unidades corresponden a la marca Mercedes\-Benz__5more\_horiz\. Esta falta de heterogeneidad impide generalizar las tasas de desgaste o predecir fallas en contextos donde cohabitan múltiples fabricantes y condiciones geográficas variadas\.
- __Simplificación en el Modelado de Desgaste \(Weibull\):__ El análisis de confiabilidad paramétrica mediante la distribución de Weibull y no paramétrica con Kaplan\-Meier evalúa el "tiempo de falla" asociándolo de forma exclusiva con la __edad cronológica de los vehículos en años__8more\_horiz\. En ingeniería automotriz, la degradación física real de componentes está significativamente más correlacionada con las horas de operación activa, el kilometraje total acumulado o las cargas mecánicas de tonelaje transportado, y no con el mero paso del tiempo\.
- __Pérdida de Granularidad Operacional por Discretización:__ Reducir variables continuas de costos de mantenimiento y frecuencias de ingreso al taller a un sistema simplificado de grilla de 3x3 \(nueve zonas discretas\) diluye la sensibilidad analítica de los modelos1213\. Un vehículo ubicado justo en la frontera de una categoría será tratado de forma idéntica a uno situado en el extremo opuesto del cuadrante\.

2\. Aportes Constructivos y Propuestas de Extensión Científica

Para superar estas debilidades y elevar la robustez de la investigación, proponemos los siguientes aportes y extensiones metodológicas:

- __Rediseño de la Tubería con Validación Cruzada Estratificada y SMOTE Integrado:__ Proponemos reestructurar el pipeline de Machine Learning aplicando validación cruzada estratificada de $K$ pliegues \(*Stratified K\-Fold Cross\-Validation*\)\. El balanceo sintético mediante SMOTE y la normalización de variables deben ejecutarse __únicamente dentro de cada pliegue de entrenamiento activo__, manteniendo el pliegue de prueba completamente aislado para reportar métricas de rendimiento reales y libres de fuga de datos\.
- __Framework de Supervivencia de Riesgos Proporcionales de Cox:__ En lugar de realizar análisis univariados de Weibull independientes por tonelaje911, proponemos implementar un modelo multivariado de regresión de Cox\. Esto permitiría estimar la influencia multiplicativa directa y simultánea de múltiples covariables continuas \(como el índice de frenadas inseguras, aceleración lateral media y carga del vehículo\) sobre la tasa de riesgo instantánea \(*hazard rate*\) de ingresar al taller\.
- __Optimización Dinámica de Fronteras DMG Mediante Algoritmos Genéticos:__ Proponemos reemplazar los métodos estadísticos de segmentación estática \(como los quantiles y el *Largest Gap*\)1314 por una optimización dinámica basada en algoritmos genéticos\. En lugar de buscar maximizar la exactitud matemática del clasificador, la función objetivo debe buscar maximizar el retorno económico de la empresa de transporte, ponderando financieramente el impacto de un Falso Negativo frente a un Falso Positivo\.
- __Índice de Salud de Activos Continuo \(Asset Health Score\):__ Proponemos fusionar las variables CAN y los costos en un índice de degradación continuo en tiempo real \(escala de 0 a 100\) en lugar de encajonar los vehículos en 9 bloques estáticos1215\. Esto permitiría proyectar curvas de degradación individuales de cada vehículo y disparar alertas de mantenimiento dinámicas basadas en la condición real\.

