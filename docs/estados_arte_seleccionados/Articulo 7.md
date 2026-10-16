__Plantilla del Estado del Arte__

__Author \(s\): Sasanka Katreddi__

__Títle of paper: *Development of Machine Learning based approach to predict fuel consumption and maintenance cost of Heavy\-Duty Vehicles using diesel and alternative fuels*__

__Journal: __

__Volume \(issue\):__

__pag – pag \(year\):__ __Páginas 1 – 110 \(Año: 2023\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

1\. Modelado de Consumo y Economía de Combustible

La estimación del consumo de combustible es crítica para mitigar las emisiones de gases de efecto invernadero y reducir el costo de operación de las flotas23\. El autor recopila las siguientes investigaciones:

- __Perrotta et al\. \(2017\):__ Aplicaron Máquinas de Soporte Vectorial \(SVM\), Bosques Aleatorios \(RF\) y Redes Neuronales Artificiales \(ANN\) para estimar el consumo de camiones utilizando datos telemáticos y viales4\. El Bosque Aleatorio obtuvo el mejor rendimiento con un error cuadrático medio \(RMSE\) de 4\.64 l/100km y un coeficiente $R^2$ de 0\.875\.
- __Siami\-Irdemoosa y Dindarloo \(2015\):__ Utilizaron una red neuronal con retropropagación para predecir el consumo de camiones de volteo mineros basándose en variables del ciclo de operación como la carga útil y el tiempo de ralentí, determinando que este último influye masivamente en el gasto ineficiente de combustible67\.
- __Soofastaei et al\. \(2016\):__ Desarrollaron un modelo de red ANN para correlacionar el consumo de combustible de camiones mineros con la carga y la velocidad de desplazamiento, aplicando posteriormente un Algoritmo Genético \(GA\) para optimizar la eficiencia de conducción8\.
- __Bodell et al\. \(2021\):__ Compararon algoritmos de regresión lineal, k\-NN y redes neuronales utilizando datos simulados y operativos, observando que la red neuronal con optimizador Adam obtuvo el menor error en datos simulados9\.
- __Wysocki et al\. \(2019\):__ Evaluaron el modelado de consumo basándose en puntos de operación dinámicos del motor \(velocidad y torque en intervalos de milisegundos\) y demostraron que las redes ANN logran un gran rendimiento predictivo aun con pocos datos de entrenamiento1011\.
- __Schoen et al\. \(2019\):__ Desarrollaron una red neuronal para predecir el consumo promedio de vehículos pesados basada en ventanas de distancia \(1, 2 y 5 km\), reportando que la ventana de 1 km alcanzaba la mayor precisión con un coeficiente R² de 0\.9111more\_horiz\.

2\. Estimación de Emisiones Contaminantes

Debido a las estrictas regulaciones y la complejidad de los modelos físicos, el uso de técnicas basadas en datos ha ganado gran relevancia en la estimación de gases nocivos1415:

- __Pillai et al\. \(2022\):__ Diseñaron Redes Neuronales Profundas \(DNN\) para predecir las emisiones de óxido de nitrógeno \(NOx\) a la salida del motor y en el tubo de escape utilizando datos de dinamómetro16\. Sus modelos alcanzaron coeficientes R² de 0\.99 para NOx del motor y 0\.92 en el escape utilizando variables de temperatura de reducción catalítica \(SCR\) y flujo de escape17\.
- __Mohammadhassani et al\. \(2012\):__ Implementaron una red ANN con algoritmo de entrenamiento Levenberg\-Marquardt para la predicción de NOx basándose únicamente en velocidad del motor, temperatura de admisión de aire y masa de combustible, logrando un coeficiente R² de 0\.8918\.
- __Wei et al\. \(2022\):__ Propusieron un modelo de ensamble de tipo *Super Learner* \(integrando Random Forest, XGBoost, LightGBM y CatBoost\) logrando estimar con alta precisión las emisiones de CO2 y NOx con coeficientes R² de 0\.94 y 0\.84, respectivamente19\.
- __Yu et al\. \(2021\):__ Utilizaron un enfoque híbrido combinando el algoritmo CEEMDAN con redes LSTM para descomponer señales de emisión de NOx a diferentes frecuencias, logrando un coeficiente R² de 0\.982021\.

3\. Conducción Autónoma y Pelotones de Camiones \(*Truck Platooning*\)

El control dinámico de camiones que viajan acoplados de forma virtual es un área de vanguardia22:

- __Yang, Peng y Sun \(2021\):__ Desarrollaron un modelo de control de pelotones vehiculares basado en aprendizaje por refuerzo con el gradiente de política determinista profundo \(DDPG\) para ajustar dinámicamente la velocidad y mantener posiciones relativas seguras frente a colisiones en carretera2324\.
- __Zhang, Ouyang, Ren y Liu \(2021\):__ Propusieron modelos de redes neuronales convolucionales de bajo costo de cómputo \(como YOLOv3\-tiny\) acoplados a sensores LiDAR para la detección de obstáculos en entornos portuarios2425\.
- __Wang et al\. \(2022\):__ Diseñaron un sistema inteligente para camiones de carretera que integra simulaciones de tráfico realistas con planificadores de trayectoria entrenados mediante aprendizaje por refuerzo26\.

4\. Mantenimiento Predictivo y Diagnóstico Inteligente

El cambio del mantenimiento reactivo al mantenimiento predictivo \(PdM\) busca prolongar el ciclo de vida seguro de los componentes y evitar paradas costosas de flota2728:

- __Prytz et al\. \(2015\):__ Emplearon algoritmos de minería de datos \(KNN, C5\.0 y Random Forest\) sobre los registros de telemetría de Volvo para predecir de forma temprana las fallas en compresores de aire2829\.
- __Revanur et al\. \(2020\):__ Diseñaron un autoencoder apilado en paralelo para realizar una reducción masiva del volumen de datos de alta dimensión \(reducción del 99\.7%\), facilitando el cálculo eficiente de la Vida Útil Remanente \(RUL\) a bordo del camión30\.
- __Chen et al\. \(2019\):__ Desarrollaron redes convolucionales profundas \(DCNN\) que integraban datos históricos de mantenimiento con información climática geográfica \(GIS\) para estimar el tiempo entre fallas \(TBF\) con un error promedio de 363 días3132\.
- __Sun, Xu y Zhang \(2019\):__ Implementaron modelos de Naive Bayes, árboles de decisión y SVM para detectar anomalías de sensores en tiempo real mediante un algoritmo CNN de reconstrucción de comportamiento de señal33more\_horiz\.
- __Rengasamy et al\. \(2020\):__ Evaluaron redes LSTM y GRU bidireccionales con funciones de pérdida calibradas dinámicamente según la escasez de fallas, logrando predecir la degradación de turbinas de gas utilizando el conjunto de datos de Scania3637\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

__1\. Limitaciones generales y dependencia de datos no reales__

La motivación fundamental del autor para llevar a cabo esta investigación radica en la urgente necesidad de reducir las emisiones contaminantes y optimizar los costos de operación en el transporte de carga pesada, los cuales impactan de manera directa el costo total de propiedad \(TCO\) para los operadores de flotas\. Al examinar el estado del arte, el autor justifica su aporte criticando que la gran mayoría de los estudios existentes están severamente limitados debido a la __falta de disponibilidad de datos reales__ del sector automotriz\. Señala que la literatura previa se ha confinado a utilizar __datos sintéticos o datos recopilados en entornos de laboratorio__ bajo condiciones muy específicas, lo cual impide capturar las verdaderas dinámicas de la conducción en carretera en el mundo real\.

__2\. Críticas en el modelado del consumo de combustible y estimación de emisiones__

El autor sostiene que las metodologías convencionales basadas en la física o en análisis estadísticos tradicionales son sumamente lentas y menos precisas en comparación con el aprendizaje automático\. Sin embargo, dirige críticas puntuales a los trabajos de machine learning desarrollados hasta la fecha:

- __Exceso de variables complejas y ruido:__ Muchos estudios previos de modelado de combustible se tornan imprácticos porque dependen del monitoreo de una cantidad excesiva de sensores que terminan por introducir ruido al modelo\.
- __Exclusión de variables externas críticas:__ El autor critica que investigaciones previas limiten su análisis a variables mecánicas básicas del motor o la carretera\. Sostiene que omitir factores externos de vital importancia como las variaciones climáticas, los datos de geolocalización \(GPS\) o el comportamiento del conductor compromete significativamente la precisión y aplicabilidad práctica de los resultados\.
- __Falta de representatividad y especificidad:__ Ciertas investigaciones se centran en el análisis de un único vehículo de prueba o se restringen a parámetros mecánicos de un solo tipo de motor, ignorando que las emisiones y el consumo son altamente dependientes de la vocación del camión, el combustible empleado, su edad y las fluctuaciones reales de la ruta\.

__3\. Críticas y vacíos en el ámbito del mantenimiento y costos de operación__

La principal justificación del trabajo en el área de mantenimiento surge de un __notable vacío en la literatura respecto a la modelación de costos financieros__:

- __Enfoque exclusivo en fallas mecánicas y vida útil:__ El autor critica que las investigaciones anteriores se limiten a estimar la vida útil restante \(RUL\), el tiempo transcurrido entre mantenimientos \(TBM\) o las anomalías en el funcionamiento de componentes mecánicos individuales\. Sostiene que existe una escasez casi total de estudios orientados a estimar y proyectar el costo promedio por milla, métrica clave para la planificación financiera de flotas\.
- __Uso de estimaciones teóricas en vehículos de combustible alternativo \(AFV\):__ La literatura previa sobre el costo de mantenimiento de tecnologías alternativas suele basarse en programas de mantenimiento sugeridos por los fabricantes \(OEM\) o en tasas de falla teóricas asumidas de forma genérica\. El autor critica la ausencia de estudios empíricos que involucren la participación real y a gran escala de flotas comerciales para recopilar y comparar de manera directa los costos de vehículos diésel frente a tecnologías de gas natural o propano\.
- __Sesgo de marcas o bases de datos restrictivas:__ Se critica que varios estudios importantes se enfoquen únicamente en datos proporcionados por un único fabricante \(como Volvo\), lo cual impide generalizar los hallazgos a toda la industria dado que los distintos fabricantes emplean tecnologías de motorización y sistemas de postratamiento sumamente diversos\.

__4\. Justificación metodológica: el problema de los datos agrupados__

Finalmente, el autor justifica la selección de su enfoque metodológico criticando los supuestos de los modelos de machine learning convencionales\. Argumenta que la mayoría de los modelos estándar asumen que las observaciones son independientes e idénticamente distribuidas \(i\.i\.d\.\), supuesto que se viola sistemáticamente al analizar datos longitudinales y agrupados de flotas reales\. En este contexto, critica las siguientes alternativas de modelado:

- __Modelos globales únicos:__ Son incapaces de capturar las características particulares e idiosincrasias de cada clúster de datos \(por ejemplo, las diferencias operativas drásticas entre un camión de basura y un camión de larga distancia\)\.
- __Modelos individuales por clúster:__ Requieren conjuntos de datos masivos y específicos para cada subgrupo, lo que resulta inviable dada la escasez de datos empíricos para ciertas tecnologías, impidiendo además el aprendizaje cruzado y la transferencia de conocimiento entre poblaciones de datos\.

Por todo esto, la investigación se justifica en la necesidad de diseñar un modelo de efectos mixtos \(MERF\) y un ensamble de superaprendizaje \(Super Learner\) que utilicen datos reales de telemetría y registros financieros reales provistos por empresas operadoras de flotas\. De esta forma, el autor llena de manera directa estos vacíos críticos para facilitar decisiones de adquisición que optimicen el TCO y promuevan la viabilidad económica de las tecnologías limpias\.

# Descripción del aporte del autor		\(2 páginas\)

__1\. Definición y Contextualización del Problema__

El transporte de carga pesada y mediana juega un rol crucial en la economía global; sin embargo, representa uno de los desafíos ambientales y operativos más críticos de la actualidad12\. En los Estados Unidos, el sector del transporte es responsable de aproximadamente el __27% de las emisiones totales de gases de efecto invernadero \(GEI\)__, tales como el dióxido de carbono \($CO\_2$\), el metano \($CH\_4$\) y los óxidos de nitrógeno \($NO\_x$\)12\. Dentro de este sector, __los vehículos de carga pesada y mediana \(HDV\) generan el 26% de las emisiones__, a pesar de que constituyen únicamente el __4% de la flota vehicular en las carreteras__2\. Esta desproporción agrava el calentamiento global e introduce contaminantes atmosféricos suspendidos que amenazan gravemente la salud humana1\.

Paralelamente, el transporte terrestre es un consumidor masivo de energía, acaparando el __28% de la energía total consumida en los Estados Unidos__3\. Los camiones de carga pesada representan el __18% del uso de energía y el 17% del consumo de petróleo__ en este país4\. Para mitigar estos impactos, agencias reguladoras como la EPA \(Agencia de Protección Ambiental de EE\. UU\.\) y la NHTSA han impuesto estándares de eficiencia de combustible cada vez más estrictos, obligando a los fabricantes a reducir el consumo de combustible y las emisiones de gases de efecto invernadero en un __10% para vehículos vocacionales__5\. No obstante, la implementación de sistemas de postratamiento de gases sumamente complejos en camiones diésel tradicionales para cumplir con estas normativas ha disparado las tasas de falla de componentes mecánicos y los costos de mantenimiento preventivo y correctivo67\.

__2\. El Impacto del Problema a Nivel Empresarial y Social__

- __Impacto Financiero y Operativo en las Empresas \(Flotas\):__ Para las empresas de gestión de flotas, los costos operativos impactan directamente sobre el Costo Total de Propiedad \(TCO\)89\. Aproximadamente __el 24% del costo por milla de un camión comercial se destina al combustible, mientras que el 7% se consume en mantenimiento y reparaciones__8\. En sectores industriales específicos, __los costos de mantenimiento pueden representar entre el 15% y el 60% del costo total de los bienes producidos__10\. Una mala planificación del mantenimiento regular y la imprevisibilidad de las fallas mecánicas provocan paradas imprevistas \(tiempo de inactividad o *downtime*\), lo cual genera pérdidas financieras masivas y reduce la confiabilidad logística1011\. Aunque la transición hacia vehículos de combustibles alternativos \(AFV\) como el gas natural, el propano o la electricidad ofrece una combustión libre de hollín y una reducción de emisiones, las flotas comerciales se muestran reticentes a adoptarlos6more\_horiz\. Esto se debe a la __incertidumbre en torno al costo real de mantenimiento y reparación a lo largo del ciclo de vida del vehículo__ y a la falta de datos empíricos robustos sobre el comportamiento de estas tecnologías en diferentes vocaciones12more\_horiz\.
- __Impacto en la Sociedad y el Medio Ambiente:__ A nivel social, la dependencia continua de combustibles fósiles no solo acelera el cambio climático global, sino que también compromete la seguridad energética nacional al incrementar la necesidad de importaciones de petróleo1\. Los contaminantes de escape derivados de la combustión diésel impactan desproporcionadamente la salud en áreas urbanas116\. Cada pequeña mejora en la eficiencia energética y la reducción de emisiones del transporte pesado genera un impacto masivo y positivo en la salud pública y en la sostenibilidad económica general117\.

__3\. El Aporte Metodológico y Tecnológico del Autor__

Para resolver la desconexión entre las metas de reducción de emisiones y la viabilidad financiera de las flotas, el autor realiza contribuciones científicas significativas estructuradas en tres vertientes principales:

__A\. Creación de una Base de Datos Empírica Sin Precedentes__

El autor critica que la literatura previa se ha limitado al uso de datos sintéticos o pruebas de laboratorio controladas que no reflejan el comportamiento real de los vehículos en carretera18\. En colaboración con el Centro de Combustibles Alternativos, Motores y Emisiones \(CAFEE\) de la Universidad de West Virginia y diversas empresas de gestión de flotas, el autor lideró la recopilación de __registros de telemetría en tiempo real y bitácoras financieras detalladas de mantenimiento__1920\. La base de datos cruda incluyó __19,641 registros de mantenimiento__ de vehículos diésel y de combustible alternativo \(gas natural, propano, celdas de hidrógeno y eléctricos\) clasificados en múltiples actividades o vocaciones \(buses escolares, camiones de entrega, camiones de basura, camiones de movimiento de mercancías y buses de tránsito\)1921\. Tras un exhaustivo proceso de filtrado de ruido, imputación de datos faltantes y consolidación de costos duplicados, se obtuvo una base de datos de __4,910 instancias altamente robustas__ para el modelado matemático22more\_horiz\.

__B\. Modelo Predictivo de Consumo de Combustible Basado en Redes Neuronales de Pocos Parámetros__

El autor desarrolló un modelo de __Red Neuronal Artificial \(ANN\)__ de tipo *feed\-forward* con algoritmo de retropropagación para estimar el consumo de combustible instantáneo y acumulado por viaje25more\_horiz\. A diferencia de modelos anteriores que dependían de docenas de sensores propensos a introducir ruido y sobreajuste, el autor demostró mediante técnicas de Eliminación Recesiva de Características \(RFE\) y Regresión Ridge que es posible lograr predicciones altamente precisas utilizando únicamente __tres variables dinámicas de fácil acceso__:

1. Carga del motor \(Engine Load %\)28
2. Velocidad del motor \(Engine Speed \- rpm\)28
3. Velocidad del vehículo \(Vehicle Speed \- km/h\)28

El modelo ANN optimizado alcanzó un __coeficiente de determinación \(__$R^2$__\) de 0\.7806 en datos de prueba no vistos__, superando significativamente a algoritmos tradicionales como la Regresión Lineal Múltiple \($R^2 = 0\.7340$\) y el Random Forest \($R^2 = 0\.7210$\)2930\. Además, al ser evaluado en diferentes marcas de motores \(como Cummins, Navistar y Paccar\), el modelo demostró una excelente capacidad de generalización y facilidad de ajuste fino \(*fine\-tuning*\)3132\.

__C\. Modelo de Ensamble Super\-Learner para Costos de Mantenimiento en Camiones de Entrega__

Para predecir el costo de mantenimiento por milla en camiones de entrega de combustible dual \(diésel y gas natural\), el autor desarrolló una estructura de ensamble híbrido denominada __Super\-Learner__33\. Este modelo apila predicciones de nivel 1 de algoritmos base como *XGBoost* y *Random Forest*, y las fusiona mediante un meta\-modelo de regresión lineal ponderada3334\. El Super\-Learner alcanzó un __error absoluto medio \(MAE\) extremadamente bajo de $0\.0068 dólares por milla__ y un $R^2$ de __99\.8% en validación cruzada__, logrando predecir con notable precisión el comportamiento real de los costos acumulados a lo largo del envejecimiento de la flota35more\_horiz\.

__D\. Modelo de Bosques Aleatorios de Efectos Mixtos \(MERF\) para Datos Agrupados__

Dado que las flotas comerciales operan en condiciones heterogéneas, los modelos convencionales de Machine Learning fallan al mezclar datos de diferentes camiones38\. Un camión de basura opera con ciclos de parada y arranque frecuentes a bajas velocidades, mientras que un camión de movimiento de mercancías viaja a velocidades constantes en autopistas3839\. Para abordar esta estructura de datos longitudinalmente agrupada, el autor propuso un modelo __Mixed Effects Random Forest \(MERF\)__4041\. El modelo MERF utiliza el algoritmo de Expectación\-Maximización \(EM\) para descomponer la variable objetivo en:

- __Efectos Fijos:__ Patrones globales de envejecimiento y kilometraje aprendidos mediante un bosque aleatorio no paramétrico41more\_horiz\.
- __Efectos Aleatorios:__ Variaciones idiosincrásicas específicas del tipo de combustible, vocación y prácticas de mantenimiento de cada operador, modeladas linealmente4144\.

Este modelo unificado demostró una flexibilidad asombrosa, permitiendo predecir con precisión los costos de mantenimiento de clústeres no vistos durante el entrenamiento \(como buses de tránsito, logrando un $R^2$__ de 95\.46%__ en datos de prueba de esta vocación\)4546\.

__4\. Impacto Práctico del Aporte en las Empresas y la Sociedad__

El aporte del autor proporciona herramientas de software robustas de alta aplicabilidad industrial:

- __Para las Empresas de Transporte:__ Los modelos desarrollados permiten predecir con precisión el Costo Total de Propiedad \(TCO\) futuro antes de adquirir un vehículo4047\. Al ingresar parámetros como la vocación del camión, el combustible y la región de operación, las empresas pueden evaluar de forma predictiva si un camión de combustible alternativo \(como gas natural o propano\) será financieramente viable a largo plazo en comparación con el diésel40\. Por ejemplo, la investigación empírica del autor demostró que __los vehículos de gas natural presentan costos de mantenimiento significativamente menores en comparación con los diésel__ en aplicaciones de entrega urbana, debido a que estos últimos sufren de un desgaste prematuro y costoso en sus complejos sistemas de postratamiento de gases de escape y recirculación \(EGR\)48more\_horiz\. Esto elimina la barrera del "desconocimiento financiero" y fomenta la toma de decisiones basada en datos empíricos de telemetría real en lugar de estimaciones teóricas de los fabricantes1551\.
- __Para la Sociedad y las Políticas Públicas:__ Al viabilizar y acelerar la transición económica hacia combustibles más limpios, el trabajo del autor contribuye directamente a la reducción de las emisiones de gases de efecto invernadero y a la mitigación de los impactos de la contaminación del aire en la salud de las comunidades urbanas152\. Asimismo, la optimización predictiva del consumo de combustible por viaje y la detección de anomalías mecánicas tempranas reducen el desperdicio energético, promoviendo un ecosistema de transporte pesado sostenible y alineado con los objetivos globales de descarbonización153\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

__Fase 1: Recopilación, Limpieza y Filtro de Datos \(Feature Engineering\)__

El punto de partida consiste en la recolección de datos empíricos de telemetría y registros financieros reales en el laboratorio CAFEE de la Universidad de West Virginia7more\_horiz\. El proceso de acondicionamiento de los datos se rige por las siguientes reglas:

1. __Remoción de arranques en frío:__ Se eliminan los primeros 300 segundos de cada viaje de telemetría para evitar sesgos por valores mecánicos por defecto de los sensores10\.
2. __Imputación y descarte:__ Se descartan columnas con más del 80% de valores faltantes y se imputan valores intermitentes empleando el método del último valor conocido o asignando cero10\.
3. __Análisis de valores atípicos:__ Se aplican técnicas basadas en el __Z\-score__ y el __rango intercuartílico \(IQR\)__ para identificar anomalías originadas por fallas en sensores, preservando manualmente aquellos picos de costos elevados que representan reparaciones mecánicas correctivas reales1112\.
4. __Reducción de multicolinealidad:__ En el caso del combustible, tras observar que variables como la posición del pedal del acelerador, el torque real y la potencia del motor estaban altamente correlacionadas \($r \\geq 0\.85$\), se emplea la Eliminación Recesiva de Características \(RFE\) y la Regresión Ridge para seleccionar únicamente las tres variables dinámicas de mayor peso predictivo: __Carga del motor \(%\)__, __Velocidad del motor \(rpm\)__ y __Velocidad del vehículo \(km/h\)__13more\_horiz\.
5. __Codificación y derivación de variables:__ Para el modelado de costos se aplica codificación *one\-hot* a variables categóricas \(como el tipo de combustible o región\) y se calculan variables complejas adicionales como la edad del vehículo, días transcurridos entre mantenimientos \(TBM\) y el índice de congestión vial \(RCI\)1617\.

__Fase 2: Trip\-Based Fuel Consumption Model \(Modelado de Combustible\)__

Para predecir el consumo acumulado e instantáneo de combustible por viaje, el autor implementa una __Red Neuronal Artificial \(ANN\) de tipo Multi\-Layer Perceptron \(MLP\)__1819\.

- __Estructura de la Red:__ Consta de una capa de entrada con 3 neuronas \(Carga del motor, velocidad del motor y velocidad del vehículo\)1520, dos capas ocultas \(con 6 y 8 neuronas respectivamente\)20 que emplean la función de activación __ReLU \(Rectified Linear Unit\)__21, y una capa de salida con una sola neurona para estimar el flujo de combustible instantáneo \(L/seg\)1520\.
- __Algoritmo de entrenamiento:__ Emplea el algoritmo de __retropropagación \(Backpropagation\)__21 con optimizador Adam a una tasa de aprendizaje de 0\.0001 durante 100 épocas22\. El consumo total por viaje se obtiene integrando numéricamente el flujo estimado de combustible acumulado por segundo frente a la distancia total recorrida2324\.

__Fase 3: Estructura Ensamble Super\-Learner para Costos de Mantenimiento__

Con el propósito de predecir el costo por milla en camiones de entrega, el autor diseña un modelo de ensamble apilado \(__Super\-Learner__\) que aprovecha las fortalezas de múltiples algoritmos25:

1. __Nivel 1 \(Modelos base\):__ Se entrenan en paralelo algoritmos heterogéneos como __Random Forest \(RF\)__26 y __Extreme Gradient Boosting \(XGBoost\)__26\.
2. __Esquema de Validación Cruzada \(K\-Fold CV\):__ Se aplica un esquema de validación cruzada de 5 pliegues para generar predicciones sobre datos de prueba fuera del pliegue \(*out\-of\-fold*\), evitando el sobreajuste y garantizando la generalización27\.
3. __Nivel 2 \(Meta\-modelo\):__ Las predicciones de los modelos de nivel 1 se apilan y ponderan mediante un meta\-modelo de __Regresión Lineal Múltiple__2528, el cual optimiza una combinación lineal de los estimadores base para minimizar el error absoluto medio \(MAE\) final en el conjunto de validación28\.

__Fase 4: Mixed Effects Random Forest \(MERF\) para Datos Clustered__

Para procesar bases de datos con estructuras de datos agrupadas longitudinalmente \(donde cada vehículo o vocación conforma un subgrupo correlacionado y no independiente\), el autor formula y desarrolla un algoritmo __MERF__2930\. El modelo matemático unificado se define formalmente como:

$$y\_i = f\(X\_i\) \+ Z\_i b\_i \+ \\epsilon\_i$$30

Donde:

- $y\_i$ es el vector de respuestas \(costo por milla\) para las observaciones del clúster $i$30\.
- $f\(X\_i\)$ representa la función de efectos fijos globales, la cual es aprendida de forma no paramétrica empleando un __Bosque Aleatorio \(Random Forest\)__3031\.
- $Z\_i$ es la matriz de covariables para los efectos aleatorios específicos del clúster30\.
- $b\_i$ representa el vector de coeficientes de efectos aleatorios para el clúster $i$ \(con distribución normal $b\_i \\sim N\(0, D\)$\)3031\.
- $\\epsilon\_i$ representa el término de error residual estocástico \($\\epsilon\_i \\sim N\(0, R\_i\)$\)3031\.

Para ajustar este modelo de efectos mixtos de forma no paramétrica, el autor implementa un algoritmo de __Expectación\-Maximización \(EM\)__ estructurado en los siguientes pasos iterativos hasta alcanzar su convergencia3132:

1. Inicializa los parámetros de varianza \($\\sigma^2$\), coeficientes aleatorios \($\\hat\{b\}\_i$\) y la matriz de covarianza de efectos aleatorios \($\\hat\{D\}$\)33\.
2. Calcula la variable objetivo ajustada por los efectos aleatorios conocidos: $y^\*\_i = y\_i \- Z\_i\\hat\{b\}\_i$33\.
3. Entrena el modelo de efectos fijos no paramétrico $f\(X\_\{ij\}\)$ empleando muestras de *bootstrap* en el Random Forest33\.
4. Estima el nuevo vector de coeficientes aleatorios $\\hat\{b\}\_i$ para cada grupo a partir de las predicciones arrojadas por el Random Forest33\.
5. Actualiza los valores de la covarianza $\\hat\{D\}$ y la varianza residual $\\hat\{\\sigma\}^2$ del modelo32\.
6. Evalúa la convergencia del algoritmo monitoreando la función de __Log\-Verosimilitud Generalizada \(GLL\)__32:

$$GLL\(f, b|y\) = \\sum\_\{i=1\}^\{n\} \\left\\\{ \[y\_i \- f\(X\_i\) \- Z\_i b\_i\]^T R\_i^\{\-1\} \[y\_i \- f\(X\_i\) \- Z\_i b\_i\] \+ b^T\_i D^\{\-1\} b\_i \+ \\log|D| \+ \\log|R\_i| \\right\\\}$$32

A través de este sofisticado ecosistema matemático, el autor logra un modelo flexible y altamente predictivo capaz de inferir tanto para clústeres conocidos como para grupos completamente nuevos e inéditos en el entrenamiento34\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# 1\. Estrategia y Metodología de Pruebas

# La estrategia de pruebas del autor se dividió en tres grandes vertientes para validar de forma independiente cada uno de los modelos propuestos:

# A\. Pruebas del Modelo de Consumo de Combustible

# Partición de Datos: El conjunto de datos recopilado de un primer camión comercial se dividió en una porción mayoritaria dedicada exclusivamente al entrenamiento del modelo y una porción menor destinada a verificar la generalización\.

# Evaluación con un Viaje Independiente: El modelo ya entrenado se sometió a una prueba ciega utilizando los datos de telemetría de un viaje completo realizado por un segundo vehículo diferente, evaluando su capacidad para predecir tanto el consumo de combustible segundo a segundo como el acumulado total del trayecto\.

# Transferencia de Aprendizaje y Ajuste Fino \(*Fine\-Tuning*\): Para comprobar la versatilidad de la red neuronal, el autor probó el modelo base entrenado en motores de un fabricante específico sobre datos de vehículos equipados con motores de otros fabricantes totalmente distintos\. Finalmente, evaluó el impacto de un proceso de ajuste fino utilizando una pequeña cantidad de datos nuevos procedentes de camiones de carga de otra marca para observar la mejora en la precisión predictiva antes y después de dicha calibración\.

# B\. Pruebas del Modelo de Costos de Mantenimiento en Camiones de Entrega

# Esquema de Validación Cruzada: Con el fin de evitar el sobreajuste y garantizar la robustez del ensamble de súper\-aprendizaje, el autor implementó una validación cruzada de múltiples pliegues sobre el conjunto de entrenamiento de los camiones de entrega\. Esto implica entrenar los modelos base en diferentes particiones de los datos y evaluar sus predicciones acumuladas\.

# Evaluación de Modelos Competidores: Se realizaron pruebas comparativas evaluando simultáneamente algoritmos individuales de regresión lineal, máquinas de soporte vectorial, vecinos más cercanos, redes neuronales tradicionales y árboles de decisión \(como bosques aleatorios y potenciación de gradiente\) frente al ensamble híbrido propuesto\.

# Prueba con Vehículos Testigo de Larga Trayectoria: Se apartaron intencionalmente registros correspondientes a vehículos testigo \(uno propulsado por diésel y otro por gas natural\) con historiales de mantenimiento que cubrían un largo periodo de años para evaluar la precisión en la proyección de la evolución de costos conforme envejecía la flota\.

# C\. Pruebas del Modelo de Efectos Mixtos \(MERF\)

# Estrategia de Exclusión de Vehículos por Clúster: Para evaluar el comportamiento del modelo ante variaciones idiosincrásicas, se extrajo de forma aleatoria un vehículo completo por cada combinación de actividad \(vocación\) y tipo de combustible para que actuara como conjunto de prueba no visto\.

# Prueba en Clústeres Completamente Nuevos: Con el objetivo de simular un escenario del mundo real donde no se disponía de datos históricos de entrenamiento para una aplicación específica, el autor reservó de forma íntegra los datos de una vocación particular \(autobuses de tránsito\) para utilizarlos únicamente en la fase de prueba, evaluando si el modelo MERF podía inferir adecuadamente basándose únicamente en los efectos fijos globales aprendidos de otras poblaciones\.

# 2\. Análisis de los Resultados Obtenidos

# El autor analizó los resultados utilizando exclusivamente métricas estándar de regresión, tales como el coeficiente de determinación, el error absoluto medio y el error cuadrático medio, representados mediante gráficos de dispersión de valores medidos contra estimados e históricos de pérdidas\.

# A\. Desempeño del Modelado de Combustible

# El análisis de los resultados demostró que la red neuronal artificial de tipo perceptrón multicapa logró capturar con notable precisión las complejas dinámicas no lineales de la combustión interna\. Al comparar las curvas de consumo acumulado frente a la distancia, las predicciones de la red neuronal se alinearon casi a la perfección con las mediciones físicas reales, mientras que el modelo de regresión lineal tendió a sobreestimar el consumo y el modelo de bosque aleatorio tendió a subestimarlo\. El autor destaca que las desviaciones leves en el gráfico de dispersión se concentraron en las zonas de transiciones abruptas de velocidad y picos de aceleración extrema, los cuales introducen un comportamiento transitorio difícil de predecir con pocos parámetros\. No obstante, el proceso de ajuste fino demostró ser altamente efectivo, mejorando drásticamente todas las métricas de error y el coeficiente de determinación en vehículos con motorizaciones ajenas a la base de entrenamiento\.

# B\. Desempeño en la Estimación del Costo por Milla en Camiones de Entrega

# El análisis de las pruebas de mantenimiento reveló una clara superioridad de los modelos basados en árboles de decisión sobre los métodos estadísticos y las redes neuronales al trabajar con datos tabulares altamente heterogéneos\. Al integrar el meta\-modelo en la estructura de súper\-aprendizaje, se redujeron drásticamente tanto el error absoluto medio como el error cuadrático medio de validación cruzada en comparación con los modelos individuales\. En las pruebas sobre los vehículos de prueba de gas natural y diésel, las curvas de costos predichos frente a los reales a lo largo de los años mostraron una concordancia excepcional\. El autor evidenció que, a lo largo de un ciclo operativo equivalente, los vehículos de gas natural presentan un costo promedio de mantenimiento notablemente inferior al de los diésel, debido principalmente a que carecen de los costosos y propensos a fallas sistemas de postratamiento de gases y recirculación de gases de escape de los motores diésel modernos\.

# C\. Desempeño y Hallazgos del Modelo MERF en Múltiples Vocaciones

# El análisis del algoritmo de efectos mixtos confirmó que el modelo es capaz de converger de manera estable bajo el esquema de Expectación\-Maximización\. Al evaluar el desempeño en los diferentes grupos de prueba, el modelo arrojó un coeficiente de determinación sumamente elevado para la gran mayoría de los clústeres, e incluso mantuvo un nivel de precisión excelente al predecir el costo en la vocación que fue completamente excluida del entrenamiento \(autobuses de tránsito\)\.

# A nivel operativo, el análisis comparativo de los resultados de simulación temporal reveló patrones de gran valor industrial:

# Vehículos con ciclo de parada y arranque frecuente \(Autobuses escolares y Camiones vocacionales\): Las tecnologías alternativas basadas en propano y gas natural demostraron una ventaja económica contundente, arrojando costos promedio por milla muy inferiores a los del diésel\. Esto se debe a que la conducción urbana a baja velocidad satura rápidamente los filtros de partículas diésel, provocando regeneraciones activas frecuentes y costosas visitas al taller\.

# Camiones de carga pesada y larga distancia \(Movimiento de mercancías\): En esta vocación, los camiones diésel demostraron un excelente desempeño de costos, manteniéndose estables y competitivos frente al gas natural\. Esto confirma que los motores diésel modernos están optimizados para operar a velocidades constantes en carretera, donde el escape alcanza naturalmente altas temperaturas que previenen la acumulación de hollín y el desgaste acelerado del motor\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

l autor evalúa la precisión predictiva de sus modelos utilizando tres métricas estadísticas estándar para problemas de regresión: el __Error Absoluto Medio \(MAE\)__12, el __Error Cuadrático Medio / Raíz del Error Cuadrático Medio \(MSE / RMSE\)__12 y el __Coeficiente de Determinación \(__$R^2$__\)__12\.

__1\. Comparación de Resultados Obtenidos__

- __Modelo de Consumo de Combustible \(Viaje Completo\):__ En la predicción del consumo de combustible por segundo, la __Red Neuronal Artificial \(ANN\)__ superó notablemente a los modelos tradicionales \[33, Table 4\.3\]\. En el conjunto de prueba, la ANN obtuvo un $R^2$__ de 0\.7806, un MAE de 0\.0014 L/s y un RMSE de 0\.0025 L/s__ \[33, Table 4\.3\]\. En comparación, la Regresión Lineal Múltiple arrojó un $R^2$ de 0\.7340 \(RMSE: 0\.0029\) y el Bosque Aleatorio obtuvo un $R^2$ de 0\.7210 \(RMSE: 0\.0030\) \[33, Table 4\.3\]\. Al estimar el consumo acumulado por viaje, la ANN arrojó un __error marginal del 0\.03%__ \(10\.055 L predichos frente a 10\.058 L medidos\), mientras que el Random Forest subestimó el consumo acumulado en un __4\.96%__ y la regresión lineal lo sobreestimó en un __5\.09%__ \[33, Table 4\.3, 169\]\.
- __Modelado de Costo de Mantenimiento por Milla \(Delivery Trucks\):__ Para estimar el costo de mantenimiento por milla, el ensamble __Super Learner__ \(que apila Random Forest y XGBoost y los fusiona mediante un meta\-modelo lineal\) superó a todos los algoritmos individuales34\. Durante la validación cruzada de 5 pliegues con variables combinadas, el Super Learner logró un __MAE extremadamente bajo de $0\.0068 USD/milla, un RMSE de $0\.0086 USD/milla y un __$R^2$__ de 98\.80%__ \[224, 33, Table 5\.4\]\. En el conjunto de prueba independiente, el Super Learner retuvo un $R^2$__ de 96\.78% \(MAE de $0\.0071\)__5, superando holgadamente a XGBoost \($R^2$ de 92\.18%, MAE de $0\.0136\) y a Random Forest \($R^2$ de 93\.56%, MAE de $0\.0099\) por separado \[249, Fig 5\.17\]\. Algoritmos tradicionales como SVM y KNN demostraron una nula capacidad de generalización en la prueba \($R^2$ de 0\.2084 y 0\.2321, respectivamente\) \[240, 249, Fig 5\.12 \(c\)\]\.
- __Modelo de Efectos Mixtos \(MERF\) para Datos Agrupados:__ El algoritmo unificado __MERF__ obtuvo un $R^2$__ de 98\.96% \(MSE de 0\.0089\)__ en el entrenamiento global y un $R^2$__ de 94\.31% \(MSE de 0\.0312\)__ en la validación6\. En las pruebas de clústeres no vistos, demostró una robustez sobresaliente, alcanzando precisiones sumamente altas \(como un $R^2$__ de 95\.46%__ al evaluar la vocación excluida de autobuses de tránsito\) \[321, Table 6\.3, 323\], lo que evidencia la utilidad de acoplar efectos aleatorios específicos del clúster con la flexibilidad no paramétrica de un Random Forest para los efectos fijos78\.

__Análisis Crítico y Comentarios Metodológicos__

La selección de métricas efectuada por el autor es __metodológicamente correcta y adecuada__ para evaluar la calidad predictiva de variables continuas \(consumo de combustible instantáneo y costo financiero por milla\)910\. El uso conjunto de MAE y RMSE es especialmente valioso: __MAE__ mide la magnitud promedio de los errores de predicción sin considerar su dirección11, mientras que el __RMSE__ penaliza de forma cuadrática los errores más grandes12\. En el transporte comercial, un gran error en la estimación del TCO o del combustible tiene consecuencias financieras críticas, por lo que minimizar el RMSE es prioritario\.

Sin embargo, para enriquecer y robustecer la investigación, el autor podría haber considerado los siguientes aspectos:

1. __Implementación del MAPE \(Error Porcentual Absoluto Medio\):__ Dado que los costos promedio por milla difieren significativamente entre tecnologías \(por ejemplo, el diésel tiene costos base significativamente más altos que el gas natural o el propano en datos reales\)1314, las métricas absolutas como MAE y RMSE pueden estar sesgadas por la escala de los costos de cada tecnología\. El __MAPE__ habría proporcionado una métrica adimensional y porcentual idónea para realizar comparaciones directas de error relativo entre combustibles\.
2. __Métricas Robustas a Outliers \(MedAE\):__ Las bitácoras de mantenimiento de flotas reales contienen inherentemente valores extremos debidos a eventos atípicos \(por ejemplo, fallas catastróficas del motor o transmisiones completas que superan los miles de dólares\)1315\. Aunque el autor filtró adecuadamente los datos mediante el rango intercuartílico15, el uso de la __Mediana del Error Absoluto \(MedAE\)__ como métrica de evaluación habría provisto una evaluación de error mucho más robusta a los ruidos y valores atípicos que el RMSE, el cual es altamente sensible a las colas de la distribución\.
3. __Criterios de Selección de Modelos \(AIC / BIC\):__ En el modelado de combustible del Capítulo 4, el autor demostró la valía de utilizar únicamente tres variables físicas clave \(carga, velocidad del motor y del vehículo\) para evitar el ruido de múltiples sensores916\. Aquí, la inclusión de criterios de información como __AIC \(Criterio de Información de Akaike\)__ o __BIC \(Criterio de Información Bayesiano\)__ habría permitido justificar matemáticamente la parsimonia de su red neuronal optimizada, demostrando formalmente que un modelo simplificado y de baja dimensión penaliza menos los grados de libertad que modelos sobredimensionados de la literatura\.
4. __Estrategias de Partición de Validación para Datos Clustered:__ En el modelo Super Learner \(Capítulo 5\), el autor aplicó una validación cruzada tradicional de 5 pliegues17\. Dado que los datos financieros provienen de series longitudinales por camión \(un camión tiene múltiples bitácoras sucesivas\)1819, una partición aleatoria convencional genera __fuga de datos \(data leakage\)__, ya que registros del mismo camión en diferentes fechas terminan tanto en entrenamiento como en validación\. Hubiera sido metodológicamente más riguroso implementar un esquema de __GroupKFold__ \(agrupando por ID del vehículo\), asegurando que el modelo se evaluara siempre en vehículos completamente independientes a nivel de Super Learner, tal como sí se realizó formalmente a nivel clúster en el MERF del Capítulo 620\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

__1\. Observaciones y Críticas al Trabajo del Autor__

- __Omisión de Combustibles Alternativos en el Modelado de Viaje:__ Aunque la tesis promueve fuertemente la transición hacia tecnologías limpias, el modelado del consumo de combustible segundo a segundo \(Capítulo 4\) se restringe estrictamente a motores diésel tradicionales convencionales \(Detroit Diesel, Cummins, Navistar y Paccar\)3\. El autor no desarrolla ni evalúa el modelo de Red Neuronal Artificial \(ANN\) para estimar el consumo equivalente de energía en vehículos de gas natural, propano o eléctricos4, dejando un vacío crítico en la comparación energética dinámica por viaje\.
- __Pérdida de la Dimensión Temporal en la Telemetría:__ El modelo de consumo de combustible instantáneo utiliza una red neuronal tradicional de tipo perceptrón multicapa \(*feed\-forward*\) alimentada con datos estáticos recopilados a 1Hz56\. Dado que la conducción es un proceso intrínsecamente secuencial y dinámico en el tiempo, omitir la inercia física del vehículo y el historial inmediato de aceleración limita la precisión en los transitorios de velocidad, lo cual explica por qué los mayores errores del modelo se concentran en cambios bruscos de velocidad7\.
- __Fuga de Datos \(Data Leakage\) en el Modelo Super Learner:__ Al evaluar los costos de mantenimiento en camiones de entrega \(Capítulo 5\), el autor aplica un esquema de validación cruzada aleatoria tradicional por filas de datos \(*K\-Fold CV*\)89\. Dado que las bitácoras financieras representan registros longitudinales continuos de un mismo vehículo a lo largo de los años, este método mezcla registros de un mismo camión tanto en el conjunto de entrenamiento como en el de prueba, inflando artificialmente el coeficiente de determinación \($R^2 = 96\.78\\%$\)10\.
- __Falta de Explicabilidad Local en Modelos Complejos:__ A pesar de utilizar ensambles altamente complejos y no lineales como XGBoost, Random Forest y Super Learner911, el autor se limita a presentar gráficos de importancia global de variables12\. No se incluye un análisis de explicabilidad matemática local \(por ejemplo, cómo influye exactamente una milla adicional o una región específica en un camión diésel frente a uno de gas natural\)\.

__2\. Aportes Propios y Propuestas de Mejora al Artículo__

Para superar los límites identificados en la investigación de Katreddi, se proponen las siguientes mejoras metodológicas:

__A\. Reemplazo del MLP por Redes Recurrentes \(LSTM / GRU\) para Telemetría__

Proponemos sustituir la arquitectura de perceptrón multicapa por una red de __Memoria a Largo Plazo \(LSTM\)__ o una __Unidad Recurrente Greaduada \(GRU\)__ para procesar la serie temporal de telemetría a 1Hz\.

- *Justificación:* Al poseer celdas de memoria capaces de retener información de estados anteriores, las LSTM modelan adecuadamente variables físicas acumulativas e inerciales como la aceleración previa y las transiciones del motor\. Esto solucionaría las desviaciones predictivas observadas por el autor en condiciones transitorias de conducción agresiva7\.

__B\. Rediseño de la Validación Cruzada usando GroupKFold__

Para eliminar la fuga de datos en el modelado financiero de mantenimiento8, aportamos el diseño de un esquema de validación cruzada estructurado por __GroupKFold__, agrupando estrictamente por el Identificador del Vehículo \(ID o VIN\)\.

- *Justificación:* Esto garantiza que los pliegues de validación y prueba contengan únicamente camiones completamente independientes y nunca vistos por el modelo en el entrenamiento\. Esto permite obtener métricas de error y de generalización sumamente realistas para flotas externas que deseen adoptar el software de predicción\.

__C\. Enriquecimiento del Modelo con Datos Externos de Gradiente y Clima__

Proponemos integrar de forma automatizada las coordenadas de geolocalización \(GPS\) provistas por el dispositivo PEMS13 con APIs de mapas de elevación digital \(DEM\) para derivar el __gradiente de la carretera en tiempo real__, además de variables meteorológicas \(fuerza del viento y temperatura exterior\)\.

- *Justificación:* El consumo de combustible y el desgaste de los componentes de postratamiento \(SCR/DPF\) son altamente sensibles a la resistencia aerodinámica y a las pendientes de la ruta\. Incorporar estas covariables en los efectos fijos del modelo MERF reducirá significativamente los errores predictivos en zonas montañosas o climas extremos1415\.

__D\. Incorporación de un Marco de Explicabilidad con Valores SHAP \(SHapley Additive exPlanations\)__

Sugerimos la implementación de valores __SHAP__ sobre el modelo de súper\-aprendizaje y el bosque aleatorio de efectos mixtos \(MERF\)1115\.

- *Justificación:* SHAP permitirá descomponer de forma aditiva la contribución exacta de cada variable \(ej\. edad del motor, combustible, congestión regional\) sobre la predicción del costo final por milla de manera personalizada para cada bitácora de mantenimiento, transformando los modelos de "caja negra" en herramientas de diagnóstico transparentes y confiables para los tomadores de decisiones de la industria\.

