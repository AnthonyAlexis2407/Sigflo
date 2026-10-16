__Plantilla del Estado del Arte__

__Author \(s\): Witsarut Achariyaviriya, Wongkot Wongsapai, Kittitat Janpoom, Tossapon Katongtung, Yuttana Mona, Nakorn Tippayawong y Pana Suttakul__

__Títle of paper: *Estimating Energy Consumption of Battery Electric Vehicles Using Vehicle Sensor Data and Machine Learning Approaches*__

__Journal: *Energies*__

__Volume \(issue\): Volumen 16, Número \(17\), Artículo 6351__

__pag – pag \(year\): Páginas 1 a 14 \(Año: 2023\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

En la introducción de este estudio, los autores estructuran el estado del arte recopilando y analizando las investigaciones previas enfocadas en evaluar el rendimiento práctico, el consumo energético y la viabilidad económica de los vehículos eléctricos de batería \(BEV\)\. Los trabajos previos más destacados de la literatura científica se agrupan en las siguientes áreas metodológicas y temáticas:

__1\. Factores de Influencia y Comportamiento del Vehículo__

- __Donkers, Yang y Viktorović \(2020\):__ Evaluaron de manera detallada el impacto de diversas variables exógenas sobre el rendimiento de los vehículos eléctricos, demostrando la influencia directa del __estilo de conducción, la infraestructura vial, el clima y las condiciones de tráfico__ en la eficiencia general del tren motriz\.
- __Al\-Wreikat, Serrano y Sodré \(2021\):__ Investigaron de forma experimental los efectos específicos del __comportamiento del conductor y las condiciones de viaje__ sobre el consumo de energía de un vehículo eléctrico operando en condiciones de conducción reales\.
- __Frey y Zheng \(2020\):__ Aportaron datos de medición física sobre un vehículo híbrido enchufable \(PHEV\), analizando la __variabilidad en el uso de energía y las tasas de emisiones__ operativas del mundo real\.

__2\. Análisis de Viabilidad, Ciclo de Vida y Costos de Transición__

- __Ayetor, Opoku, Sekyere et al\. \(2022\):__ Analizaron las implicaciones financieras y de infraestructura asociadas a la transición hacia la movilidad eléctrica, utilizando un __estudio de caso del costo de adopción de vehículos eléctricos en Ghana__\.
- __Degen y Schütte \(2022\):__ Realizaron una evaluación del ciclo de vida enfocada en la producción, estimando los __gases de efecto invernadero \(GEI\) y el consumo de energía involucrados en la fabricación de celdas de batería__ automotrices avanzadas\.
- __Suttakul, Wongsapai, Fongsamootr et al\. \(2022\):__ Elaboraron una comparación empírica adaptada al contexto de Tailandia sobre el __Costo Total de Propiedad \(TCO\)__ entre vehículos tradicionales de combustión interna y vehículos eléctricos\.

__3\. Modelado de Consumo y Autonomía mediante Aprendizaje Automático__

- __Wei, He, Li y Zhao \(2022\):__ Propusieron un sistema predictivo para la __estimación en línea de la autonomía de conducción__ de los BEV, utilizando ciclos de conducción reales segmentados de acuerdo con el estado de carga \(SOC\) de la batería\.
- __Ullah, Liu, Yamamoto et al\. \(2022\):__ Desarrollaron un análisis comparativo utilizando algoritmos de aprendizaje automático \(*Machine Learning*\) para __predecir el consumo energético de los vehículos eléctricos__, posicionando al modelado predictivo como un pilar hacia el transporte sostenible\.
- __Basso, Kulcsár y Sanchez\-Diaz \(2021\):__ Integraron algoritmos de aprendizaje automático para predecir de forma precisa el consumo de energía del viaje, aplicando esta información para resolver el __problema de enrutamiento de vehículos eléctricos__ \(*EV Routing Problem*\)\.
- __Zhang, Yang, Ke, Liu y Yuan \(2019\):__ Desarrollaron modelos de regresión predictivos para el __consumo de energía y las emisiones de GEI resultantes de la operación de flotas de vehículos eléctricos autónomos__\.

__4\. Correlación de Velocidad y Consumo con Grandes Volúmenes de Datos \(*Big Data*\)__

- __Fetene, Kaplan, Mabit, Jensen y Prato \(2017\):__ Demostraron los beneficios de aprovechar grandes volúmenes de datos \(*big data*\) de conducción para estimar la autonomía y el consumo de energía\. Su investigación expuso una __fuerte correlación entre la velocidad de conducción y el consumo energético__, revelando que las ineficiencias se incrementan de forma crítica a velocidades inferiores a los 30 km/h\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

La motivación principal de los autores para llevar a cabo esta investigación se origina en la necesidad crítica de comprender el rendimiento real de los vehículos eléctricos de batería \(BEV\) bajo condiciones de conducción cotidianas\. Aunque la electrificación del transporte se perfila como una estrategia fundamental para mitigar las emisiones globales de gases de efecto invernadero, la transición real en sus etapas iniciales enfrenta importantes barreras de adopción\. Entre estas destacan la __ansiedad por la autonomía \(*range anxiety*\)__, la incertidumbre sobre el rendimiento físico del vehículo y las dudas sobre la viabilidad económica en el mundo real\.

Para justificar su trabajo, los autores identifican y critican dos __vacíos y deficiencias metodológicas cruciales__ en el estado del arte y en la literatura científica existente:

- __Ausencia de estudios localizados y multimarca__: Los autores señalan de forma crítica que __no existen reportes publicados__ enfocados en estimar y evaluar de manera comparativa el consumo de energía de diferentes marcas de vehículos comerciales BEV disponibles en las fases tempranas de mercados emergentes específicos, como el de Tailandia\. Argumentan que, dado que el crecimiento de la movilidad eléctrica se expandirá globalmente, cada región debe prepararse para esta transición realizando investigaciones propias adaptadas a su infraestructura vial y condiciones climáticas locales\.
- __Uso limitado e incompleto de técnicas de Aprendizaje Automático__: Tras una minuciosa revisión bibliográfica, los autores evidencian que __solo un número muy limitado de investigaciones previas__ ha explorado el uso de algoritmos de *Machine Learning* \(ML\) para estimar con precisión el consumo de los BEV\. Critican que la literatura carece de un enfoque metodológico que logre modelar simultáneamente las complejas interacciones de múltiples factores dinámicos reales \(tales como la corriente de la batería, velocidad, pendientes de la ruta y hábitos de aceleración\) en lugar de depender únicamente de promedios planos de viaje\.

__Justificación del Aporte:__ Para subsanar estas limitaciones, los autores justifican la puesta en marcha de un protocolo experimental de conducción real a lo largo de más de 7,000 km, recolectando datos continuos mediante sensores de diagnóstico a bordo \(OBD\-II\) y GPS\. Este enfoque les permite no solo estructurar modelos de predicción altamente precisos basados en el algoritmo *Random Forest*, sino también solucionar el tradicional problema de "caja negra" de la inteligencia artificial\. Al incorporar la metodología de explicabilidad __SHAP \(Shapley Additive exPlanations\)__, logran descomponer matemáticamente el impacto individual de variables críticas como la velocidad y la corriente de la batería en entornos de congestión urbana, proveyendo hallazgos transparentes de alta utilidad para usuarios, fabricantes y tomadores de decisiones políticas\.

# Descripción del aporte del autor		\(2 páginas\)

__1\. Definición y Contextualización de la Problemática__

El calentamiento global, manifestado a través del incremento constante de las temperaturas globales provocado por la acumulación de gases de efecto invernadero \(GEI\) —particularmente el dióxido de carbono \($CO\_2$\)—, se ha consolidado como una de las preocupaciones críticas más urgentes de la sociedad contemporánea1\. El sector del transporte por carretera, que depende tradicionalmente de la combustión de combustibles fósiles, destaca como uno de los principales contribuyentes a esta crisis ambiental1\. Esta industria representa aproximadamente el __25% de las emisiones globales totales de GEI__ y mantiene una tendencia al alza que amenaza la salud pública y la estabilidad climática debido a las emisiones contaminantes de automóviles, camiones y autobuses1\.

Como respuesta a esta problemática, la electrificación del transporte mediante la transición de motores de combustión interna \(ICEV\) a sistemas de propulsión eléctrica \(EV\) ha sido identificada como una de las estrategias con mayor potencial para descarbonizar la movilidad23\. Organismos como la Unión Europea han establecido metas sumamente estrictas, proyectando una reducción del 55% de las emisiones de $CO\_2$ en vehículos nuevos para el año 2030 y decretando que todos los vehículos registrados a partir de 2035 deberán ser cero emisiones, con la meta a largo plazo de reducir las emisiones del transporte en un 90% para el año 20504\.

Entre las tecnologías disponibles, los __vehículos eléctricos de batería \(BEV\)__ ofrecen el menor impacto ambiental a largo plazo, ya que carecen de emisiones de escape y pueden ser alimentados enteramente mediante fuentes de energía renovable5\. No obstante, la adopción masiva de los BEV en las fases tempranas de transición enfrenta barreras técnicas y de percepción muy marcadas por parte de los usuarios y las empresas5:

- __La ansiedad por la autonomía \(range anxiety\):__ La incertidumbre sobre la distancia real que el vehículo puede recorrer con una sola carga de batería5\.
- __Dudas sobre el rendimiento operativo real:__ La falta de información fidedigna sobre cómo se comporta la eficiencia del vehículo bajo distintas condiciones ambientales y de tráfico del mundo real5\.
- __Falta de modelos predictivos localizados:__ Los autores denuncian de forma crítica que, en el contexto de mercados emergentes como el de Tailandia, __no existían reportes científicos publicados__ orientados a estimar el consumo energético real de las diferentes marcas de BEV comerciales disponibles en su fase inicial de introducción6\.
- __Limitación metodológica en la literatura:__ Gran parte de los estudios previos no explotan las técnicas de aprendizaje automático \(*Machine Learning*\) para modelar el consumo o se limitan a análisis superficiales que omiten la complejidad de las variables dinámicas de los sensores del vehículo6\.

__2\. Impacto de la Problemática en la Empresa y la Sociedad__

- __Impacto en la Sociedad y el Medio Ambiente:__ La persistencia de flotas vehiculares basadas en la combustión de combustibles fósiles deteriora de forma severa la calidad del aire urbano y acelera el cambio climático1\. El retraso en la adopción de tecnologías de cero emisiones debido a la desconfianza técnica dificulta el cumplimiento de acuerdos internacionales clave como el Acuerdo de París4\. Asimismo, la falta de datos precisos sobre el consumo impide que los planificadores urbanos y los encargados de formular políticas públicas diseñen estrategias eficientes de infraestructura de carga y descarbonización energética67\.
- __Impacto Operativo y Económico en la Empresa y los Usuarios:__ Para las empresas de transporte, la logística de última milla y los conductores particulares, la imposibilidad de predecir con exactitud el consumo de energía eléctrica de un BEV se traduce en ineficiencias financieras\. Planificar rutas sin comprender las fluctuaciones de consumo según el tráfico o la velocidad puede provocar la detención imprevista del vehículo, retrasos en las entregas, aumentos en el costo total de propiedad \(TCO\) y una subutilización de la capacidad de la batería, limitando la competitividad comercial de las flotas eléctricas57\.

__3\. El Aporte Metodológico y Tecnológico del Autor__

Para derribar estas barreras y dotar a la industria de herramientas científicas de alta precisión, los autores __Witsarut Achariyaviriya et al\. \(2023\)__ desarrollaron un marco de trabajo integral que evalúa el consumo energético real de los BEV mediante la combinación de pruebas dinámicas de campo, adquisición de datos de sensores a bordo y modelado interpretativo de Inteligencia Artificial2\.

El aporte del autor se divide en los siguientes ejes científicos fundamentales:

__A\. Protocolo Experimental y Adquisición de Datos de Campo Reales__

En lugar de depender de simulaciones teóricas de laboratorio o ciclos de conducción estandarizados y artificiales, los autores diseñaron un riguroso protocolo de pruebas de manejo en condiciones reales en la ciudad de Chiang Mai \(Tailandia\) y otras provincias asociadas \(Lampang, Tak, Nakhon Sawan, Bangkok, Phuket, etc\.\)8\.

- __Flota vehicular representativa:__ Se evaluaron tres marcas populares de BEV comerciales de tamaño mediano \(dos de tipo SUV y un vehículo de segmento C\) equipados con motores síncronos de imanes permanentes o corriente alterna, y equipados con baterías de fosfato de hierro y litio con capacidades de entre 40\.00 y 47\.79 Wh89\.
- __Fusión de Sensores Multivariados:__ Se recopilaron datos en tiempo real con una frecuencia de muestreo de __1 Hz__ utilizando dispositivos de diagnóstico a bordo \(OBD\-II\) y sistemas de posicionamiento global \(GPS\) conectados a smartphones10more\_horiz\. Esto permitió estructurar una base de datos masiva de __35,000 puntos de datos operativos__ que capturan variables clave como la velocidad del vehículo, la aceleración, la pendiente de la ruta, la corriente de la batería y el estado de carga \(SOC\)12\.
- __Diversidad de Rutas de Prueba:__ Los viajes superaron una __distancia acumulada de 7,000 kilómetros__ a lo largo de un periodo de tres meses, contemplando variaciones térmicas \(de 26 °C a 31 °C\), altitudes de \-10 a 400 metros sobre el nivel del mar, y el uso cotidiano de sistemas auxiliares del vehículo \(música, aire acondicionado, etc\.\)8\. Las rutas se dividieron bajo el estándar europeo de Emisiones de Conducción Real \(RDE\) en:
	1. *Modo Urbano:* Trayectorias a velocidades inferiores a los 60 km/h orientadas a capturar congestiones de tráfico ligeras, medianas y pesadas8\.
	2. *Modo Rural:* Trayectos a velocidades de entre 60 y 90 km/h orientados a modelar curvas, elevaciones y velocidades constantes de largo recorrido8\.

__B\. Modelado Predictivo Basado en Machine Learning__

Los autores evaluaron comparativamente cuatro de los algoritmos de aprendizaje automático más eficientes del estado del arte: *Extreme Gradient Boosting \(XGB\)*, *Random Forest \(RF\)*, *Multilayer Perceptron \(MLP\)* y *Support Vector Regression \(SVR\)*13\.

- __Robustez estadística:__ El entrenamiento se optimizó mediante una búsqueda en cuadrícula para hiperparámetros combinada con un esquema de __validación cruzada de diez pliegues__ para certificar la capacidad de generalización de los modelos ante nuevos datos viales1314\.
- __Selección del modelo óptimo:__ El algoritmo __Random Forest \(RF\)__ demostró el desempeño predictivo más sobresaliente y estable, alcanzando un coeficiente de determinación \($R^2$\) de __0\.9261 en entornos urbanos__ y de __0\.8563 en rurales__, con los niveles de error más bajos del estudio \(MAPE de 11\.81% en urbano y 24\.60% en rural\) y tiempos de ejecución sumamente rápidos de apenas 56\.70 segundos1516\. Por el contrario, determinaron que el algoritmo SVR es completamente inadecuado para modelar este tipo de series dinámicas multivariadas14\.

__C\. Solución a la "Caja Negra" mediante Explicabilidad con SHAP__

Para superar la opacidad intrínseca de los modelos de inteligencia artificial y dotar de transparencia a los diagnósticos, el autor introdujo de forma innovadora el enfoque de __SHapley Additive exPlanations \(SHAP\)__ basado en la teoría de juegos217\. Mediante gráficos de tipo *beeswarm*, se calculó la contribución e impacto matemático exacto de cada característica del vehículo sobre el consumo predictivo final, tanto en el modo urbano como en el rural18more\_horiz\.

__4\. Resultados y Beneficios del Aporte__

Los resultados cuantitativos obtenidos a través de este marco de trabajo aportan un valor técnico y de toma de decisiones directo para los usuarios, fabricantes y el medio ambiente:

- __Identificación del Patrón de Eficiencia por Ruta:__ Las pruebas reales revelaron que el consumo promedio general de los BEV bajo estudio fue de __148\.03 Wh/km__221\. Sin embargo, se identificó un comportamiento altamente fluctuante y un consumo promedio significativamente mayor en zonas urbanas \(__159\.90 Wh/km__\) que en rurales \(__132\.24 Wh/km__\), representando una __diferencia de ineficiencia del 20\.92%__2122\.
- __Impacto Crítico del Tráfico Lento \(<30 km/h\):__ A través del análisis de explicabilidad SHAP, se demostró científicamente que __la velocidad del vehículo \(__$v$__\) tiene una relación no lineal con el consumo__, mostrando que a velocidades inferiores a los 30 km/h \(congestión urbana densa con aceleraciones intermitentes\) el consumo energético se dispara de forma crítica23more\_horiz\.
- __Jerarquización del Impacto de Factores:__ El estudio determinó y ordenó de mayor a menor el impacto real de las variables en el consumo energético global de los BEV26:
	1. __Corriente de la batería \(__$I$__\):__ Con una relación de carácter lineal directo1927\.
	2. __Velocidad del vehículo \(__$v$__\):__ Crucial y altamente sensible a velocidades bajas en ciudad, pero con un impacto significativamente disminuido y menor relevancia en rutas rurales2327\.
	3. __Estado de carga \(SOC\)\.__2628
	4. __Aceleración \(__$a$__\)\.__2628
	5. __Pendiente de la carretera \(__$m$__\):__ Identificado como un factor de impacto marginal en las rutas analizadas2628\.
- __Reducción Cuantificada de Emisiones de Carbono:__ Utilizando un factor de conversión adaptado a la matriz de generación eléctrica tailandesa \(598\.6 gCO2eq/kWh\)29, el aporte demostró que las emisiones de carbono promedio de los BEV fueron de apenas __95\.72 gCO2eq/km en ciudad y 79\.19 gCO2eq/km en zonas rurales__30\. Esto representa una __reducción drástica de emisiones de CO2 de aproximadamente el 60% en entornos urbanos y del 56% en entornos rurales__ en comparación con los vehículos convencionales de combustión interna \(ICEV\) de la literatura31, justificando científicamente la aceleración de las políticas de electrificación del transporte público y privado2\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

Para construir su aporte científico, los autores \(__Achariyaviriya et al\., 2023__\) estructuraron un proceso de ingeniería de datos y modelado predictivo dividido en cinco etapas secuenciales\. Este proceso permite analizar las variables de los sensores a bordo y estimar con alta precisión el consumo de energía en condiciones de conducción del mundo real\.

__1\. Adquisición de Datos Multivariados en Tiempo Real__

La recolección de datos se llevó a cabo mediante pruebas de conducción real en diversas rutas de Tailandia, cubriendo una distancia acumulada superior a los __7,000 kilómetros__\.

- __Fusión de Sensores:__ El proceso captura la información física de los vehículos mediante la combinación de dos herramientas:
	1. __Dispositivos de Diagnóstico a Bordo \(OBD\-II\):__ Conectados al puerto de comunicación interna del vehículo para extraer mediciones continuas de los sensores de la batería\.
	2. __Sistemas de Posicionamiento Global \(GPS\):__ Utilizados para registrar de forma síncrona la ubicación geográfica, altitud y trayectorias del viaje\.
- __Frecuencia de Muestreo y Variables:__ El flujo de información se registró con una frecuencia constante de __1 Hz__ \(una lectura por segundo\)\. Esto permitió consolidar una base de datos de __35,000 puntos de datos operativos__, registrando de forma simultánea cinco características clave: velocidad del vehículo, aceleración, pendiente de la carretera, corriente de la batería y estado de carga \(SOC\)\.

__2\. Depuración y Tratamiento de Señales__

Antes de alimentar los algoritmos de inteligencia artificial, los datos crudos pasaron por un riguroso preprocesamiento para eliminar ruidos y sesgos de escala:

- __Eliminación de Redundancia \(Análisis de Correlación\):__ Los autores aplicaron una prueba de correlación de Pearson para identificar variables que se comportaran de manera idéntica\. Con el fin de evitar inestabilidad en los modelos, se eliminaron de forma definitiva aquellas variables que presentaban un coeficiente de asociación lineal muy elevado \(superior a un umbral de 0\.8\), conservando un conjunto de características robusto e independiente\.
- __Transformación de Distribución No Lineal:__ Para corregir las asimetrías de los datos de sensores y aproximarlos a una distribución estadística normal \(curva de campana\), se aplicó la técnica de transformación no lineal de Yeo\-Johnson\. Esto estabiliza la varianza del conjunto de datos y acelera la fase de entrenamiento de los modelos\.
- __Estandarización de Escalas:__ Debido a que las variables de telemetría operan en rangos físicos muy dispares \(por ejemplo, velocidad en kilómetros por hora y corriente en amperios\), se realizó un proceso de escalado uniforme para nivelar el rango de todas las variables, impidiendo que una característica domine artificialmente sobre otra durante el aprendizaje\.

__3\. Modelado Predictivo e Hiperparametrización__

La metodología evalúa de forma comparativa cuatro familias de algoritmos de aprendizaje automático para seleccionar el de mejor desempeño operativo: *Extreme Gradient Boosting \(XGB\)*, *Random Forest \(RF\)*, *Multilayer Perceptron \(MLP\)* y *Support Vector Regression \(SVR\)*\.

- __Optimización de Hiperparámetros:__ Para encontrar la configuración interna óptima de cada algoritmo \(como la profundidad de los árboles o la tasa de aprendizaje\), se realizó una búsqueda exhaustiva en cuadrícula \(*Grid Search*\)\.
- __Validación de Capacidad de Generalización:__ Para garantizar que el modelo funcione con precisión en vehículos y carreteras completamente nuevos, se aplicó un esquema de __validación cruzada de diez pliegues__\. El conjunto de datos se dividió repetidamente en diez porciones, utilizando nueve de ellas para el entrenamiento de la red y la porción restante para validar la exactitud, promediando finalmente los resultados de las diez iteraciones\.

__4\. Criterios de Evaluación del Desempeño \(Conceptos de Error\)__

En lugar de presentar fórmulas matemáticas abstractas, los autores evalúan la precisión de las predicciones de consumo de energía \(Wh/km\) frente a las mediciones reales en carretera mediante tres indicadores conceptuales:

- __Coeficiente de Determinación \(Fuerza de Relación\):__ Mide la solidez de la correlación y el grado de ajuste lineal entre los valores estimados por el modelo y las lecturas verdaderas obtenidas por el sensor OBD\-II\. Un valor cercano al 100% representa una coincidencia perfecta en la tendencia de consumo\.
- __Raíz del Error Cuadrático Medio \(Magnitud Absoluta de Desviación\):__ Cuantifica la desviación típica o estándar de las diferencias entre las predicciones y los datos reales\. Funciona como un indicador absoluto de ajuste; entre más bajo sea este valor, menor es la dispersión de los errores de predicción respecto al valor real\.
- __Error Porcentual Absoluto Medio \(Desviación Porcentual Promedio\):__ Expresa conceptualmente la diferencia promedio entre la energía consumida real y la estimada por la máquina, representada como un porcentaje de error promedio respecto a las lecturas reales de viaje\.

__5\. Análisis de Importancia Explicativa mediante Teoría de Juegos__

Para solucionar la opacidad de los modelos de "caja negra", el proceso metodológico de los autores incorpora de manera innovadora la técnica __SHAP \(Shapley Additive exPlanations\)__\.

- __Asignación de Contribución Individual:__ Basado en la teoría de juegos cooperativos, este método calcula una puntuación de contribución para cada sensor del vehículo\. El algoritmo evalúa matemáticamente cómo cambia la predicción de consumo de energía al incluir o excluir una variable \(como la velocidad o el estado de carga\) en todas las combinaciones posibles de sensores\.
- __Visualización de Impacto en Enjambre \(*Beeswarm Plots*\):__ El proceso culmina en la generación de gráficos de enjambre donde se mapea el valor físico del sensor \(representado en escalas de color de azul a rojo para valores bajos y altos\) frente a su impacto positivo o negativo en la predicción final de consumo de energía en Wh/km\. Esto permite identificar visualmente relaciones no lineales complejas, como el aumento crítico de la ineficiencia a velocidades inferiores a los 30 km/h en entornos de congestión urbana\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

Para resolver la falta de estudios empíricos y modelos predictivos sobre el consumo de energía en vehículos eléctricos de batería \(BEV\) bajo condiciones reales de conducción en mercados emergentes, los autores diseñaron y ejecutaron un proceso metodológico estructurado en fases de pruebas de campo, preprocesamiento y entrenamiento de algoritmos12\.

__1\. Diseño de las Pruebas Experimentales y Recolección de Datos__

Los autores realizaron pruebas dinámicas de conducción en condiciones reales para recopilar datos de rendimiento directamente desde los componentes operativos del vehículo13\. El protocolo de pruebas se estructuró de la siguiente manera:

- __Flota de Prueba:__ Se utilizaron tres modelos populares de BEV comerciales de tamaño mediano \(dos vehículos tipo SUV y un vehículo de segmento C\) de diferentes marcas4\. Sus especificaciones de batería registran capacidades nominales de 44\.50 Wh, 47\.79 Wh y 40\.00 Wh respectivamente5\.
- __Instrumentación de los Vehículos:__ Para registrar los datos sin alterar el consumo eléctrico, se conectaron dispositivos de diagnóstico a bordo \(__OBD\-II__\) en el puerto de comunicación del vehículo y dispositivos __GPS__ mediante aplicaciones móviles en smartphones3more\_horiz\. Los sensores registraron variables continuas a una frecuencia constante de __1 Hz__ \(una muestra por segundo\)38\.
- __Rutas y Condiciones de Conducción:__ Las pruebas se desarrollaron en la ciudad de Chiang Mai y otras provincias de Tailandia \(incluyendo Lampang, Tak, Kamphaeng Phet, Nakhon Sawan, Bangkok y Phuket\) durante un periodo de tres meses, abarcando días hábiles y fines de semana5\. Se recorrió una __distancia acumulada superior a los 7,000 kilómetros__, consolidando una base de datos de __35,000 puntos de datos de viajes cortos__58\.
- __Clasificación de Modos de Ruta:__ Siguiendo el estándar de Emisiones de Conducción Real \(RDE\) de la Unión Europea para caminos casi planos, los trayectos se dividieron según la velocidad del vehículo5:
	1. *Modo Urbano:* Trayectos a velocidades menores de 60 km/h, evaluando diferentes niveles de congestión de tráfico \(ligero, medio y pesado\)5\.
	2. *Modo Rural:* Trayectos a velocidades constantes de entre 60 y 90 km/h en rutas de al menos 20 km para capturar curvas y variaciones de elevación5\.
- __Factores Ambientales y Auxiliares:__ Las pruebas se realizaron bajo temperaturas ambiente de entre 26 °C y 31 °C y altitudes de \-10 a 400 metros sobre el nivel del mar5\. Todos los sistemas auxiliares \(aire acondicionado, música y cargadores de dispositivos\) se operaron de forma normal para reflejar un consumo de energía real5\.

__2\. Preparación de los Datos y Entrenamiento de los Modelos__

Antes de alimentar los algoritmos de aprendizaje automático \(*Machine Learning*\), las señales de los sensores se sometieron a un riguroso tratamiento9:

- __Filtrado de Colinealidad:__ Se aplicó un análisis de correlación de Pearson, __eliminando aquellas variables con un coeficiente absoluto mayor a 0\.8__ para evitar inestabilidad en los coeficientes de regresión10\. El conjunto final de características seleccionadas incluyó: velocidad del vehículo \($v$\), aceleración \($a$\), pendiente de la carretera \($m$\), corriente de la batería \($I$\) y estado de carga \(SOC\)10\.
- __Acondicionamiento:__ Los datos se estandarizaron y se aplicó la transformación no lineal de Yeo\-Johnson para aproximar las variables a una distribución normal, facilitando la estabilidad del entrenamiento11\.
- __Ajuste y Validación:__ Se evaluaron cuatro algoritmos: *Extreme Gradient Boosting* \(XGB\), *Random Forest* \(RF\), *Multilayer Perceptron* \(MLP\) y *Support Vector Regression* \(SVR\)12\. Los hiperparámetros óptimos se determinaron mediante una búsqueda en cuadrícula combinada con un esquema de __validación cruzada de diez pliegues__1213\. El desempeño se midió utilizando el coeficiente de determinación \($R^2$\), la raíz del error cuadrático medio \(RMSE\) y el error porcentual absoluto medio \(MAPE\)14\.

__3\. Análisis de los Resultados Obtenidos__

Las pruebas de campo y el modelado algorítmico arrojaron métricas clave sobre el comportamiento energético de los vehículos eléctricos:

- __Consumo Promedio Real:__ Los BEV registraron un consumo promedio general de __148\.03 Wh/km__115\. Sin embargo, se identificó que el consumo es significativamente mayor en el modo urbano \(__159\.90 Wh/km__\) que en el modo rural \(__132\.24 Wh/km__\), revelando que __conducir en ciudad es un 20\.92% más ineficiente__1516\. Además, los consumos de energía fluctuaron ampliamente en ciudad \(con alta dispersión entre 300 y 1000 Wh/km\), mientras que fueron más estables en carretera1517\.
- __Evaluación del Desempeño de los Algoritmos:__
	- El modelo __Random Forest \(RF\) demostró la mayor precisión de predicción__ y una alta eficiencia de tiempo de ejecución \(56\.70 s en urbano y 48\.61 s en rural\)1318\. Alcanzó un $R^2$ de __0\.9261 en modo urbano__ \(con un MAPE de 11\.81%\) y de __0\.8563 en modo rural__ \(con un MAPE de 24\.60%\)18\.
	- Los modelos XGB y MLP mostraron precisiones competitivas similares, pero el MLP requirió tiempos de entrenamiento sustancialmente más largos \(hasta 203\.12 s\)1318\.
	- El algoritmo __SVR demostró un desempeño sumamente deficiente__ \(con un $R^2$ de solo 0\.3289 en modo urbano y un error MAPE superior al 123%\), confirmando que es inadecuado para modelar este tipo de series de datos dinámicos1318\.
- __Análisis de Importancia de Factores \(SHAP\):__ La integración del enfoque explicativo SHAP permitió ordenar el impacto de las variables de mayor a menor: corriente de la batería, velocidad del vehículo, estado de carga, aceleración y pendiente19\.
	- *En ciudad:* Se determinó un impacto altamente crítico de la velocidad \($v$\) en el rango __por debajo de los 30 km/h__ debido a las aceleraciones frecuentes provocadas por el tráfico pesado, mostrando una relación fuertemente no lineal con el consumo2021\. El consumo de corriente de la batería \($I$\) exhibió una relación lineal directa con el gasto energético2122\.
	- *En carretera:* El impacto de la velocidad \($v$\) se redujo drásticamente, consolidándose como una variable de baja influencia, mientras que la corriente de la batería \($I$\) mantuvo el impacto dominante2324\. Las variables de pendiente, aceleración y estado de carga ejercieron influencias marginales en ambos modos21more\_horiz\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

Para evaluar y comparar el desempeño de los algoritmos de aprendizaje automático en la estimación del consumo energético \(Wh/km\) de los vehículos eléctricos de batería \(BEV\), los autores implementaron tres métricas estadísticas clave y el tiempo de ejecución computacional1more\_horiz:

- __Coeficiente de Determinación \(__$R^2$__\):__ Mide la fuerza de la relación lineal y el ajuste del modelo frente a los datos reales medidos por los sensores2more\_horiz\. Un valor más cercano a 1 indica una correlación y coherencia sobresaliente56\.
- __Raíz del Error Cuadrático Medio \(RMSE\):__ Cuantifica la desviación típica de los errores de predicción en unidades absolutas de consumo \(Wh/km\)2more\_horiz\. Un valor menor refleja un ajuste superior56\.
- __Error Porcentual Absoluto Medio \(MAPE\):__ Representa el porcentaje de desviación promedio entre los valores estimados y las lecturas reales de los viajes2more\_horiz\. Un valor más bajo indica una predicción más exacta56\.
- __Tiempo de Ejecución \(Run Time\):__ Mide en segundos el costo computacional del entrenamiento de cada modelo, un factor de viabilidad técnica relevante47\.

__Resultados Comparativos Obtenidos__

A través de una búsqueda de cuadrícula \(*Grid Search*\) combinada con un esquema de __validación cruzada de diez pliegues__, se obtuvieron los siguientes resultados en los modos de ruta evaluados7:

- __El Modelo Óptimo \(Random Forest \- RF\):__ El algoritmo __RF demostró un desempeño sobresaliente__, obteniendo las precisiones más altas y los errores más bajos del estudio78\. En el __modo urbano, alcanzó un __$R^2$__ de 0\.9261__, un RMSE de __51\.9839 Wh/km__ y un __MAPE de solo 11\.81% \(0\.1181\)__, requiriendo un tiempo de ejecución eficiente de __56\.70 segundos__9\. En el __modo rural, mantuvo su liderazgo con un __$R^2$__ de 0\.8563__, un RMSE de __33\.2777 Wh/km__ y un __MAPE de 24\.60% \(0\.2460\)__, en un tiempo de __48\.61 segundos__9\.
- __Modelos Competitivos \(XGB y MLP\):__ Los algoritmos XGB y MLP registraron precisiones robustas pero ligeramente inferiores a RF7\. En el modo urbano, el MLP obtuvo un $R^2$ competitivo de 0\.9221 y un MAPE de 24\.48%, pero a costa de un __tiempo de entrenamiento sustancialmente mayor \(203\.12 segundos\)__9\. El XGB demostró una excelente rapidez \(57\.05 s en urbano y 45\.10 s en rural\) pero con errores MAPE superiores \(43\.73% en urbano y 41\.80% en rural\) en comparación con RF9\.
- __El Modelo Inadecuado \(SVR\):__ El algoritmo de __Regresión de Vectores de Soporte \(SVR\) resultó completamente inviable para modelar este conjunto de datos dinámicos__7\. Registró un $R^2$ sumamente deficiente en el modo urbano de apenas __0\.3289__, un RMSE elevado de __109\.3919 Wh/km__ y un MAPE desastroso de __123\.44% \(1\.2344\)__, requiriendo además un prolongado tiempo de cómputo de __318\.65 segundos__9\.

__Comentarios Críticos sobre la Metodología y Métricas__

__Aspectos Correctos de la Metodología__

- __Sólido Esquema de Validación:__ La aplicación de la __validación cruzada de diez pliegues__ \(*ten\-fold cross\-validation*\) es __metodológicamente correcta e indispensable__1011\. Esto garantiza que la evaluación de los hiperparámetros no esté sesgada por una división aleatoria favorable de los datos y asegura que las métricas de precisión reflejen fielmente la capacidad de generalización de la IA ante trayectos reales no vistos1011\.
- __Tratamiento de Datos Adecuado:__ El preprocesamiento mediante la __transformación no lineal de Yeo\-Johnson__ y el escalado de características antes del entrenamiento fue __técnicamente idóneo__12\. Dado que las variables dinámicas de los sensores del vehículo operan en escalas físicas muy distintas \(por ejemplo, velocidad en km/h y corriente en amperios\), la estandarización previene distorsiones y acelera de forma óptima la convergencia de modelos sensibles a la escala como MLP y SVR4more\_horiz\.

__Limitaciones Técnicas de las Métricas y Fórmulas__

- __Inconsistencia Matemática de la Fórmula de MAPE en Flujos Regenerativos:__ El mayor punto de debate metodológico radica en la idoneidad del __MAPE__ para evaluar vehículos eléctricos3\. La fórmula de MAPE se define como: $$\\text\{MAPE\} = \\frac\{1\}\{n\} \\sum\_\{i=1\}^\{n\} \\left| \\frac\{\\text\{ECP\}\_i \- \\text\{ECR\}\_i\}\{\\text\{ECR\}\_i\} \\right|$$ Donde el consumo real medido \($\\text\{ECR\}\_i$\) actúa como denominador5\. Debido a la __tecnología de frenado regenerativo__ de los BEV, existen numerosos tramos de desaceleración o pendientes descendentes donde el vehículo recupera energía, provocando que el consumo en Wh/km sea __negativo o sumamente cercano a cero__ \(como se corrobora en la Figura 3b, donde las observaciones de consumo real se extienden hasta el rango negativo de \-400 Wh/km\)13more\_horiz\. Desde el punto de vista del cálculo numérico, cuando el valor real en el denominador \($\\text\{ECR\}\_i$\) se aproxima a cero, __el error porcentual se dispara exponencialmente hacia valores infinitos o indeterminados__5\. Esto distorsiona por completo la métrica y ayuda a explicar por qué el MAPE en el modo rural fue significativamente más elevado en todos los modelos \(con SVR alcanzando un error superior al 123%\), a pesar de que el error absoluto RMSE fue más bajo en el modo rural que en el urbano9\.

__¿Qué más se pudo hacer? \(Propuestas de Mejora\)__

1. __Implementar Métricas de Error Robustas al Cero \(sMAPE o MAE\):__ Para solventar la inestabilidad matemática de MAPE ante consumos regenerativos o nulos, se debió evaluar la precisión utilizando el __Error Absoluto Medio \(MAE\)__ o una variante simétrica del error porcentual \(sMAPE\)\. Esto habría proporcionado un análisis mucho más estable y justo de los errores de predicción en tramos de alta regeneración energética5\.
2. __Validación Basada en Grupos por Vehículo \(GroupKFold\):__ Dado que los datos de series temporales de 1 Hz se recopilaron de tres vehículos de marcas específicas1617, un esquema de validación cruzada aleatoria tradicional de 10 pliegues puede incurrir en fuga de datos \(*data leakage*\) debido a la correlación temporal entre segundos consecutivos del mismo viaje1017\. Una aproximación más rigurosa habría sido evaluar los modelos utilizando __validación cruzada por grupos \(agrupando por ID del vehículo\)__, garantizando una evaluación real de la capacidad del algoritmo para estimar el consumo de un vehículo o marca completamente nueva en el mercado1018\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

A partir del análisis detallado de la metodología implementada por Achariyaviriya et al\. \(2023\), se identifican las siguientes áreas de mejora y limitaciones técnicas en el modelado del consumo energético de los vehículos eléctricos de batería \(BEV\):

- __Inestabilidad matemática de la métrica MAPE debido al frenado regenerativo:__ En el modo de ruta rural, los autores reportan que el consumo de energía se concentra en un rango que abarca valores negativos \(de \-400 a 600 Wh/km\) debido a la regeneración de energía por desaceleración1\. Al aplicar la fórmula del Error Porcentual Absoluto Medio \(MAPE\), la presencia de valores de consumo real \($ECR\_i$\) cercanos a cero o negativos en el denominador genera una inestabilidad matemática que distorsiona el indicador2\. Esto explica por qué el MAPE del modelo *Random Forest* \(RF\) se eleva a un 24\.60% en el modo rural3, a pesar de que el error absoluto medido por la Raíz del Error Cuadrático Medio \(RMSE\) disminuye sustancialmente a 33\.27 Wh/km en comparación con el modo urbano \(51\.98 Wh/km, con un MAPE de solo 11\.81%\)3\.
- __Eliminación lineal de variables para algoritmos no lineales:__ Con el propósito de evitar la colinealidad que afecta a los coeficientes de regresión estándar, los autores eliminaron de forma definitiva aquellas variables con un coeficiente de correlación de Pearson superior a 0\.8 en valor absoluto4\. Sin embargo, los algoritmos basados en ensambles de árboles \(*Random Forest* y *XGBoost*\) o redes neuronales \(*Multilayer Perceptron*\) son inherentemente capaces de manejar la multicolinealidad y se benefician de capturar interacciones no lineales complejas entre características correlacionadas, las cuales se pierden al aplicar un filtro lineal plano45\.
- __Riesgo de fuga de datos \(data leakage\) en series de tiempo de 1 Hz:__ Los datos dinámicos de los sensores de telemetría a bordo se registraron con una alta frecuencia de muestreo de 1 Hz \(un dato por segundo\)6\. Al aplicar una partición de validación cruzada estándar de diez pliegues sobre la base de datos completa de forma aleatoria5, existe una probabilidad muy alta de que segundos consecutivos de un mismo viaje queden repartidos simultáneamente en los conjuntos de entrenamiento y de prueba, lo que sobreajusta el modelo y puede inflar artificialmente la precisión del laboratorio57\.

__Aportes y Propuestas de Mejora al Artículo__

Para resolver las deficiencias metodológicas identificadas y potenciar la robustez científica del estudio, proponemos las siguientes contribuciones de diseño:

- __Implementación de métricas de error simétricas \(sMAPE o MAE\):__ Para solventar las distorsiones de la fórmula de MAPE causadas por el frenado regenerativo y los consumos nulos12, aportamos la integración de la métrica de __Error Porcentual Absoluto Medio Simétrico \(sMAPE\)__ o del __Error Absoluto Medio \(MAE\)__ como indicadores clave de desempeño\. Esto proporciona una evaluación matemática estable y libre de divisiones por cero, permitiendo comparar de forma justa la precisión del modelo en tramos con alta recuperación de energía2\.
- __Validación Cruzada por Grupos basada en ID de Vehículo \(GroupKFold\):__ Con el objetivo de certificar que los modelos desarrollados posean una verdadera capacidad de generalización y sean capaces de estimar con precisión el consumo de marcas de vehículos eléctricos que no han sido vistas previamente durante el entrenamiento8, proponemos estructurar un esquema de __validación cruzada por grupos \(GroupKFold\)__ agrupando estrictamente por el identificador único del vehículo59\. Esto garantiza que un camión o automóvil de prueba sea evaluado de manera completamente aislada a los datos de entrenamiento5\.
- __Aprovechamiento de la Importancia de Características sin Filtrado Lineal Prévio:__ En lugar de purgar variables mediante coeficientes lineales4, proponemos alimentar a los algoritmos con el conjunto completo de sensores dinámicos recopilados por el OBD\-II6\. Al delegar la selección de características a la regularización interna de *Random Forest* y analizar el impacto mediante SHAP10, es posible modelar interacciones físicas ricas entre la corriente, la aceleración y la pendiente de la carretera sin riesgo de inestabilidad1112\.

