__Plantilla del Estado del Arte__

__Author \(s\): hmad Aminzadeh, Sasan Sattarpanah Karganroudi, Soheil Majidi, Colin Dabompre, Khalil Azaiez, Christopher Mitride y Eric Sénéchal__

__Títle of paper: A Machine Learning Implementation to Predictive Maintenance and Monitoring of Industrial Compressors__

__Journal: Sensors__

__Volume \(issue\): Volumen 25, Fascículo \(Issue\) 4 \(Artículo número 1006\)__

__pag – pag \(year\): 1 – 25 \(2025\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

1\. Contexto General y Desafíos de la Literatura Previa \(Introducción\)

El mantenimiento predictivo \(PdM\) es una estrategia clave para predecir fallas y optimizar los calendarios de mantenimiento, reduciendo los tiempos de inactividad y extendiendo el ciclo de vida de la maquinaria industrial\. Esto representa un cambio de paradigma desde los métodos reactivos clásicos hacia enfoques proactivos basados en el monitoreo continuo de parámetros en tiempo real\.

De acuerdo con la introducción del artículo, el principal desafío identificado en el estado de la técnica actual radica en la captura, administración y análisis eficiente de los masivos volúmenes de datos que generan continuamente las plantas industriales\. Tradicionalmente, se han utilizado inspecciones temporales utilizando diversas tecnologías como cámaras hiperespectrales, escáneres láser y sensores acústicos para mitigar daños\.

2\. Clasificación de Enfoques Técnicos Previos

Los autores agrupan las investigaciones previas del estado del arte en cuatro grandes corrientes tecnológicas, detallando sus características y limitaciones:

- __Modelos de Aprendizaje Profundo \(Deep Learning\):__
	- __Quiénes/Qué hicieron:__ Diversas investigaciones previas han implementado redes de Memoria de Largo y Corto Plazo \(LSTM\) y Redes Neuronales Convolucionales \(CNN\) para realizar pronósticos basados en series de tiempo en sistemas industriales\.
	- __Descripción técnica:__ Aunque demuestran una excelente capacidad de predicción, tienen la limitación de requerir grandes volúmenes de datos de entrenamiento debidamente etiquetados, lo que las hace sumamente costosas a nivel computacional y difíciles de emplear para análisis en tiempo real\.
- __Modelos Estadísticos Convencionales:__
	- __Quiénes/Qué hicieron:__ Otros enfoques han recurrido a Filtros de Kalman y Redes Bayesianas para realizar el modelado de mantenimiento conducido por sensores\.
	- __Descripción técnica:__ Son herramientas altamente eficaces para lidiar con entornos que presentan datos con mucho ruido, pero los autores señalan que poseen la desventaja de requerir conocimiento experto del dominio para calibrar y ajustar adecuadamente sus parámetros\.
- __Modelos Híbridos:__
	- __Quiénes/Qué hicieron:__ Se han propuesto aproximaciones que combinan Redes Neuronales con modelos estadísticos de series de tiempo \(como ARIMA o Filtros de Kalman\) con la meta de refinar la precisión en el diagnóstico de fallas\.
	- __Descripción técnica:__ Los autores critican que estos modelos complejos de doble capa carecen de interpretabilidad \(operando como "cajas negras"\) y resultan de muy difícil implementación práctica en sistemas industriales de tiempo real\.
- __Modelos de Sensor Único:__
	- __Quiénes/Qué hicieron:__ Estudios tradicionales se enfocaron en el monitoreo a través de una única variable aislada \(como el uso exclusivo de termómetros o sensores de ultrasonido\)\.
	- __Descripción técnica:__ Se describe que estos enfoques carecen de una visión completa del estado de salud del equipo y resultan poco costo\-efectivos en comparación con la inspección multisensorial moderna\.

3\. Autores Específicos y Contribuciones Técnicas \(Revisión de Literatura\)

En la sección de Revisión de Literatura, los autores analizan detalladamente las aportaciones y descriptores de investigadores clave en el desarrollo de tecnologías habilitadoras de mantenimiento:

- __Moneo Continuo e IoT \(Autores\):__ Demostraron que los dispositivos de Internet de las Cosas \(IoT\) facilitan la conectividad y garantizan flujos constantes de datos operativos \(vibración, temperatura, presiones, velocidades\), posibilitando una perspectiva multidimensional de la maquinaria\.
- __Monitoreo Holístico \(Autores\):__ Resaltaron que la integración de tecnologías 4\.0 robustece la recolección de datos y permite su unificación e interoperabilidad entre múltiples plataformas, consolidando redes de alto valor para analítica predictiva\.
- __Seguridad de Datos \(Investigadores\):__ Pusieron el foco sobre los retos asociados a la ciberseguridad y la gobernanza de grandes volúmenes de datos en la nube, detallando la urgencia de establecer medidas robustas para salvaguardar la información sensible de operación\.
- __Modelos de Machine Learning \(Autores\):__ Analizaron cómo algoritmos como Regresión Lineal, Máquinas de Soporte Vectorial \(SVM\), Random Forest y LSTM son capaces de predecir averías operativas, destacando la aplicabilidad de la Regresión Lineal para estimar variables físicas continuas\.
- __Calibración de Modelos \(Autores\):__ Investigaron las técnicas metodológicas de sintonía de parámetros, validación de modelos y la creación de esquemas de ensamble para optimizar la precisión y confiabilidad\.
- __Latencia Computacional \(Científicos\):__ Exploraron los retos de cómputo que se generan al procesar algoritmos de Machine Learning en sistemas que exigen una respuesta inmediata \(tiempo real\), evaluando la compensación entre costo de procesamiento y latencia de respuesta\.
- __Preprocesamiento de Datos \(Investigadores\):__ Determinaron que el éxito de los modelos de Machine Learning depende radicalmente de la calidad de los datos de entrada \(completitud, precisión y puntualidad\)\. Describieron técnicas de limpieza como normalización de variables, remoción de datos atípicos \(*outliers*\) e ingeniería de características\.
- __Fusión de Sensores \(Autores\):__ Demostraron que acoplar las señales de múltiples sensores a la vez reduce de forma significativa las falsas alarmas \(falsos positivos\), aumentando de forma contundente la precisión de los diagnósticos predictivos\.
- __Mantenimiento Sostenible \(Investigadores\):__ Analizaron la incorporación de estas arquitecturas predictivas en el sector energético, comprobando que disminuyen el impacto ecológico y optimizan el uso de los recursos en entornos de manufactura verde\.
- __Automatización Autónoma \(Autores\):__ Desarrollaron previsiones a futuro que apuntan a la consolidación de plantas autónomas de mantenimiento gestionadas íntegramente por IA, limitando la intervención humana a la toma de decisiones finales\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

1\. Vacíos Científicos y Prácticos en el Estado del Arte

Los autores justifican el desarrollo de su investigación señalando deficiencias metodológicas y prácticas en los enfoques de mantenimiento predictivo \(PdM\) previos:

- __Falta de atención en compresores:__ A pesar de ser activos indispensables en la industria manufacturera, los autores señalan que su monitoreo e inspección apenas han sido abordados por la literatura reciente de mantenimiento inteligente\.
- __Deficiencias de los enfoques de sensor único:__ Investigaciones tradicionales han relyed on el monitoreo de un solo parámetro \(como termómetros o sensores de ultrasonido aislados\)\. Se les critica que son costosos y poco informativos, ya que no brindan una perspectiva global sobre el estado real de la máquina\.
- __Falta de integración en tiempo real:__ Los sistemas convencionales dependen en gran medida de bases de datos desconectadas \(*offline*\) o del registro manual de parámetros por parte de los operadores, lo que causa demoras en la detección de fallas\.
- __Limitaciones del hardware industrial tradicional:__ En las fábricas, los controladores lógicos programables \(PLC como el Siemens S7\-1200\) están diseñados para el control físico de la máquina y no para la adquisición masiva de datos\. Intentar extraer datos de ellos de forma continua mediante programas externos \(como scripts de Python\) genera dependencia de conexión permanente y riesgo latente de pérdida de información\.
- __Umbrales definidos de forma arbitraria:__ Se critica que la industria suele establecer los límites de alerta de forma subjetiva o basados únicamente en la experiencia del operador, omitiendo una justificación histórica y estadística del comportamiento de fallas de la máquina\.

2\. Críticas Técnicas del Autor a Modelos Existentes

La motivación de los autores para proponer un enfoque alternativo se basa en las severas limitaciones que muestran los algoritmos del estado del arte al intentar desplegarse en entornos industriales reales:

- __Modelos de Aprendizaje Profundo \(LSTM y CNN\):__ Aunque poseen una alta capacidad predictiva, los autores critican que __requieren volúmenes masivos de datos etiquetados de entrenamiento__ para ser efectivos\. Esto se traduce en un __costo computacional sumamente elevado__ que exige infraestructura dedicada \(como GPUs\) para realizar inferencia en tiempo real, volviéndolos inviables para entornos industriales con recursos limitados\. Asimismo, operan como "cajas negras" con __baja interpretabilidad__\.
- __Modelos Estadísticos \(Redes Bayesianas y Filtros de Kalman\):__ Son útiles en ambientes con datos ruidosos, pero los autores señalan que __exigen un profundo conocimiento experto del dominio__ para configurar y sintonizar con precisión cada uno de sus parámetros, limitando su flexibilidad operativa\.
- __Modelos Híbridos \(Redes Neuronales combinadas con ARIMA o Kalman\):__ Aunque aumentan la precisión del diagnóstico, los autores afirman que estos enfoques combinados __carecen por completo de interpretabilidad__ y presentan una altísima dificultad para ser desplegados en tiempo real en sistemas de producción física\.

3\. Justificación de la Propuesta Tecnológica

Para superar estas barreras, los autores justifican la selección de los componentes de su arquitectura:

1. __La elección de Regresión Lineal:__ Aunque no captura dependencias no lineales complejas, se justifica debido a su __bajo costo computacional, alta interpretabilidad de sus variables y viabilidad para inferencias instantáneas__\. Esto permite eludir los retrasos acumulados por encriptación, protocolos de red y ciberseguridad industrial, siendo óptimo para operar con resiliencia en regiones remotas o con conectividad limitada\.
2. __Integración del módulo Ewon Flexy 205:__ Resuelve los cuellos de botella de los PLC tradicionales al automatizar la adquisición segura y directa de datos en tiempo real, almacenándolos localmente en un búfer de memoria ante caídas de red para evitar pérdidas de información\.
3. __Umbrales del percentil 95:__ Permite definir de forma histórica y estadísticamente justificada las alertas, reduciendo drásticamente las falsas alarmas \(falsos positivos\) en el entorno fabril\.

# Descripción del aporte del autor		\(2 páginas\)

1\. El Problema Central Identificado por el Autor

En el sector manufacturero, los __compresores industriales de aire__ son activos indispensables\. Sin embargo, operan bajo condiciones severas debido a largas jornadas de trabajo, humedad, sobrecalentamiento y fluctuaciones constantes de presión y temperatura\. Estos factores provocan fallas mecánicas progresivas como desgaste, corrosión y fisuras en uniones y sellos, afectando la eficiencia de la máquina y pudiendo derivar en __fallas catastróficas__ si no se realiza una inspección constante\.

El autor destaca tres limitaciones graves del estado de la técnica:

- __Fallas del enfoque de sensor único:__ El monitoreo tradicional con sensores aislados de ultrasonido o termómetros resulta poco informativo y sumamente costoso\.
- __Complejidad de la Inteligencia Artificial \(Cajas Negras\):__ Los modelos complejos de Deep Learning \(como LSTM o CNN\) exigen inmensas cantidades de datos etiquetados y hardware costoso \(GPUs\) para inferencias en tiempo real\. Además, carecen de interpretabilidad para los operadores de planta\.
- __Cuellos de botella de los PLC convencionales:__ Controladores como el Siemens S7\-1200 no están diseñados para la adquisición masiva de datos; usar programas externos como Python para comunicarse continuamente con ellos genera riesgos severos de pérdida de datos ante interrupciones de red\.

2\. Descripción Detallada del Aporte del Autor

Los autores proponen una arquitectura completa IoT e inteligente de extremo a extremo \(*end\-to\-end*\) implementada físicamente en la unidad de compresores de Cégep de Sept\-Îles en Canadá:

- __Arreglo Multisensorial:__ Unifica la captura simultánea de temperatura \(mediante sondas de platino RTD PT100\), presión \(con transmisores de precisión SITRANS P200 para alta y baja escala\) y corriente eléctrica \(mediante transformadores CCT50\-200\)\.
- __Módulo Ewon Flexy 205:__ Actúa como gateway de comunicación, extrayendo datos del PLC Siemens S7\-1200, protegiendo la información con protocolos encriptados hacia la nube y aplicando un __búfer local de datos__ que previene pérdidas de información si se cae el internet\.
- __Base de Datos SQL y Preprocesamiento:__ Garantiza un almacenamiento estructurado en la nube, donde los datos se limpian mediante imputación por la media de registros faltantes, remoción de valores atípicos con el método Z\-score y normalización de variables \(StandardScaler\)\.
- __Regresión Lineal como Modelo Predictivo Ligero:__ El autor demuestra que para el monitoreo físico en tiempo real, la Regresión Lineal ofrece la máxima viabilidad, bajo costo computacional, rápida sintonización, robustez y una __alta interpretabilidad__ de las variables frente a modelos opacos de Deep Learning\. Su modelo alcanzó un __98% de precisión en la métrica del Error Cuadrático Medio \(MSE\)__\.
- __Alertas por Correo Electrónico Estadísticamente Justificadas:__ El modelo realiza inferencias predictivas en intervalos de 60 segundos\. Si las proyecciones rebasan los límites científicos establecidos mediante el __percentil 95__ de fallas históricas \(Temperatura > 30 °C o < 15 °C; Presión > 100 PSI o < 80 PSI; Corriente ±25% de desviación\), el sistema envía de forma automática un correo detallado al operador para realizar un mantenimiento proactivo y evitar daños irreversibles\.

3\. Impacto en la Empresa \(Nivel Micro\)

La implementación física del sistema propuesto por los autores demostró un impacto corporativo sobresaliente:

- __Reducción del 20% en tiempos de inactividad \(*downtime*\):__ Permite prever tendencias de falla y programar preventivamente las paradas en turnos no productivos\.
- __Incremento del 15% en la vida útil de los componentes:__ Evita forzar elementos mecánicos bajo condiciones críticas de sobrecalentamiento antes de su reparación\.
- __Optimización de recursos y costos de inventario:__ Permite identificar prioridades claras de mantenimiento \(como el *Intercooler 1*, que registró 250 anomalías frente a solo 75 del *Intercooler 2*\), evitando costosos reemplazos de componentes sanos y paradas innecesarias\.
- __Eliminación de errores administrativos:__ Al automatizar el flujo completo desde el sensor hasta la alerta, disminuye radicalmente el error y retraso humano característico de los reportes en papel o Excel\.

4\. Impacto en la Sociedad y la Sostenibilidad \(Nivel Macro\)

La investigación aporta un alto valor en términos socioambientales:

- __Manufactura Verde y Sostenibilidad:__ Optimiza el consumo energético de los motores del compresor \(que gastan más electricidad operando con bajo rendimiento\) y disminuye el desperdicio de materiales al extender la durabilidad de las piezas físicas\.
- __Seguridad y Resguardo de Vidas:__ Al monitorear continuamente parámetros de alta presión \(hasta 300 PSI\) y temperatura, se previenen accidentes y explosiones catastróficas, resguardando la integridad física del personal de planta\.
- __Accesibilidad en Regiones Remotas:__ Al estar basado en un modelo computacionalmente ligero como la Regresión Lineal, la solución no requiere de internet de banda ancha de alta velocidad ni infraestructura costosa, permitiendo su despliegue y replicabilidad en pequeñas y medianas empresas \(PyMEs\) o industrias localizadas en __regiones remotas o con conectividad limitada__ \(como las regiones nórdicas\)\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

1\. Adquisición de Datos y Conectividad Física \(IoT\)

El proceso comienza en la planta física con la captura de variables críticas del compresor de aire mediante un arreglo multisensorial:

- __Captura de señales físicas:__ Se mide la temperatura interna y de fluidos con sondas de resistencia de platino __RTD PT100__; la corriente eléctrica consumida por el motor con transformadores __CCT50\-200__; y las presiones de alta y baja escala mediante transmisores __SITRANS P200__\.
- __Concentración inicial:__ Las señales de corriente y presión son procesadas por un módulo de entrada analógica de 13 bits, mientras que la temperatura de alta resolución es recibida por un módulo específico para RTD de 16 bits\. Ambos módulos alimentan directamente al controlador lógico programable \(__PLC Siemens SIMATIC S7\-1200__\)\.
- __Pasarela de datos segura:__ Para superar la necesidad de una conexión permanente y evitar pérdidas de datos \(limitación de los programas externos de Python clásicos\), los autores conectan el PLC al módulo de enlace industrial __Ewon Flexy 205__\. Este gateway realiza tareas esenciales de almacenamiento local temporal \(*data buffering*\) para proteger la información en caso de interrupción de red, y encripta las transmisiones hacia la nube\.

2\. Gestión de Datos en la Nube y Saneamiento \(Preprocesamiento\)

Una vez que los flujos de datos son transmitidos por el gateway, entran a una etapa de ordenamiento estructurado y preprocesamiento analítico:

- __Almacenamiento Estructurado \(Base de Datos SQL\):__ Los registros recibidos se insertan en una base de datos relacional mediante lenguaje __SQL__, permitiendo realizar consultas complejas y análisis de series de tiempo gracias a marcas temporales \(*timestamps*\) unificadas\.
- __Tratamiento de Valores Faltantes:__ Si un sensor sufre una desconexión momentánea, el sistema aplica una __imputación por la media__, reemplazando las celdas vacías con el promedio aritmético de la variable\. Si la ausencia de datos en una variable supera el cinco por ciento del total, la característica se descarta por completo para evitar sesgos\.
- __Remoción de Ruido e Inconsistencias:__ Se utiliza el método estadístico de __Z\-score \(puntuación estándar\)__ para identificar y eliminar datos atípicos \(*outliers*\) en las lecturas de presión y temperatura, descartando valores que se desvíen significativamente del promedio histórico de la muestra\.
- __Normalización de Variables:__ Todas las características independientes se transforman matemáticamente utilizando el escalador estándar \(__StandardScaler__\), el cual ajusta las variables para que tengan una media equivalente a cero y una varianza igual a uno\. Esto asegura que las diferentes escalas de medición \(como PSI y grados Celsius\) no afecten la velocidad de convergencia del modelo\.
- __Selección de Características \(*Feature Selection*\):__ Se analizan las correlaciones de los parámetros y se contrasta la información con el conocimiento de expertos en mantenimiento industrial, descartando variables redundantes para agilizar el procesamiento computacional\.

3\. Modelado Predictivo \(Regresión Lineal\)

Para garantizar un procesamiento veloz en tiempo real y alta transparencia en la toma de decisiones, los autores seleccionan la __Regresión Lineal por Mínimos Cuadrados Ordinarios__ como el algoritmo núcleo del sistema, justificando su bajo costo computacional frente a modelos opacos de Deep Learning:

- __Ajuste del Modelo:__ El algoritmo busca la combinación lineal óptima de coeficientes que mejor describa la trayectoria de desgaste del equipo\. Esto se realiza aplicando el método de estimación de mínimos cuadrados, cuyo propósito es minimizar el __Error Cuadrático Medio \(MSE\)__ entre los valores calculados por la recta de regresión y las observaciones reales de la planta\.
- __Validación Cruzada y Sintonización:__
	- __División de datos:__ El dataset histórico preprocesado se segmenta en un ochenta por ciento para la fase de entrenamiento y un veinte por ciento para la fase de pruebas\.
	- __Validación de 5 Pliegues \(K\-Fold = 5\):__ Se subdividen los datos de entrenamiento en cinco partes independientes para entrenar y evaluar el modelo cinco veces de manera rotativa, certificando que el sistema sea estable y no sufra de sobreajuste \(*overfitting*\) ante datos nunca antes vistos\.
	- __Exploración de Regularización:__ Se evaluaron variantes como la regresión Ridge \(con penalización para evitar coeficientes desmesurados\) y Lasso \(para forzar la selección automática de características clave\)\. También se evaluaron transformaciones polinómicas de segundo grado para explorar tendencias de desgaste curvas\.
- __Métricas de Evaluación del Modelo:__ El rendimiento de la regresión se evalúa mediante cinco métricas estándar: Error Cuadrático Medio \(MSE\), Error Absoluto Medio \(MAE\), coeficiente de determinación \(puntuación R\-cuadrado para medir qué tan bien explica el modelo la variabilidad de los datos\), tasa de Recall \(sensibilidad para detectar fallas antes de que ocurran\) y la puntuación F1 \(balance de precisión y Recall para evitar falsas alarmas\)\.

4\. Inferencia en Tiempo Real y Envío de Alertas

Una vez entrenado y validado, el modelo optimizado se almacena para realizar inferencias automáticas en la planta:

- __Inferencia Recurrente:__ El sistema procesa los datos de los sensores en intervalos fijos de __60 segundos__\.
- __Umbrales Científicamente Justificados:__ En lugar de establecer límites arbitrarios, los autores fijaron los umbrales de seguridad basados en el __percentil noventa y cinco \(95th percentile\)__ de las fallas del histórico de la máquina, con la validación de expertos industriales:
	- *Temperatura:* Alerta si supera los 30 °C o cae por debajo de los 15 °C\.
	- *Presión:* Alerta si supera los 100 PSI o cae por debajo de los 80 PSI\.
	- *Corriente eléctrica:* Alerta si se desvía más de un veinticinco por ciento del comportamiento esperado\.
- __Mecanismo de Notificación:__ Si los parámetros de salida del modelo predictivo exceden estos umbrales del percentil 95, el sistema activa automáticamente un servicio de mensajería que envía un __correo electrónico de advertencia al operador__ con los detalles del sensor afectado y el tiempo de ocurrencia, permitiendo programar una corrección oportuna\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# \. ¿Cómo se realizaron las pruebas? \(Metodología de Validación\)

# Los autores implementaron y probaron su sistema directamente en una unidad de compresor de aire industrial real ubicada en el Cégep de Sept\-Îles, en Canadá\. El proceso de pruebas se estructuró a través de los siguientes pasos:

# Montaje de Adquisición de Datos: El compresor de aire se equipó con un arreglo de sensores físicos para medir temperatura \(sondas de resistencia de platino\), corriente eléctrica \(transformadores de corriente\) y presión \(transmisores de baja y alta escala\)\. Estos sensores se conectaron directamente a un controlador lógico programable \(PLC\) de Siemens para realizar la recolección y procesamiento inicial de las señales\.

# Pasarela Industrial Autónoma: Para solucionar las fallas de pérdida de datos por interrupciones de red \(un problema común en scripts externos\), integraron el módulo de enlace industrial Ewon Flexy 205\. Este dispositivo extrajo la información del PLC, aplicó un almacenamiento local temporal \(búfer de datos\) para evitar pérdidas ante caídas de red, y transmitió los datos de manera encriptada a una base de datos estructurada en lenguaje SQL en la nube\.

# Preparación y Limpieza de Datos: Antes de entrenar el modelo, se aplicaron técnicas para asegurar la calidad de la información: los datos faltantes de sensores desconectados se completaron con el promedio \(imputación por la media\), los ruidos y valores atípicos se eliminaron usando el método de puntuación estándar \(Z\-score\) y las escalas de las variables se normalizaron de forma estándar para que tuvieran media cero y varianza uno\.

# División del Conjunto de Datos: Para evaluar la efectividad real del algoritmo ante información nunca antes vista, los datos históricos preprocesados se dividieron en un ochenta por ciento para el entrenamiento del modelo y un veinte por ciento para la fase de pruebas\.

# Validación Cruzada de Cinco Pliegues: Se aplicó una validación cruzada de cinco pliegues \(K\-Fold = 5\) para entrenar y evaluar el modelo en cinco subconjuntos diferentes de forma rotativa, certificando que el sistema sea estable ante nuevos datos y no sufra de sobreajuste\. Además, se comparó el modelo con un predictor básico basado en el promedio histórico \(Naïve Mean Predictor\) para demostrar que el algoritmo inteligente realmente superaba las estimaciones al azar\.

# Inferencia y Alertas en Tiempo Real: El modelo de Regresión Lineal entrenado ejecutó predicciones en intervalos constantes de sesenta segundos\. Si las proyecciones de salida superaban los límites de seguridad definidos estadísticamente bajo el percentil noventa y cinco \(temperatura mayor a treinta grados Celsius o presión fuera del rango de ochenta a cien libras por pulgada cuadrada\), el sistema activaba automáticamente un servicio de mensajería que enviaba una alerta por correo electrónico al operador de planta\.

# 2\. Análisis de los Resultados Obtenidos

# Los resultados de las pruebas físicas demostraron una alta confiabilidad y viabilidad del modelo de Regresión Lineal:

# Precisión del Modelo: El algoritmo de regresión propuesto alcanzó una precisión del noventa y ocho por ciento medida a través de la métrica del error cuadrático medio\.

# Identificación de Componentes Críticos \(Intercoolers\):

# Intercooler Uno: Registró una temperatura promedio de veintiocho punto cinco grados Celsius y sufrió fluctuaciones que superaron el límite de alerta de treinta grados más de doscientas cincuenta veces durante las pruebas, con un pico máximo de treinta y cinco punto dos grados\. Esto lo catalogó como la prioridad número uno para mantenimiento preventivo\.

# Intercooler Dos: Mostró un comportamiento más estable con un promedio de veintisiete punto un grados y solo superó el límite de alerta en setenta y cinco ocasiones, alcanzando un pico máximo de veintiuno punto siete grados\.

# Motor: Se mantuvo como el componente más térmicamente estable, con un promedio de veintiséis punto ocho grados y una fluctuación máxima que nunca superó los veintinueve punto tres grados\.

# Predicción de Tendencias Temporales: El análisis temporal reveló firmas de degradación claras antes de que ocurra una falla física:

# La temperatura mostró un aumento lento y progresivo, lo que permite realizar pronósticos de fallas a largo plazo\.

# Las fluctuaciones de presión indicaron una tendencia a la baja que se intensifica significativamente entre dos y cuatro horas antes de una falla, sirviendo como un sistema de alerta a mediano plazo frente a fugas o desgastes de componentes\.

# Los picos anormales de corriente eléctrica ocurren justo antes del colapso de la máquina debido a la sobrecompensación del motor, siendo la última señal de alerta para intervención inmediata\.

# Independencia de Variables: El análisis de correlación mostró valores de correlación cercanos a cero entre los componentes \(un máximo de cero punto cero cero sesenta y dos entre las presiones de los intercoolers\), lo que confirmó que cada elemento se comporta de forma independiente, justificando el uso de modelos predictivos individuales\.

# 3\. Impacto Operativo y Económico

# La implementación de esta arquitectura predictiva de bajo costo computacional generó mejoras sustanciales en la planta:

# Reducción del Downtime: Logró disminuir los tiempos de inactividad no planificados de la planta en aproximadamente un veinte por ciento\.

# Extensión de Vida Útil: Incrementó el ciclo de vida útil de los componentes del compresor en un quince por ciento promedio gracias a la detección temprana y a las intervenciones de mantenimiento oportunas\.

# Eficiencia Computacional: Al usar Regresión Lineal en lugar de redes complejas \(como LSTM o CNN\), se demostró la viabilidad de procesar las alertas instantáneamente sin requerir de costosas tarjetas de video \(GPUs\)\. Esto hace que el sistema sea sumamente viable para implementarse en pequeñas empresas o en industrias localizadas en regiones remotas o con conectividad de red limitada\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

1\. Métricas de Error Utilizadas por el Autor

Para evaluar el rendimiento del modelo de Regresión Lineal y la eficacia del sistema de alertas electrónicas, los autores propusieron cinco métricas de control en su diseño metodológico:

- __Error Cuadrático Medio \(MSE\):__ Mide el promedio de las diferencias al cuadrado entre el valor de desgaste real y el calculado por el modelo\. Es la métrica base para entrenar y ajustar la recta de regresión\.
- __Error Absoluto Medio \(MAE\):__ Calcula la diferencia promedio lineal y directa de las desviaciones\. Al no elevar los términos al cuadrado, es mucho más robusto frente a la presencia de ruidos o datos atípicos en los sensores\.
- __Coeficiente de Determinación \(R2 Score\):__ Representa qué tan bien el modelo de regresión explica el comportamiento y la variación de las variables físicas medidas en la planta\.
- __Sensibilidad \(Recall Score\):__ Evalúa qué tan efectivo es el algoritmo para identificar y predecir de forma temprana las fallas mecánicas reales del compresor antes de que ocurran\.
- __Puntuación F1 \(F1 Score\):__ Es una métrica armónica que balancea la precisión y la sensibilidad, garantizando que el sistema envíe advertencias de fallo verdaderamente útiles sin saturar al operario con falsas alarmas\.

2\. Resultados Obtenidos y Comparación

La implementación física del modelo en la planta de Cégep de Sept\-Îles en Canadá arrojó resultados altamente positivos:

- __Precisión Predictiva:__ El algoritmo de Regresión Lineal alcanzó un __noventa y ocho por ciento de precisión__ medido a través del Error Cuadrático Medio \(MSE\)\.
- __Reducción del Downtime e Incremento de Vida Útil:__ Se disminuyeron en aproximadamente un __veinte por ciento__ las paradas de línea imprevistas y se extendió en un __quince por ciento__ la durabilidad de los componentes mecánicos del compresor\.
- __Desempeño frente a otros Modelos \(Cualitativo\):__
	- *Frente a Deep Learning \(LSTM, CNN\):* Aunque los algoritmos de aprendizaje profundo logran precisiones teóricas sumamente elevadas, los autores señalan que requieren __recursos de cómputo masivos \(como GPUs\) y un alto tiempo de entrenamiento__, lo que los hace poco viables para implementaciones baratas en tiempo real\. El modelo de Regresión Lineal, en cambio, ofrece un costo de procesamiento mínimo y una __total interpretabilidad de sus variables__\.
	- *Frente a Modelos Híbridos y Estadísticos clásicos:* Los modelos híbridos operan como "cajas negras" difíciles de interpretar por los operadores de mantenimiento, mientras que las Redes Bayesianas y Filtros de Kalman exigen un alto costo de sintonización y calibración por expertos del dominio\.

3\. Comentarios Críticos de la Evaluación

Lo que fue correcto e innovador:

- __Uso de Recall y F1 en Regresión:__ Es un gran acierto metodológico implementar métricas de clasificación en un problema de regresión continua\. Al ligar la predicción numérica con los umbrales de seguridad definidos estadísticamente bajo el percentil noventa y cinco \(como una temperatura máxima de treinta grados Celsius\), los autores pudieron medir formalmente qué tan confiable es su canal de alertas por correo electrónico\.
- __Validación de 5 Pliegues \(K\-Fold = 5\):__ Incorporar un entrenamiento rotativo sobre cinco particiones diferentes de datos y compararlo con un modelo predictivo rudimentario basado en la media \(*Naïve Mean Predictor*\) asegura que la precisión del noventa y ocho por ciento sea estadísticamente robusta y no producto de una coincidencia del conjunto de datos\.

Lo que se pudo haber mejorado:

- __Omitir los valores numéricos de las métricas secundarias:__ Aunque los autores definen formalmente el uso de MAE, Coeficiente de Determinación \(R2\), Recall y F1\-Score en su metodología, __no reportan ningún valor numérico de estas métricas en la sección de resultados__\. El documento se limita a citar el noventa y ocho por ciento de precisión del MSE, dejando un vacío sobre el comportamiento cuantitativo del balance de falsos positivos y falsos negativos de las alertas\.
- __Falta de validación cruzada empírica:__ Para respaldar plenamente su afirmación de que la Regresión Lineal es superior por su balance de precisión\-costo computacional, los autores __debieron entrenar otros algoritmos \(como Random Forest o LSTM\) sobre el mismo dataset del compresor__ para contrastar numéricamente el tiempo de ejecución y la precisión\.
- __Ausencia de una función de costo asimétrica:__ Un Falso Negativo \(no detectar un sobrecalentamiento crítico en los intercoolers\) puede provocar una falla catastrófica y costos inmensos en la planta\. En contraste, un Falso Positivo \(una alerta falsa que inicia una revisión rutinaria preventiva\) tiene un costo mínimo\. Ajustar el entrenamiento del modelo para penalizar con mayor peso los Falsos Negativos habría alineado el algoritmo con la realidad financiera del negocio\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

1\. Críticas y Observaciones al Artículo \(Perspectiva Crítica\)

Al realizar una lectura rigurosa de los experimentos y de la metodología expuesta por los autores en este estudio, se pueden estructurar tres objeciones técnico\-científicas fundamentales:

- __Inconsistencia en la Definición de Precisión:__ Los autores declaran reiteradamente que el modelo obtuvo un __"98% de precisión en la métrica del Error Cuadrático Medio \(MSE\)"__2\. Desde una perspectiva formal de ciencia de datos, esta afirmación es técnicamente errónea\. El MSE es una métrica de error absoluto que mide desviaciones promedio al cuadrado \(por ende, tiene unidades físicas al cuadrado, como grados Celsius o PSI al cuadrado\) y no puede expresarse de forma nativa como un porcentaje de precisión a menos que se normalice\. Es muy probable que se refirieran al coeficiente de determinación \($R^2$\), pero la falta de precisión matemática en un manuscrito arbitrado de sensores resta rigor científico al texto\.
- __Ausencia de Comparación Empírica:__ A lo largo del manuscrito, se justifica el uso de la Regresión Lineal argumentando que los modelos complejos de Deep Learning \(como LSTM o CNN\) o híbridos son computacionalmente costosos y difíciles de implementar en tiempo real3more\_horiz\. Sin embargo, esta comparación se realiza únicamente a nivel cualitativo basándose en literatura externa46\. Los autores __omitieron entrenar y evaluar estos modelos de referencia sobre su propio conjunto de datos del compresor__\. Sin pruebas cuantitativas que demuestren que el incremento de precisión de un modelo complejo no justifica su costo computacional, la elección de la Regresión Lineal permanece como una suposición teórica en lugar de un hecho empírico validado\.
- __Paradoja de la Correlación en el Heatmap:__ En la sección de resultados se detalla que el mapa de calor de correlación \(Heatmap\) muestra coeficientes extremadamente cercanos a cero entre todos los parámetros medidos por los sensores \(con un máximo registrado de apenas 0\.0062\)7\. Los autores concluyen que esto demuestra la independencia de los componentes7\. No obstante, si todas las variables independientes de los sensores tienen una correlación lineal cercana a cero entre sí y con respecto al comportamiento del sistema, un modelo de Regresión Lineal carecería matemáticamente de poder predictivo \(los coeficientes de la pendiente tenderían a cero\)\. Esta contradicción sugiere que el mapa de calor se calculó erróneamente o que existe una desconexión en la explicación del objetivo del modelo de regresión\.

2\. Aportes Constructivos al Artículo \(Nuestras Propuestas Originales\)

Para solventar estos vacíos técnicos y ampliar el impacto práctico de la investigación, se proponen los siguientes tres aportes originales como si fuesen de tu autoría:

Aporte A: Implementación de Regresores No Lineales de Bajo Cómputo \(SVR y Árboles\)

- __Descripción:__ Se propone incorporar algoritmos de Machine Learning de complejidad media, tales como las Máquinas de Soporte Vectorial para Regresión \(SVR\) con funciones de kernel no lineales ligeras, o Árboles de Decisión con profundidad limitada \(*Pruning*\)\.
- __Justificación:__ Los propios autores reconocen que la Regresión Lineal es incapaz de capturar dinámicas físicas no lineales complejas \(por ejemplo, en el reservorio de aire, donde el comportamiento de la presión es inherentemente no lineal\)4more\_horiz\. El uso de SVR o árboles de decisión ligeros permitiría capturar estas no linealidades del compresor con una precisión significativamente mayor que la Regresión Lineal ordinaria, pero manteniendo un costo computacional y una latencia de inferencia sumamente bajos, viables para procesarse en tiempo real sin requerir tarjetas gráficas \(GPUs\)4\.

Aporte B: Configuración Dinámica de Umbrales mediante Agrupamiento \(Clustering\)

- __Descripción:__ Reemplazar los límites de alerta estáticos \(como el percentil 95 global utilizado por el autor\) por un sistema de __umbrales adaptativos dinámicos__ sintonizados mediante aprendizaje no supervisado \(como K\-Means o DBSCAN\)\.
- __Justificación:__ Las condiciones operativas de un compresor industrial varían drásticamente según la temperatura ambiental exterior \(especialmente en regiones nórdicas\) y los ciclos de producción de la planta9\. Un umbral de temperatura rígido de 30 °C puede provocar falsas alarmas durante el verano o no detectar un calentamiento anómalo peligroso durante el invierno si la máquina opera a temperaturas ambientales muy bajas10\. El clustering permitiría agrupar dinámicamente los datos en "estados de operación normales" \(baja carga, alta carga, arranque frío\) y definir límites de alerta personalizados para cada estado, reduciendo de forma drástica los falsos positivos1112\.

Aporte C: Introducción de una Función de Costo Financiero Asimétrico

- __Descripción:__ Proponer el diseño de una función de pérdida personalizada para el entrenamiento y evaluación de los algoritmos de mantenimiento predictivo, que asigne costos económicos reales a las desviaciones predictivas de los sensores\.
- __Justificación:__ En la práctica industrial manufacturera, un error de tipo Falso Negativo \(el modelo predice que el compresor está operando de forma normal, pero ocurre una falla catastrófica de presión\) genera pérdidas masivas por paradas de producción y reparaciones de emergencia\. Por el contrario, un Falso Positivo \(el sistema emite una alerta preventiva que resulta en una inspección rápida e de bajo costo\) tiene un costo operativo marginal\. Al entrenar el modelo minimizando una función de pérdida asimétrica en lugar del MSE tradicional, se optimiza la toma de decisiones predictivas priorizando la resiliencia financiera del negocio2\.

