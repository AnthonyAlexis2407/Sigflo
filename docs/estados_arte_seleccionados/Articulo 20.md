__Plantilla del Estado del Arte__

__Author \(s\): Bernardo Tormos, Benjamín Pla, Ramón Sánchez\-Márquez y Jose Luis Carballo__

__Títle of paper: Explainable AI Using On\-Board Diagnostics Data for Urban Buses Maintenance Management: A Study Case__

__Journal: Information__

__Volume \(issue\): Volumen 16, Número 2 \(Artículo 74\)__

__pag – pag \(year\):__ __1 – 24 \(2025\)__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

1\. Diagnóstico y Predicción de Fallas en Vehículos de Carretera y Agrícolas

- __Taie, Diab y Elhelw \(2012\):__ Desarrollaron un sistema de diagnóstico y mantenimiento remoto utilizando __Máquinas de Soporte Vectorial por Mínimos Cuadrados \(LS\-SVM\)__\. Logró una __precisión del 93%__ al estimar la Vida Útil Remanente \(RUL\) de componentes\. Sus limitaciones radican en la __complejidad de integración__ física del sistema y sus __altos costos iniciales__ de adopción\.
- __Theissler \(2017\):__ Diseñó un clasificador basado en un enfoque de ensamble para detectar fallas conocidas y desconocidas mediante datos multivariados de pruebas en ruta\. Alcanzó una __puntuación F2 promedio del 77% y una robustez del 85%__\. Se destaca por ser una solución directa "lista para usar", pero se limita estrictamente al __análisis fuera de línea \(offline\)__\.
- __Prytz, Nowaczyk, Rögnvaldsson y Byttner \(2015\):__ Crearon un modelo de __Bosques Aleatorios \(Random Forest\)__ para predecir averías en compresores de aire de camiones a partir de registros de mantenimiento y telemetría\. Logró un __77% de precisión__ y estimó __ahorros de 1\.66 millones de euros__\. Sus principales trabas fueron la __baja frecuencia temporal de los datos__ y su carácter puramente fuera de línea\.
- __Ravi, Surabhi y Shah \(2022\):__ Utilizaron __Árboles de Decisión y SVM__ para predecir fallas en transmisiones, sistemas eléctricos y baterías\. Registraron un __80% de precisión__, optimizaron calendarios de mantenimiento e integraron datos IoT\. Sin embargo, mostraron debilidades al __procesar datos ruidosos o faltantes__ y al intentar implementar modelos interpretables en producción\.
- __Singh, Hungund y Kukret \(2024\):__ Emplearon rastreadores web y el algoritmo __ID3__ para clasificar fallas y priorizar el mantenimiento, reportando alta precisión y automatización\. Sus límites fueron la __dependencia de bases de datos pequeñas__ y la __incapacidad de ID3 para trabajar con variables continuas__\.
- __Mafla\-Yépez, Morales\-Bayetero, Hernández\-Rueda y Benavides\-Cevallos \(2023\):__ Aplicaron aprendizaje supervisado en motores de tractores agrícolas utilizando árboles de decisión y datos de vibraciones\. Obtuvieron una __eficiencia general del 95%__\. Su limitación principal fue el __uso de datos restringidos__ y la __alta necesidad de intervención manual__ para etiquetar la información\.

2\. Mantenimiento Predictivo en Flotas de Autobuses Urbanos

- __Byttner, Rögnvaldsson y Svensson \(2011\) \- Enfoque COSMO:__ Propusieron un sistema autoorganizado para detectar fallas en autobuses usando los sensores estándar instalados de fábrica\. Detectó de forma exitosa todas las fallas del sistema de enfriamiento del motor, pero su limitación es la __baja precisión ante sistemas con variabilidad compleja__\.
- __Killeen, Ding, Kiringa y Yeap \(2019\) \- Enfoque ICOSMO:__ Evolución del anterior que integra IoT y ML semisupervisado para refinar la selección de sensores en flotas de transporte público\. Procesó diariamente __1 GB de datos del bus \(protocolo J1939\)__\. Su debilidad fue que la validación física se limitó a __un solo autobús__ y reportó __altos costos de hardware__ para un despliegue masivo\.
- __Silva \(2022\):__ Aplicó algoritmos __K\-means y agrupamiento jerárquico__ sobre datos de consumo de combustible telemáticos del protocolo FMS de una flota de __214 autobuses durante seis meses__\. Sus principales desafíos fueron lidiar con __bases de datos incompletas__ y un número limitado de señales de sensores\.

3\. Modelos de Deep Learning y Pronóstico Avanzado

- __Massaro, Selicato y Galiano \(2020\):__ Diseñaron un sistema con hardware IoT que combina una __red neuronal de perceptrón multicapa \(MLP\-ANN\)__ para predecir desgaste de motor y __K\-means__ para analizar conductas de conducción\. Reportó un bajo error cuadrático medio \(MSE\), pero tuvo una __restricción física en el hardware__ para incorporar nuevos sensores\.
- __Bhave, Adiga, Powar y Mckinley \(2021\):__ Compararon TabNet, RNN y el modelo de __Tiempo de Falla Acelerado de Weibull \(AWFT\)__ para estimar la RUL de actuadores de turbocompresores en motores diésel\. AWFT lideró con un __índice de concordancia de 0\.94__\. Su limitación fue la dispersión de datos y la __dificultad para modelar fallas de carácter aleatorio__\.

4\. Inteligencia Artificial Explicable \(XAI\) en Mantenimiento

- __McKinley, Somwanshi, Bhave y Verma \(2020\):__ Implementaron la técnica de explicabilidad __SHAP__ sobre registros del módulo de control para diagnosticar fallas en sensores de NOx\. Se criticó que su enfoque se __limitó al uso exclusivo de SHAP__, sin procesar variables dinámicas continuas\.
- __Pashami et al\. \(2023\):__ Evaluaron el mantenimiento predictivo explicable en vehículos industriales pero __restringieron su estudio a una única técnica de post\-hoc__, careciendo de un análisis dinámico multimodal que apoye de forma práctica al personal del taller\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

1\. Motivación del Autor y Justificación del Estudio

La motivación central de la investigación surge del gran impacto operativo y económico que sufren las flotas de transporte público debido a las exigentes condiciones del tráfico urbano\. Los autobuses urbanos operan continuamente bajo ciclos de paradas frecuentes, velocidades promedio muy bajas y prolongados tiempos en ralentí\. Este patrón de conducción impide que el sistema de escape alcance y sostenga las altas temperaturas requeridas \(de 240 °C a 500 °C\) para completar la regeneración del filtro de partículas diésel \(DPF\)\. Como consecuencia directa, se producen fallas y detenciones constantes del proceso de regeneración que fuerzan al motor a operar de forma suboptimal, acelerando exponencialmente la degradación del aceite del motor debido a la dilución por combustible\.

Para una empresa municipal de transportes, cambiar prematuramente el aceite de motor a flotas de más de 200 vehículos representa un incremento masivo en los costos de mantenimiento preventivo\. Sin embargo, el equipo técnico se encuentra con un vacío operativo insalvable: __la falta de documentación e información detallada sobre la lógica de control interna que gobierna los estados de regeneración en el software del fabricante__\. Por ende, el autor justifica la urgencia de su estudio en la necesidad de usar Machine Learning e Inteligencia Artificial Explicable \(XAI\) para desvelar estas reglas de control físico de forma que los gerentes de mantenimiento puedan optimizar la confiabilidad y vida útil de los autobuses sin depender de las cajas negras propietarias\.

2\. Críticas Específicas a Trabajos y Enfoques Anteriores

Los autores justifican la originalidad de su metodología señalando que, a pesar del rápido crecimiento del Machine Learning en el sector automotriz, los estudios precedentes padecen limitaciones y vacíos teóricos severos:

- __Altos costos de adquisición e infraestructura:__ Critican que frameworks avanzados de diagnóstico, como el modelo remoto LS\-SVM de Taie et al\. o la arquitectura ICOSMO de Killeen et al\., acarrean una __alta complejidad de integración física__ y __costos iniciales de hardware muy elevados__, limitando la validación del ICOSMO a un solo autobús en lugar de una flota completa\.
- __Restricciones a análisis fuera de línea \(*Offline*\):__ Enfoques clásicos como los clasificadores de ensamble de Theissler para pruebas de carretera o el uso de Bosques Aleatorios de Prytz et al\. para compresores de aire se limitan de manera estricta al __análisis de datos históricos fuera de línea__, impidiendo un diagnóstico o intervención preventiva en tiempo real durante las rutas de trabajo\.
- __Insuficiencia en el volumen y tipo de variables analizadas:__ Modelos basados en árboles de decisión ID3 \(Singh et al\.\) o algoritmos de diagnóstico agrícola \(Mafla\-Yépez et al\.\) son criticados por su __dependencia de bases de datos extremadamente reducidas__, su necesidad de __intervención manual__ constante para etiquetar las anomalías de vibración, o por la __incapacidad matemática del algoritmo ID3 para procesar variables continuas__\. En el mismo sentido, la aplicación de algoritmos K\-means sobre datos telemáticos tradicionales de flotas \(como en el estudio de Silva\) sufre por la existencia de __datos incompletos y un número muy limitado de señales físicas__ capturadas\.
- __Rigidez de hardware y dispersión en Deep Learning:__ Los autores apuntan que los sistemas con redes neuronales MLP\-ANN integradas en placas electrónicas inteligentes \(Massaro et al\.\) tienen una __capacidad sumamente restringida para conectar sensores adicionales__ en el hardware del autobús\. Al mismo tiempo, enfoques de pronóstico RUL basados en TabNet o RNN sufren por la __alta dispersión de la información telemática__ y la dificultad técnica para capturar fallas mecánicas de naturaleza puramente aleatoria\.
- __Crítica del vacío metodológico en XAI aplicado a autobuses:__ Los autores denuncian un descuido recurrente en los poquísimos estudios que intentaron aplicar Inteligencia Artificial Explicable en autobuses urbanos:
	1. Se limitan a extraer patrones de __registros estáticos de talleres o capturas instantáneas \(*snapshots*\)__ de la ECU obtenidas solo en el momento crítico de la avería, ignorando el flujo de datos dinámicos continuos del vehículo en marcha\.
	2. Se restringen exclusivamente a evaluar la explicabilidad mediante __un único método \(SHAP\)__, sin considerar otras técnicas alternativas que ofrezcan diferentes dimensiones e interpretaciones visuales complementarias\.
	3. La aplicación integral de modelos de Machine Learning y __múltiples técnicas XAI sobre datos dinámicos y continuos de telemetría OBDII en autobuses urbanos es prácticamente inexistente en la literatura científica__, lo que sustenta y valida el aporte original de este caso de estudio combinando XGBoost, LightGBM, Random Forest, SVM, SHAP, PDP e ICE\.

Tareas en Curso:

\- \[x\] Extract and synthesize "Estado del arte" for Source 20 \(Tormos et al\., 2025\)

\- \[x\] Publish "Estado del arte" as \`estado\-del\-arte\-v20\.md\`

\- \[x\] Extract and synthesize "Motivación del autor y críticas a otros trabajos" for Source 20 \(Tormos et al\., 2025\)

\- \[x\] Publish "Motivación y Críticas" as \`motivacion\-critica\-v20\.md\`

\- \[ \] Extract and synthesize "Descripción del aporte del autor" for Source 20 \(Tormos et al\., 2025\)

\- \[ \] Extract and synthesize "Proceso para obtener el aporte" for Source 20 \(Tormos et al\., 2025\)

\- \[ \] Extract and synthesize "Proceso para resolver el problema \(pruebas y análisis de resultados\)" for Source 20 \(Tormos et al\., 2025\)

\- \[ \] Extract and synthesize "Métricas y resultados obtenidos" for Source 20 \(Tormos et al\., 2025\)

\- \[ \] Extract and synthesize "Observaciones y críticas suyas al artículo" for Source 20 \(Tormos et al\., 2025\)

# Descripción del aporte del autor		\(2 páginas\)

1\. El Problema Central Identificado por los Autores

Los autores exponen que las flotas de autobuses en servicio urbano operan continuamente bajo ciclos de tráfico sumamente demandantes \(paradas frecuentes, velocidades muy bajas y prolongados tiempos en ralentí\)\. Este patrón dinámico impide de forma sistemática que el sistema de escape alcance y sostenga de manera continua las temperaturas críticas \(de 240 °C a 500 °C\) que requiere el Filtro de Partículas Diésel \(DPF\) para completar sus ciclos normales de regeneración física y limpieza de hollín\.

Como consecuencia directa, las regeneraciones automáticas se interrumpen y detienen reiteradamente, forzando al motor a operar de manera suboptimal, lo que a su vez __desencadena una degradación acelerada del aceite lubricante de motor__\. El kilometraje útil útil entre cambios obligatorios de aceite disminuye drásticamente\. Para complicar esto, la empresa municipal de transportes se enfrenta a un vacío técnico crítico: __la lógica del sistema de control del filtro del fabricante opera como una "caja negra" propietaria y sin documentación detallada__, lo que impide que el equipo de mantenimiento proponga medidas de corrección sustentadas en el conocimiento de las variables físicas que gatillan cada estado de regeneración\.

2\. Impacto de la Avería y los Procesos Suboptimales

- __Impacto en la Empresa \(Nivel Micro\):__ La reducción del kilometraje útil del aceite genera un incremento masivo e ineficiente en los costos de mantenimiento preventivo\. Este impacto financiero se expande drásticamente al considerar que esta problemática afecta de forma sistemática a flotas masivas de __más de 200 autobuses equipados con este sistema de postratamiento de gases de escape__\. Asimismo, la inactividad de los vehículos y la pérdida de confiabilidad mecánica atentan de manera directa contra la regularidad de las frecuencias de paso y, por tanto, la calidad del servicio de transporte\.
- __Impacto en la Sociedad y el Medio Ambiente \(Nivel Macro\):__ Si los ciclos de regeneración fallan y el DPF pierde eficiencia de retención, se incrementan de forma directa las emisiones de hollín y partículas microscópicas de carbón al aire\. Esto viola normativas estrictas como la __Euro VI\-D__ e incrementa la contaminación atmosférica urbana, afectando directamente la salud respiratoria de los ciudadanos y la sustentabilidad global del ecosistema metropolitano\.

3\. Descripción del Aporte Metodológico y Tecnológico

Los autores aportan una metodología robusta que combina aprendizaje supervisado y explicabilidad para revelar y optimizar el sistema de control físico de la regeneración:

- __Enfoque One\-vs\-Rest \(OvR\):__ Dividió de forma individual los tres estados de regeneración registrados por la ECU \(Estado 4 \- Control de Temperatura, Estado 8 \- Inyección de Combustible, y Estado 32 \- Habilitado sin información teórica\) para modelarlos de forma independiente mediante tareas de clasificación binaria\.
- __Patrones de Modelado Exitosos:__ Evaluaron XGBoost, LightGBM, Random Forest y SVM\. __LightGBM demostró el mejor rendimiento predictivo__ al ser evaluado con el F1\-Score sobre las clases minoritarias, contrarrestando el desbalance de datos de la telemetría\.
- __Aporte de Inteligencia Artificial Explicable \(XAI\):__ Rompieron el paradigma de "caja negra" combinando simultáneamente __SHAP, PDP e ICE__ sobre datos continuos de telemetría OBDII recopilados durante __7 meses de operación real__\. SHAP determinó que la __temperatura de salida del catalizador de oxidación diésel \(DOC\)__ es la variable física más influyente para clasificar los Estados 4 y 8\.
- __Establecimiento de Umbrales Físicos:__ El estudio demostró de forma empírica que el Estado 8 \(etapa ideal donde se inyecta combustible en el escape para quemar el hollín\) requiere condiciones de velocidad del autobús __superiores a 30 km/h__ y revoluciones de régimen del motor situadas en el rango de __1000 a 1200 rpm__\. Además, XAI identificó que el misterioso Estado 32 se activa en los instantes iniciales del proceso, correlacionándose con lecturas negativas temporales de delta de NOx en el SCR\.

4\. Propuestas de Mejora Estratégica Diseñadas

Los autores convierten el conocimiento predictivo de los umbrales de la IA en dos planes de acción prácticos e inmediatos para la empresa operadora de transportes:

1. __Rotación de Autobuses en Rutas de Servicio:__ Alternar de forma coordinada los autobuses de rutas puramente céntricas y congestionadas \(donde la baja velocidad impide regenerar\) con rutas metropolitanas de mayor velocidad promedio para propiciar la autolimpieza frecuente del filtro\.
2. __Reprogramación de los Puntos de Cambio de Transmisión:__ Modificar el software de la caja automática \(que actualmente cambia a marchas largas de forma económica a tan solo 900 rpm\) para forzar al motor a alcanzar regímenes de __1000 a 1200 rpm__ antes de cambiar de marcha, permitiendo generar la carga térmica necesaria para iniciar la regeneración rápida del DPF\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

El proceso metodológico diseñado por los autores para desvelar la lógica del filtro de partículas diésel \(DPF\) y proponer soluciones operativas se fundamenta en un enfoque de __aprendizaje supervisado de clasificación binaria__ estructurado mediante la estrategia __One\-vs\-Rest \(OvR\)__1more\_horiz\. Dado que el estado de regeneración \(*Regeneration Status*\) es una variable nominal multiclase con tres estados activos \(4, 8 y 32\)3more\_horiz, esta estrategia descompone el problema en tres subtareas predictivas independientes, comparando individualmente cada estado contra todos los demás1more\_horiz:

- __Modelo 1:__ Clasifica el Estado 4 \(Control de temperatura\) frente al resto de los estados37\.
- __Modelo 2:__ Clasifica el Estado 8 \(Inyección de combustible en escape\) frente al resto de los estados37\.
- __Modelo 3:__ Clasifica el Estado 32 \(Fase habilitada sin información teórica\) frente al resto de los estados37\.

1\. Depuración de Datos y Preprocesamiento

El tratamiento de la telemetría recolectada mediante el sistema OBDII durante 7 meses de operación real78 contempló tres pasos clave para asegurar la calidad de las predicciones:

- __Filtro de Fase Activa:__ Se eliminaron todos los registros donde la regeneración estaba inactiva \(__Estado 2__\), lo que depuró el __96\.49% de la base de datos original__9more\_horiz\. Esto concentró el análisis únicamente en las ventanas temporales de regeneración activa9\.
- __Eliminación de Anomalías:__ Se purgaron de la base de datos 16 puntos atípicos \(*outliers*\), caracterizados por activaciones y desactivaciones completadas en un intervalo menor a 3 minutos11\. Este comportamiento no representa el proceso físico real, el cual suele tomar de 20 a 40 minutos11\.
- __Reducción de Multicolinealidad:__ Mediante mapas de calor y el coeficiente de correlación de Pearson, se detectaron correlaciones térmicas muy elevadas debido a la cercanía física de los sensores en el escape1213\. Para evitar redundancia y sobreajuste, se seleccionó únicamente __la temperatura de salida del catalizador de oxidación diésel \(DOC outlet temp\)__ por tener la correlación más fuerte con el target12more\_horiz\.

2\. Ingeniería de Características \(Feature Engineering\)

Para enriquecer el dataset con dinámicas físicas complejas, los autores aplicaron ingeniería de características para calcular tres nuevas variables basadas en el conocimiento práctico del dominio automotriz15more\_horiz:

- __Tasa de Cambio de Temperatura \(Temp Change Rate\):__ Mide la velocidad de variación térmica del flujo de escape para evaluar dinámicas transitorias1416: $$\\text\{Temp Change Rate\} = \\frac\{\\Delta\\text\{Temp\}\_\{\\text\{DOC\}\}\}\{\\Delta\\text\{Duration\}\}$$14more\_horiz
- __Delta de Presión del DPF \(Pressure Delta DPF\):__ Evalúa la resistencia al paso de los gases para estimar el nivel de obstrucción física del filtro de partículas18: $$\\text\{DPF Pressure Delta\} = \\text\{DPF Backpressure inlet\} \- \\text\{DPF Backpressure outlet\}$$1718
- __Delta de NOx en el SCR \(NOx Delta SCR\):__ Determina la eficiencia de conversión química del catalizador del sistema de reducción catalítica selectiva18: $$\\text\{NOx Delta\} = \\text\{SCR NOx inlet\} \- \\text\{SCR NOx outlet\}$$1718

3\. Algoritmos de Clasificación e Hiperparámetros

Los autores implementaron y optimizaron cuatro modelos clásicos mediante búsqueda de cuadrícula \(__Grid Search__\) para determinar sus hiperparámetros óptimos \(como *max\_depth*, *n\_estimators*, *learning\_rate*, *scale\_pos\_weight*, *C* y *kernel*\)19more\_horiz:

1. __LightGBM:__ Algoritmo de gradient boosting sumamente rápido por su división foliar y agrupamiento exclusivo de características22\.
2. __XGBoost:__ Extreme Gradient Boosting, basado en árboles de decisión regularizados con control de dispersión22\.
3. __Random Forest:__ Método de ensamble basado en múltiples árboles de decisión paralelos para reducir el sobreajuste2223\.
4. __Support Vector Machine \(SVM\):__ Clasificador que busca un hiperplano de máxima separación utilizando kernels no lineales de base radial \(RBF\)2123\.

Para evaluar los clasificadores ante el fuerte desbalance de clases, se priorizó el __F1\-Score sobre la clase minoritaria__ como métrica central de desempeño, utilizando las siguientes fórmulas matemáticas2425:

- $$\\text\{Precision\} = \\frac\{\\text\{TP\}\}\{\\text\{TP\} \+ \\text\{FP\}\}$$2426
- $$\\text\{Recall\} = \\frac\{\\text\{TP\}\}\{\\text\{TP\} \+ \\text\{FN\}\}$$2426
- $$\\text\{F1\-Score\} = 2 \\times \\frac\{\\text\{Precision\} \\times \\text\{Recall\}\}\{\\text\{Precision\} \+ \\text\{Recall\}\}$$2426

4\. Técnicas de Inteligencia Artificial Explicable \(XAI\)

El núcleo interpretativo de la metodología consistió en la aplicación de tres técnicas post\-hoc de Inteligencia Artificial Explicable para romper el carácter de "caja negra" de los algoritmos y definir los límites lógicos de la ECU1more\_horiz:

- __SHAP \(Shapley Additive Explanations\):__ Basado en teoría de juegos cooperativos, calculó las contribuciones marginales de cada sensor en las decisiones del modelo, utilizando gráficos agregados de __Beeswarm__ y gráficos de __Dependencia__ para evaluar interacciones de variables continuas26more\_horiz\.
- __PDP \(Partial Dependence Plots\):__ Representó visualmente el impacto promedio de variables clave individuales \(como la velocidad del autobús y el régimen del motor\) en la probabilidad de activar un estado específico de regeneración30more\_horiz\.
- __ICE \(Individual Conditional Expectation\):__ Mapeó las trayectorias de dependencia de cada observación física de manera desagregada, permitiendo descubrir interacciones no lineales complejas y variaciones individuales que el promedio del PDP suele suavizar30more\_horiz\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# 1\. Marco de Pruebas Experimentales y Recolección de Datos

# Los autores diseñaron sus pruebas experimentales utilizando como sujeto de estudio un autobús híbrido diésel de 12 metros que cumple con la estricta normativa de emisiones Euro VI\-D\. Este autobús operó de manera constante en una ruta interurbana fija durante un período continuo de 7 meses, lo que ayudó a minimizar variables exógenas de ruido físico y estabilizó las lecturas operativas de la telemetría\.

# La captura de los datos experimentales se realizó a través del puerto de Diagnóstico de a Bordo \(OBDII\), extrayendo variables de estado y lecturas de sensores de la Unidad de Control Electrónico \(ECU\) del sistema de postratamiento de escape\. La descarga de la base de datos se realizó en formato CSV con una frecuencia de muestreo de intervalos fijos de 3 minutos\.

# 2\. Tratamiento de Datos e Implementación del Modelo

# Para estructurar un entorno de pruebas robusto, los datos crudos pasaron por etapas rigurosas de depuración y optimización científica:

# Aislamiento de la Fase Activa: Se descartaron todas las ventanas temporales inactivas \(Estado 2\), eliminando de la base de datos el 96\.49% de la telemetría original para concentrar el entrenamiento de los algoritmos en las dinámicas térmicas reales de regeneración activa\.

# Remoción de Anomalías Transitorias: Se purgaron de las pruebas 16 puntos donde el estado de regeneración se encendía y apagaba en un intervalo menor a 3 minutos, ya que esto representa un error electrónico y no la combustión física real del hollín, que toma entre 20 y 40 minutos\.

# Eliminación de Redundancia: Debido a la cercanía física de los sensores en el escape, las variables de temperatura presentaban multicolinealidad severa\. Los autores resolvieron esto seleccionando de forma exclusiva la temperatura de salida del catalizador \(DOC outlet temp\) por tener el mayor coeficiente de correlación de Pearson con el target\.

# Ajuste de Modelos Competitivos: Utilizando búsqueda por cuadrícula \(Grid Search\) con validación cruzada, se ajustaron y calibraron los hiperparámetros de cuatro algoritmos de Machine Learning: LightGBM, XGBoost, Random Forest y SVM\. El desbalance de las clases se compensó evaluando el rendimiento mediante el F1\-Score en la clase minoritaria\.

# 3\. Análisis de Resultados de las Pruebas de Machine Learning

# El comportamiento comparativo de los clasificadores binarios bajo el enfoque One\-vs\-Rest \(OvR\) demostró que el algoritmo LightGBM obtuvo el mejor desempeño predictivo en todas las tareas de prueba:

# Resultados para el Estado 4 \(Control de Temperatura\): LightGBM lideró la clasificación con un F1\-Score de 0\.9333 sobre la clase activa minoritaria, superando a XGBoost \(0\.9091\), Random Forest \(0\.8904\) y SVM \(0\.8889\)\.

# Resultados para el Estado 8 \(Inyección Activa de Combustible\): LightGBM obtuvo el rendimiento más sólido con un F1\-Score de 0\.9032 en la clase de inyección activa frente al 0\.9000 de XGBoost, el 0\.8571 de Random Forest y el 0\.7980 de SVM\.

# Resultados para el Estado 32 \(Fase Habilitada sin Información\): Al ser una clase extremadamente infrecuente \(0\.17% de los datos\), el rendimiento decayó de forma general\. No obstante, LightGBM se mantuvo como el algoritmo más preciso con un F1\-Score de 0\.5714, superando a XGBoost \(0\.5641\) y superando ampliamente la inestabilidad de las Máquinas de Soporte Vectorial \(0\.3562\)\.

# 4\. Interpretación de Umbrales Físicos Mediante XAI

# Para que el equipo de mantenimiento pudiera interpretar las decisiones lógicas de LightGBM sin la opacidad de una "caja negra", se aplicaron simultáneamente técnicas de explicabilidad post\-hoc \(SHAP, PDP e ICE\), revelando límites operativos claros:

# Identificación del Factor Principal: Los valores globales de SHAP identificaron de forma unánime que la temperatura de salida del DOC es el factor determinante para activar tanto el Estado 4 \(a temperaturas bajas\) como el Estado 8 \(a temperaturas elevadas ideales para la regeneración\)\.

# Umbral Físico de Velocidad: El análisis con gráficos PDP demostró que la influencia de la velocidad del autobús es nula por debajo de los 30 km/h\. Sin embargo, a partir de los 26 km/h comienza a incrementar la probabilidad de inyección de combustible \(Estado 8\), volviéndose sumamente determinante al aproximarse a los 40 km/h\.

# Régimen de Operación del Motor: Las gráficas mostraron un comportamiento parabólico donde la velocidad del motor incrementa sustancialmente la probabilidad de regenerar de manera eficiente cuando se sitúa en el rango estricto de 1000 a 1200 rpm\.

# Decodificación del Estado 32: Las pruebas explicativas demostraron que el Estado 32 se asocia a los momentos de arranque del proceso \(baja duración\) combinados con valores físicamente anómalos de delta de NOx negativos en el SCR\. Los autores demostraron que este estado se activa temporalmente debido a la falta de estabilidad térmica inicial, donde los sensores registran transiciones rápidas de presión\.

# 5\. Validación de Soluciones en la Flota

# Los resultados experimentales permitieron proponer e implementar con éxito dos directrices para la empresa municipal de transportes:

# Rotación Programada de Autobuses: Intercambiar de forma controlada los vehículos de rutas congestionadas y lentas por trayectos interurbanos de mayor velocidad constante \(superiores a 30 km/h\) para propiciar la autolimpieza pasiva regular del filtro\.

# Reprogramación de la Transmisión: Modificar el modo de operación económico de la caja de cambios automática \(que realizaba cambios ascendentes tempranos a solo 900 rpm\) para permitir al motor alcanzar regímenes de 1000 a 1200 rpm, asegurando la carga térmica idónea para autolimpiar el filtro sin degradar el aceite lubricante del motor\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

1\. Métricas de Desempeño Implementadas y sus Fórmulas

Dado el severo desbalance de clases del dataset \(donde el Estado 2 inactivo representa el 96\.49% original y, tras su remoción, persiste una notable asimetría entre los estados activos\)12, los autores descartaron adecuadamente el uso de la exactitud global \(*Accuracy*\)2\. En su lugar, evaluaron el desempeño basándose en las siguientes métricas sobre las clases minoritarias23:

- __Precisión \(Precision\):__ Mide la exactitud del modelo al clasificar las muestras positivas para evitar falsas alertas de inspección en taller3: $$\\text\{Precision\} = \\frac\{\\text\{TP\}\}\{\\text\{TP\} \+ \\text\{FP\}\}$$
- __Sensibilidad / Exhaustividad \(Recall\):__ Evalúa la capacidad del clasificador de identificar todos los estados de regeneración activos reales para evitar omitir averías3: $$\\text\{Recall\} = \\frac\{\\text\{TP\}\}\{\\text\{TP\} \+ \\text\{FN\}\}$$
- __F1\-Score:__ Es la media armónica entre la Precisión y la Sensibilidad, utilizada por los autores como el criterio de decisión fundamental para seleccionar el mejor algoritmo por cada estado clasificado3: $$\\text\{F1\-Score\} = 2 \\times \\frac\{\\text\{Precision\} \\times \\text\{Recall\}\}\{\\text\{Precision\} \+ \\text\{Recall\}\}$$

2\. Resultados Obtenidos y Comparación Competitiva

Bajo la estrategia One\-vs\-Rest \(OvR\)4, el modelo __LightGBM demostró un desempeño predictivo superior e integral__ frente a XGBoost, Random Forest y SVM en todas las subtareas de clasificación binaria5more\_horiz:

- __Para el Estado 4 \(Control de Temperatura\):__ __LightGBM lideró con un F1\-Score de 0\.9333__ en la clase activa, logrando un balance perfecto de 0\.9333 tanto en Precisión como en Sensibilidad6\. Superó a XGBoost \(0\.9091\), Random Forest \(0\.8904\) y SVM \(0\.8889\)6\.
- __Para el Estado 8 \(Inyección de Combustible\):__ __LightGBM obtuvo el mejor rendimiento con un F1\-Score de 0\.9032__ en la clase activa, superando a XGBoost \(0\.9000\), Random Forest \(0\.8571\) y a SVM \(0\.7980\)67\.
- __Para el Estado 32 \(Fase Habilitada sin Información\):__ A pesar del impacto extremo del desbalance \(0\.17% de los datos\)1, __LightGBM se mantuvo como el algoritmo más preciso con un F1\-Score de 0\.5714__, superando a XGBoost \(0\.5641\) y superando ampliamente la inestabilidad de las Máquinas de Soporte Vectorial \(0\.3562\)67\.

Comparación con la Literatura Previa:

Los resultados predictivos obtenidos por LightGBM \(F1\-Scores de __0\.93__ para el Estado 4 y __0\.90__ para el Estado 8\) superan sustancialmente la precisión de los modelos de referencia aplicados a sistemas de automoción identificados en el estado del arte8:

- Excede el rendimiento del clasificador de ensamble de __Theissler \(2017\)__ para detectar fallas múltiples en ruta, el cual reportó un F2\-Score promedio de __0\.77__8\.
- Supera la precisión de los algoritmos de Bosques Aleatorios propuestos por __Prytz et al\. \(2015\)__ para compresores de aire de camiones, que alcanzaron un __0\.77__ de precisión general8\.
- Supera los resultados de __Ravi et al\. \(2022\)__, quienes implementaron Árboles de Decisión y SVM para fallas de transmisión y baterías registrando una precisión máxima del __0\.80__8\.

3\. Comentarios Críticos de Viabilidad Metodológica

Aciertos de la Metodología:

1. __Enfoque en el F1\-Score:__ El desbalance masivo de los estados de regeneración hace inviable el uso del *Accuracy* tradicional\. La decisión de priorizar el F1\-Score es matemáticamente idónea para evitar que el clasificador ignore los comportamientos de las clases minoritarias2\.
2. __Estrategia One\-vs\-Rest \(OvR\):__ En lugar de forzar una clasificación multiclase rígida, el OvR facilitó la sintonización independiente de hiperparámetros por cada fase termodinámica de limpieza del filtro9\.

Limitaciones y Áreas de Oportunidad \(¿Qué más se pudo hacer?\):

1. __Integración de Métricas de Costo Asimétrico:__ En el contexto del transporte público, un Falso Negativo \(no detectar que el Estado 8 falló, resultando en dilución de aceite y daño de motor\) es catastróficamente más costoso para la empresa que un Falso Positivo \(un aviso de inspección preventiva del filtro innecesario\)\. El estudio pudo incorporar métricas cost\-sensitive o utilizar la medida __F2\-Score__ \(como en Theissler, 2017\) para dar mayor peso relativo a la sensibilidad \(*Recall*\) sobre la precisión8\.
2. __Área Bajo la Curva de Precisión\-Exhaustividad \(AUPRC\):__ En lugar de evaluar los modelos en un único umbral de decisión estático de 0\.5, el análisis se habría beneficiado al reportar la métrica AUPRC para analizar de manera integral la resiliencia del clasificador ante el desbalance\.
3. __Técnicas de Remuestreo para el Estado 32:__ El estudio pudo implementar técnicas de remuestreo sintético como __SMOTE__ \(Synthetic Minority Over\-sampling Technique\) sobre la clase minoritaria del Estado 32 para balancear el set de entrenamiento y elevar el F1\-Score desde el moderado 0\.57 obtenido7\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

1\. Críticas Metodológicas al Planteamiento del Autor

- __Insuficiencia en la Resolución Temporal:__ Los autores emplean una frecuencia de muestreo de __3 minutos__ en la telemetría OBDII\. Al tratarse de un fenómeno transitorio y rápido como la regeneración térmica y la inyección auxiliar de diésel, un muestreo tan lento corre el riesgo de omitir transiciones rápidas y desvirtuar los umbrales de activación de la ECU\.
- __Baja Capacidad de Generalización:__ Al usar __un único autobús híbrido de 12 metros en una sola ruta interurbana__, el estudio carece de representatividad para predecir el comportamiento en una flota real municipal donde coexisten motores puramente diésel, diferentes estilos de conducción, tráfico céntrico severo y topografías variables\.
- __Brecha de Rendimiento Crítica en el Estado 32:__ El modelo LightGBM obtuvo un __pobre F1\-Score de 0\.5714__ para clasificar el Estado 32\. Los autores se limitaron a justificar este bajo desempeño por el severo desbalance de clases \(0\.17% de los datos\), en lugar de aplicar técnicas de remuestreo complejas o balanceo por coste\.
- __Falta de Explicación Termodinámica de Anomalías:__ El análisis de explicabilidad SHAP reveló picos de activación anómalos para el Estado 32 a 350 °C y 500 °C, seguidos de una caída en la zona óptima de 550 °C\. Los propios autores admiten que __este comportamiento no se pudo explicar mediante principios físicos o mecánicos__, atribuyéndolo meramente a ruido estadístico\.
- __Solución Incompleta sobre la Transmisión:__ Proponer retrasar los cambios de marcha de la transmisión automática \(de la velocidad económica de 900 rpm a un rango de 1000–1200 rpm\) para forzar la regeneración térmica, __omite modelar la penalización en el consumo de combustible y el aumento de emisiones globales de CO2__, lo que resulta contraproducente para un operador municipal de transporte sustentable\.

2\. Aportes Constructivos y Propuestas de Extensión Científica

- __Framework Matemático de Optimización Multiobjetivo:__ Proponemos una ecuación de balance de costos que permita a la empresa transportista evaluar de forma cuantitativa si el costo financiero por el incremento del consumo de combustible al operar a mayores rpm es inferior al costo de cambio prematuro del aceite lubricante por dilución\.
- __Balanceo Avanzado con SMOTE\-Tomek y Pérdida Asimétrica:__ Implementar un preprocesamiento sintético SMOTE\-Tomek para limpiar el ruido en la frontera de decisión térmica y penalizar con un mayor peso relativo los Falsos Negativos \(fases de regeneración activa no detectadas\) dentro del algoritmo LightGBM\.
- __Algoritmo Dinámico y Predictivo de Despacho de Rutas:__ Desarrollar un sistema automatizado que evalúe diariamente la contrapresión acumulada en el DPF \(Pressure Delta DPF\) de cada autobús para asignar de forma dinámica las unidades críticas a trayectos suburbanos rápidos, automatizando la autolimpieza pasiva\.
- __Enfoque de Aprendizaje por Transferencia \(Transfer Learning\):__ Utilizar la red de LightGBM pre\-entrenada con el autobús híbrido Euro VI\-D como modelo base y ajustar mediante *fine\-tuning* las capas lógicas superiores para adaptarla rápidamente a autobuses diésel Euro V y motores de gas natural de la flota municipal con mínima cantidad de muestras telemáticas\.

