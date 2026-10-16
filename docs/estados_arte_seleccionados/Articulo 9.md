__Plantilla del Estado del Arte__

__Author \(s\): Romulo Gonçalves Lins, Tiago Nascimento de Freitas y Ricardo Gaspar__

__Títle of paper: *Methodology for Commercial Vehicle Mechanical Systems Maintenance: Data\-Driven and Deep\-Learning\-Based Prediction*__

__Journal: *IEEE Access*__

__Volume \(issue\): Volumen 13__

__pag – pag \(year\): Año: 2025__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

En la literatura científica sistematizada por los autores en su sección de trabajos relacionados, el aprendizaje profundo \(*deep learning*\) se describe como una piedra angular para el mantenimiento predictivo \(PdM\) de vehículos comerciales, impulsado por la disponibilidad de datos de sensores y la necesidad de automatizar la detección de fallas\. Los enfoques previos se dividen habitualmente en metodologías a bordo \(*onboard*\), que analizan datos en tiempo real, y fuera de bordo \(*off\-board*\), que procesan registros históricos masivos empleando mayor capacidad de cómputo\.

De acuerdo con el análisis de la literatura realizado en el artículo, los trabajos previos más relevantes se agrupan en las siguientes áreas de desarrollo:

__1\. Procesamiento de Datos, Selección de Características y Balance de Clases__

- __Puchalski:__ Utilizó señales de vibración de motores de encendido provocado por chispa con el fin de diagnosticar defectos en el sistema de válvulas mecánicas\. Su aporte consistió en extraer características estadísticas de dimensionalidad reducida para identificar anomalías mecánicas de forma eficiente\.
- __Prytz et al\.:__ Aplicaron modelos de Bosques Aleatorios \(*Random Forest*\) combinados con selección de características basada en filtros para predecir fallas en compresores de aire de camiones\. Para resolver el desafío del desbalance de clases \(donde los eventos de falla son minoritarios\), implementaron la técnica de sobremuestreo sintético de minorías \(SMOTE\)\.
- __De Freitas et al\.:__ Demostraron la utilidad de emplear variantes de Redes Generativas Adversarias \(GAN\) para generar muestras sintéticas de modos de falla inusuales o poco comunes, logrando así mejorar el rendimiento predictivo y la robustez de los clasificadores de fallas\.

__2\. Modelos Secuenciales y Series Temporales \(RNN, LSTM y BiLSTM\)__

- __Carvalho et al\.:__ Desarrollaron una revisión sistemática de literatura donde reportaron que algoritmos como *Random Forest*, redes neuronales clásicas y enfoques basados en Redes Neuronales Recurrentes \(RNN\) continúan siendo las herramientas más comunes y potentes en entornos industriales para el análisis de series temporales\.
- __Chen et al\.:__ Destacaron que las redes de memoria a largo y corto plazo \(LSTM\) exhiben una estabilidad notablemente superior en comparación con los modelos tradicionales de aprendizaje automático al pronosticar fallas en compresores de aire sobre horizontes de tiempo extendidos\.
- __Panda y Singh:__ Propusieron una estrategia holística del ciclo de vida de los datos orientada a la reducción del tiempo de inactividad de los vehículos \(*downtime*\)\. Su enfoque integró predicciones de mediano y largo plazo directamente dentro de los flujos de trabajo de mantenimiento de los compresores de aire\.

__3\. Mecanismos de Atención, Transformadores y Aprendizaje Federado__

- __Ogunfowora y Najjaran:__ Ilustraron cómo las arquitecturas basadas en mecanismos de atención \(Transformers\) superan a las redes RNN convencionales en la detección de anomalías en datos de sensores industriales\. Su trabajo demostró que el uso de atención de cabezales múltiples permite enfatizar de forma precisa los segmentos temporales críticos de la degradación\.
- __Nath et al\.:__ Combinaron codificadores de tipo Transformer con redes neuronales de gráficos \(GNN\) para realizar la fusión de datos de múltiples sensores, logrando la predicción de fallas en tiempo real en sistemas de rotor complejos dentro de líneas de fabricación\.
- __Angelopoulos et al\.:__ Desarrollaron un marco de trabajo de Aprendizaje Federado \(*Federated Learning*\) aplicado a la navegación y el transporte marítimo\. Su investigación demostró que es posible entrenar modelos de mantenimiento predictivo de forma colaborativa entre diferentes organizaciones sin necesidad de compartir o centralizar los datos crudos, preservando la privacidad de la información de las flotas\.

__4\. Técnicas de Reducción de Dimensionalidad y Clasificación Temática__

- __Ashraf et al\.:__ Realizaron un estudio detallado sobre las diferentes técnicas de reducción de dimensionalidad específicas para el manejo y procesamiento de datos de series temporales\.
- __Selvi et al\.:__ Aplicaron algoritmos de aprendizaje automático para predecir y clasificar de manera específica las fallas en el sistema de presión de aire \(APS\) de los camiones de la flota comercial de Scania\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

La motivación de los autores para proponer una nueva metodología de mantenimiento predictivo \(PdM\) surge de la identificación de brechas metodológicas y limitaciones prácticas significativas en los enfoques de diagnóstico de flotas comerciales de servicio pesado, las cuales restringen su aplicabilidad real en la industria\. A través de un riguroso examen de la literatura previa, los autores justifican la necesidad de su trabajo formulando críticas específicas en torno a cuatro deficiencias fundamentales:

- __Asunción irreal de cobertura de sensores e instrumentación total:__ Los autores critican que la gran mayoría de los estudios predictivos previos asumen de manera poco realista que existe una cobertura de sensores completa o una instrumentación especializada diseñada para monitorear individualmente cada componente o subsistema bajo análisis\. En la realidad operativa de las flotas comerciales, componentes críticos de alto desgaste como el __turbocompresor__ carecen de sensores dedicados para medir de forma continua su condición\. Esto provoca que las fallas mecánicas en el mundo real solo sean detectadas de forma tardía, cuando el conductor nota anomalías directas de rendimiento en la ruta\.
- __Enfoque restrictivo en un único dominio de datos \(Telemetría a bordo\):__ Se critica fuertemente que las metodologías previas se enfoquen de manera exclusiva en el dominio de señales capturadas en tiempo real por la telemetría a bordo \(*onboard data*\)\. Los autores justifican su estrategia multidominio demostrando que basarse únicamente en datos a bordo resulta inadecuado, ya que los códigos de falla de diagnóstico \(DTC\) suelen activarse de forma reactiva, es decir, cuando el componente ya opera por debajo de los límites deseados o ha sufrido una falla total\. Al depender solo de datos a bordo, se omiten las valiosas bases de datos y registros detallados de fallas recopilados de forma periódica en los talleres de reparación especializados y las especificaciones técnicas de diseño\.
- __Complejidad algorítmica innecesaria e inestabilidad ante datos limitados:__ El artículo critica de manera implícita la tendencia en el estado del arte de utilizar de forma generalizada modelos de gran complejidad y dimensionalidad \(como redes neuronales convolucionales o Transformers\) para la predicción de series temporales\. Si bien reconocen que estas arquitecturas sobresalen bajo un volumen de datos masivo e ininterrumpido, los autores argumentan y comprueban en pruebas experimentales que estos modelos sufren de sobreajuste \(*overfitting*\) y demuestran una baja estabilidad bajo condiciones de escasez o cobertura de datos parciales, exigiendo además un costo computacional inasumible\. Esto justifica la adopción de modelos basados en secuencias robustas como LSTM y BiLSTM, ideales para lidiar de forma eficiente con volúmenes moderados y sensores limitados\.
- __Subestimación del desbalance de clases y los valores nulos:__ Se expone una crítica a la literatura existente por subenfatizar o ignorar la presencia sistemática de valores nulos y el desbalance extremo de datos de fallas reales \(donde los eventos de daño severo representan una minoría absoluta del conjunto de datos\)\. Los autores argumentan que omitir un tratamiento de datos adecuado genera sesgos severos en los clasificadores\. Así, justifican la introducción rigurosa de técnicas de imputación temporal consecutiva y el uso de sobremuestreo sintético \(SMOTE\) para calibrar y estabilizar el rendimiento real de los modelos\.

De este modo, al señalar las limitaciones del diagnóstico puramente a bordo y de los enfoques mono\-fuente, los autores justifican el desarrollo de un marco que fusiona datos de telemetría operativa con historiales de talleres de mantenimiento y especificaciones de ingeniería\. Esto permite salvar la brecha en la cobertura de sensores mediante el acoplamiento de modelos secuenciales de aprendizaje profundo estables bajo condiciones de datos limitados\.

# Descripción del aporte del autor		\(2 páginas\)

__1\. El Problema Identificado por el Autor__

En el panorama actual de la industria del transporte comercial, las empresas se enfrentan a un escenario disruptivo caracterizado por la digitalización, la conectividad vehicular, las plataformas bajo demanda y la búsqueda de soluciones sostenibles1\. Dentro de este ecosistema, los vehículos comerciales de servicio pesado constituyen un eslabón fundamental en las cadenas de suministro modernas, de manera especial en aquellas regiones geográficas cuya infraestructura logística depende prioritariamente del transporte terrestre por carretera2\.

En este contexto, factores como la robustez, la alta confiabilidad de las unidades y la minimización de los tiempos de inactividad \(*downtime*\) son determinantes críticos para asegurar la competitividad y la rentabilidad de las flotas de camiones2\. No obstante, la constante evolución tecnológica de los vehículos comerciales modernos ha provocado un incremento sustancial en su complejidad\. Los camiones actuales incorporan múltiples sistemas mecánicos e hidráulicos interconectados, una gran cantidad de sensores y sistemas de control electrónico a bordo sumamente intrincados2\. Esta complejidad de diseño tiene como consecuencia directa un aumento probabilístico en la ocurrencia de fallas mecánicas e imprevistos operativos2\.

El autor señala que el mantenimiento predictivo \(PdM\) tradicional e integrado de forma exclusiva a bordo \(*onboard*\) presenta serias limitaciones para prevenir estas fallas debido a varios factores críticos:

- __Códigos de falla reactivos:__ Los códigos de diagnóstico de fallas \(DTC\) generados por las Unidades de Control Electrónico \(ECU\) se activan típicamente cuando un componente o subsistema ya ha fallado o está operando significativamente por debajo de los umbrales de rendimiento establecidos3\. Por lo tanto, confiar únicamente en los DTC de advertencia impide realizar un diagnóstico preventivo oportuno3\.
- __Falta de instrumentación dedicada:__ En las grandes flotas comerciales, existen componentes mecánicos críticos sometidos a altos niveles de desgaste que __carecen de sensores de monitoreo de condición específicos__, debido a limitaciones físicas, de diseño o de costos4\. Un ejemplo emblemático de esta problemática es el __turbocompresor__4\.
- __Limitaciones físicas de adquisición:__ Aunque una ECU moderna puede monitorear más de 20,000 variables a nivel interno de la red del área de control \(CAN\), las limitaciones físicas del ancho de banda solo permiten registrar un subconjunto restringido de señales de manera remota \(normalmente de 100 a 130 variables\)5\.
- __Monitoreo incompleto:__ Al no existir un sensor directo que mida la integridad física o el desgaste del turbocompresor, las anomalías de funcionamiento solo se identifican de manera tardía, cuando el conductor en carretera percibe una pérdida de potencia notable u otros problemas de rendimiento dinámico4\. Aunque ciertos sensores del motor y del sistema de postratamiento de gases de escape reflejan indirectamente las anomalías del turbocompresor, estas señales de telemetría por sí solas no logran capturar los sutiles patrones de degradación que anteceden a una rotura o falla catastrófica4\.

__2\. Impacto del Problema en la Empresa y en la Sociedad__

- __Impacto Económico y Operativo en la Empresa:__ Para las empresas transportistas y los operadores de flotas pesadas, el mantenimiento mecánico representa uno de los centros de costos operativos más significativos\. El impacto directo de una __falla imprevista en carretera__ se traduce en pérdidas financieras inmediatas y severas2\. Cuando un camión comercial se detiene inesperadamente debido a una avería en el turbocompresor, la empresa debe asumir el costo de remolque de emergencia, tarifas de reparación prioritarias en talleres externos y la inactividad improductiva del vehículo \(*downtime*\)26\. Asimismo, el tiempo de inactividad forzado rompe la planificación de rutas y provoca __retrasos críticos en las entregas de mercancías__, desorganizando las cadenas de distribución de los clientes finales y deteriorando de forma grave la calidad del servicio al cliente y la reputación de la empresa transportista2\. La transición de esquemas de mantenimiento tradicionales basados rígidamente en intervalos de kilometraje o tiempo hacia rutinas predictivas fluidas es vital para optimizar el inventario de repuestos, incrementar la disponibilidad y reducir sustancialmente los costos de operación globales7\.
- __Impacto en la Sociedad y el Medio Ambiente:__ A nivel social y económico general, la cadena de suministro global depende directamente de la resiliencia y la puntualidad de las flotas de transporte terrestre\. Las disrupciones en la entrega de insumos médicos, alimentos, combustibles o materias primas industriales repercuten en desabastecimientos y sobrecostos que terminan afectando la economía del consumidor final\. Desde una perspectiva ambiental, el turbocompresor —desarrollado originalmente por Alfred Büchi en 1905— posee el propósito fundamental de aumentar la densidad del aire admitido en la cámara de combustión para elevar el rendimiento del motor, aprovechando la energía residual de la presión y temperatura de los gases de escape que de otro modo se desperdiciaría89\. Un turbocompresor operando con desgaste mecánico severo o fallas incipientes degrada significativamente la eficiencia térmica del motor, disparando de manera directa el __consumo de combustible y multiplicando la emisión de gases contaminantes nocivos__ para la salud pública y el medio ambiente6\.

__3\. El Aporte Científico y Metodológico del Autor__

Para resolver de manera definitiva las limitaciones del monitoreo puramente a bordo y la falta de sensores especializados en componentes críticos, el autor propone un __marco de trabajo unificado y una estrategia de mantenimiento predictivo basada en aprendizaje profundo que explota datos multidominio de diversas fuentes__1011\.

El aporte metodológico del autor se desglosa en los siguientes componentes fundamentales:

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

                  |           FUENTES DE DATOS              |

                  |  \- Datos Operativos \(Telemetría CAN\)    |

                  |  \- Especificaciones Técnicas \(Umbrales\) |

                  |  \- Registros de Mantenimiento de Taller |

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

                                       |

                                       v

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

                  |         ETAPA DE PREPROCESAMIENTO       |

                  |  \- Imputación temporal \(bandas 5,000 km\)|

                  |  \- Balanceo de clases minoritarias      |

                  |    mediante algoritmo SMOTE \(16% \-> 50%\)|

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

                                       |

                                       v

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

                  |            MODELADO PREDICTIVO          |

                  |  \- Ventana deslizante \(90 días antes\)   |

                  |  \- Arquitecturas Secuenciales Deep      |

                  |    Learning \(Stacked LSTM & BiLSTM\)     |

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

                                       |

                                       v

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

                  |      DECISIONES Y RETORNO FINANCIERO     |

                  |  \- Optimización basada en Cost\-Score     |

                  |  \- Detección proactiva \(Recall: 98\.65%\)  |

                  \+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\+

__A\. Fusión de Información Multifuente \(Multi\-Sourced Data Fusion\)__

El aporte central de la metodología radica en contrarrestar la falta de un sensor de condición directa en el turbocompresor mediante la integración sinérgica de tres tipos de información disponibles en la industria automotriz4more\_horiz:

1. __Datos de Especificaciones Técnicas \(TSD\):__ Definen los rangos admisibles de diseño \(parámetros de temperatura, presión máxima de sobrealimentación, etc\.\), los cuales se transforman en variables de ingeniería que guían al modelo para discernir si las lecturas están dentro de los límites de tolerancia esperados12\.
2. __Datos de Mantenimiento de Taller \(MD\):__ Registran las fechas, kilometrajes y descripciones detalladas de los reemplazos y reparaciones del turbocompresor realizados por mecánicos expertos12\. Esto aporta un registro empírico indispensable para etiquetar las series temporales y establecer con exactitud los horizontes de falla12\.
3. __Datos Operativos de Telemetría \(OD\):__ Mediciones continuas del funcionamiento del motor y del sistema de postratamiento \(temperatura de los gases de escape antes y después del turbocompresor, restricción del flujo de aire, consumo de combustible, velocidad del motor, carga, presión y temperatura del aceite, etc\.\) obtenidas a través de la red de comunicación CAN vehicular y transmitidas periódicamente vía GSM o 4G/5G6more\_horiz\.

__B\. Enfoque Predictivo de Ventana Deslizante \(Sliding\-Box Approach\)__

El autor define el problema de predicción de la integridad del turbocompresor como una tarea de clasificación binaria longitudinal utilizando la metodología de ventana deslizante \(*Sliding\-Box*\)15\.

- Bajo esta estrategia, se evalúa si un vehículo presenta un comportamiento mecánico anómalo que anticipe una falla inminente en un horizonte temporal futuro específico \($\\Delta t$\)1516\.
- Con base en la recomendación de expertos del sector, se definió un __horizonte de predicción de 90 días__ anteriores al evento físico del reemplazo o reparación del turbocompresor en el taller1718\.
- Los datos recopilados dentro de estos 90 días antes de la reparación se etiquetan como pertenecientes a la clase defectuosa o positiva \(1\), mientras que los registros de vehículos que operaron de forma totalmente saludable sin reportar visitas al taller por esta causa se etiquetan como pertenecientes a la clase no defectuosa o negativa \(0\)1719\.

__C\. Implementación y Selección de Modelos de Aprendizaje Profundo Secuencial__

El autor justifica rigurosamente el uso de redes neuronales recurrentes avanzadas de tipo __Long Short\-Term Memory \(LSTM\)__ y __Bidirectional LSTM \(BiLSTM\)__ frente a otras arquitecturas populares de IA2021:

- *Crítica y descarte de CNN:* Las Redes Neuronales Convolucionales \(CNN\) son eficientes extrayendo características temporales localizadas, pero presentan serias dificultades para modelar dependencias a largo plazo a menos que se agreguen capas complejas que exigen una base de datos de entrenamiento sumamente masiva2022\.
- *Crítica y descarte de Transformers:* Los Transformers son potentes para modelar series de tiempo de alta dimensionalidad, pero demandan una potencia de cómputo extraordinariamente elevada y sufren un riesgo severo de sobreajuste \(*overfitting*\) cuando se entrenan con conjuntos de datos moderados o bajo coberturas parciales de sensores20more\_horiz\.
- *Justificación de LSTM/BiLSTM:* Las redes LSTM e BiLSTM ofrecen un balance técnico idóneo al capturar las complejas dependencias secuenciales intrínsecas de los patrones de desgaste mecánico gradual del turbocompresor, manteniendo una excelente estabilidad matemática y una alta robustez bajo volúmenes de datos moderados y sensores incompletos10more\_horiz\.
- La arquitectura final aportada consiste en un ensamble de capas apiladas \(*stacked*\): una primera capa LSTM con 128 unidades ocultas, una segunda capa LSTM con 64 unidades ocultas, seguidas por una capa de Bidirectional LSTM configurada con 32 unidades en dirección de avance y 32 en dirección de retroceso \(64 unidades totales\), e intercalando capas de descarte regularizado \(*dropout* de 0\.3\) para blindar el modelo contra el sobreajuste2425\.

__D\. Protocolo Robusto de Limpieza, Imputación y Balanceo de Datos__

Para garantizar la aplicabilidad real del modelo sobre flotas reales, la metodología del autor introduce fases críticas para solucionar problemas comunes en bitácoras de campo, los cuales suelen ser omitidos en los estudios de laboratorio2627:

1. __Imputación por Intervalos Operativos:__ Para uniformar los datos de telemetría que se reciben a intervalos irregulares de tiempo, los autores proponen agrupar los datos del vehículo en __bandas discretas de 5,000 kilómetros recorridos__28\. Cuando una banda carece de lecturas, se rellena secuencialmente con la lectura de la banda operativa inmediata anterior, generando una serie temporal homogénea apta para el deep learning28\.
2. __Filtrado de Ruido por Valores Nulos:__ Se eliminan de la base de datos aquellas variables con más del 65% de valores nulos al determinar que introducen un ruido innecesario a la red, y se emplea imputación por media \(MI\) para variables remanentes por debajo de ese umbral2930\.
3. __Tratamiento del Desbalance Extremo mediante SMOTE:__ En las flotas operativas reales, la clase positiva \(falla\) representa típicamente una proporción muy baja de los registros totales \(solo el 16% en la muestra cruda analizada\)31\. El autor implementa la técnica de sobremuestreo sintético SMOTE para interpolar datos de la clase minoritaria, balanceando la muestra de entrenamiento en una distribución equilibrada del 50/50, lo cual previene el sesgo del clasificador hacia la clase saludable mayoritaria27more\_horiz\.

__4\. Beneficios del Aporte para la Empresa y la Sociedad__

El aporte del autor proporciona herramientas y hallazgos con un impacto directo medible:

- __Minimización de las Fallas Omitidas \(Recall Sobresaliente\):__ En la validación experimental utilizando una base de datos real de 195 vehículos Euro V con 2\.3 millones de observaciones1834, el modelo __BiLSTM propuesto por el autor alcanzó un Recall del 98\.65%__, superando al modelo LSTM estándar \(97\.62%\)1035\. En el mantenimiento de flotas de transporte pesado, maximizar el Recall es de vital importancia, ya que asegura que casi la totalidad de las fallas mecánicas en desarrollo sean detectadas antes de que ocurra una detención imprevista en carretera36\.
- __Reducción del Costo de Operación y Mantenimiento \(Cost\-Score de 0\.01\):__ Para evaluar la utilidad práctica del algoritmo desde una perspectiva de negocio, el autor diseñó una métrica de __Cost\-Score__ de dominio específico que pondera los impactos financieros reales de las decisiones mecánicas \(comparando el costo de un reemplazo predictivo planificado frente al elevado costo de una reparación de emergencia por falla omitida o paradas innecesarias por falsos positivos\)3738\. Mientras que no realizar mantenimiento predictivo equivale a una pérdida económica de base, __la arquitectura BiLSTM optimizada por el autor logró un Cost\-Score de apenas 0\.01__, lo que demuestra empíricamente que la aplicación de este modelo reduce los costos financieros de mantenimiento a una fracción mínima del costo de operar de forma reactiva tradicional10more\_horiz\.
- __Seguridad Vial y Sostenibilidad Ambiental:__ Al alertar de forma proactiva sobre el desgaste del turbocompresor con 90 días de anticipación, la metodología del autor permite que el mantenimiento se programe de manera controlada durante las horas de inactividad planificada de la flota en los talleres de la empresa18\. Esto evita situaciones de riesgo de accidentes en autopistas causadas por pérdidas súbitas de potencia en camiones de carga pesada, al tiempo que garantiza que los motores operen continuamente bajo condiciones de sobrealimentación óptimas, reduciendo el consumo ineficiente de diésel y la emisión de toneladas de dióxido de carbono y material particulado a la atmósfera\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

Para consolidar su estrategia de mantenimiento predictivo, los autores diseñan un proceso de ingeniería de datos y modelado secuencial estructurado en cuatro etapas consecutivas, orientadas a predecir la degradación del turbocompresor sin requerir sensores físicos dedicados para dicho componente\.

__1\. Fusión de Información de Múltiples Fuentes__

La base del proceso consiste en unificar flujos de datos de distinta naturaleza dentro de un repositorio centralizado gestionado por almacenamiento masivo y herramientas de consulta rápida\. El aporte se construye integrando tres dominios de información:

- __Datos de especificaciones técnicas:__ Definen los rangos admisibles de diseño y operación vehicular que sirven como límites o umbrales de referencia para que el modelo evalúe si las lecturas dinámicas se encuentran dentro de los parámetros normales de ingeniería\.
- __Datos de mantenimiento del taller:__ Registros históricos detallados que documentan la fecha, el kilometraje y las intervenciones mecánicas específicas donde el turbocompresor fue reparado o reemplazado\. Esto permite etiquetar de forma retrospectiva el historial de los vehículos\.
- __Datos operativos de telemetría:__ Registros continuos de parámetros dinámicos del motor y sistemas de escape \(como temperaturas previas y posteriores a la sobrealimentación, presión, velocidad del motor, carga, consumo de combustible, entre otros\) transmitidos en tiempo real por el módulo de comunicación a bordo del camión a través de redes celulares\.

__2\. Preprocesamiento y Limpieza de Datos Operativos__

Los datos de telemetría en carretera se transmiten de forma irregular\. Para hacerlos viables para el entrenamiento de algoritmos secuenciales, los autores aplican el siguiente acondicionamiento:

- __Estandarización por recorrido operativo:__ Los registros se agrupan en intervalos continuos o bandas de operación de cinco mil kilómetros de distancia recorrida\. Cuando una banda operativa no presenta lecturas registradas, se realiza una imputación que copia los datos de la banda de operación inmediata anterior para mantener una secuencia continua y homogénea en el tiempo\.
- __Depuración de variables inconsistentes:__ Se excluyen de forma definitiva aquellas variables que presentan una proporción sumamente alta de valores nulos \(superior a un porcentaje de tolerancia establecido por los autores\), ya que aportan información marginal e introducen ruido\. Para el resto de las variables con datos faltantes menores, se realiza una imputación basada en promedios generales\.
- __Definición de ventanas temporales \(Sliding\-Box\):__ El diagnóstico se plantea como una clasificación de dos categorías \(saludable o con falla inminente\)\. Se define una ventana de tiempo equivalente a noventa días previos al reemplazo físico de la pieza en el taller\. Toda la telemetría recopilada en ese intervalo se etiqueta bajo la clase de falla inminente \(clase positiva\), mientras que los registros de vehículos que operaron de manera óptima y sin visitas al taller por esta causa se etiquetan como saludables \(clase negativa\)\.
- __Equilibrio de datos representativos:__ Debido a que los registros de camiones saludables superan ampliamente a los eventos de falla real en la operación cotidiana de las flotas, los autores aplican una técnica de sobremuestreo sintético\. Esta técnica genera ejemplos artificiales para la clase minoritaria \(fallas\) interpolando de forma lineal las características de registros de fallas reales similares, logrando una distribución de entrenamiento equilibrada y libre de sesgos\.
- __Escalado individual de variables:__ Para que las variables dinámicas de distinta naturaleza \(como temperatura y presión\) no dominen de forma desproporcionada sobre otras en la red neuronal, los autores ajustan de forma independiente cada característica a una escala estandarizada que va de cero a uno, preservando la distribución y la relación física original entre ellas\.

__3\. Modelado Predictivo con Arquitecturas Secuenciales de Aprendizaje Profundo__

Los autores implementan redes neuronales recurrentes de tipo __Long Short\-Term Memory \(LSTM\)__ y su variante bidireccional __\(BiLSTM\)__, las cuales superan las limitaciones de otros algoritmos al procesar flujos de telemetría irregular y capturar la inercia del desgaste mecánico progresivo:

- __Funcionamiento de la celda de memoria:__ Las redes LSTM operan mediante un flujo interno regulado por tres compuertas principales\. Una __compuerta de olvido__ evalúa el contexto y decide qué información del historial operativo anterior descartar o retener\. Una __compuerta de entrada__ determina qué nuevos parámetros dinámicos de los sensores del motor son relevantes para ser incorporados al estado interno de la memoria\. Finalmente, una __compuerta de salida__ filtra la información almacenada para generar la predicción temporal correspondiente\.
- __Procesamiento bidireccional \(BiLSTM\):__ A diferencia de la red convencional que solo analiza la secuencia cronológica en sentido de avance, la BiLSTM procesa la información de forma paralela en dos sentidos \(hacia adelante y hacia atrás en el tiempo\)\. Esto permite al modelo tener un contexto temporal doble y más profundo de las tendencias de degradación mecánica antes de emitir un diagnóstico\.
- __Estructura y regularización:__ La arquitectura se compone de capas secuenciales apiladas con un número decreciente de unidades ocultas, intercalando capas de descarte aleatorio de neuronas \(técnica de desregularización o *dropout*\) para blindar el modelo contra el sobreajuste y una capa de salida densa con función de activación sigmoide adecuada para entregar la probabilidad de falla inminente\.

__4\. Validación y Evaluación del Impacto de Negocio__

El entrenamiento se realiza dividiendo los datos de la flota en particiones representativas y aplicando un esquema de validación cruzada para certificar la generalización del modelo ante vehículos completamente nuevos\.

Finalmente, para medir la viabilidad operativa real, los autores evalúan el desempeño mediante una métrica de __puntuación de costo de dominio específico__\. Esta métrica normaliza financieramente el rendimiento asignando pesos económicos diferenciales a las clasificaciones correctas \(reparaciones preventivas programadas de bajo costo\) frente a las falsas alarmas y, en especial, a las fallas que no fueron identificadas a tiempo \(las cuales obligan a remolques de emergencia y paradas no planificadas de alto costo en carretera\)\. El objetivo metodológico es que el modelo reduzca esta puntuación financiera al valor más cercano a cero, validando así el retorno de inversión del mantenimiento predictivo\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

__1\. Configuración de los Datos y Entorno de Pruebas__

Para validar la efectividad de la metodología propuesta y resolver la falta de sensores físicos dedicados en el turbocompresor, los autores diseñaron un protocolo experimental basado en datos operativos de una flota real de camiones de carga pesada\. La población bajo estudio se restringió de forma homogénea a vehículos equipados con tecnologías de motorización recientes fabricados en años recientes y que operaran bajo condiciones climáticas comparables en Europa y Sudamérica\.

El corpus experimental estuvo conformado por registros de casi dos centenares de camiones comerciales —divididos de manera casi equitativa entre vehículos sanos y unidades que experimentaron fallas confirmadas en taller— que acumularon __millones de observaciones de telemetría y decenas de variables operativas__ extraídas del módulo de control del motor\. Estas señales abarcaron parámetros indirectos de desgaste como temperaturas de gases de escape, presión de sobrealimentación, carga, velocidad del motor y consumo de combustible\.

__2\. Protocolo de Validación y Optimización de los Modelos__

Los autores implementaron una estrategia rigurosa de partición e ingeniería de datos para entrenar y evaluar las arquitecturas de aprendizaje profundo:

- __División del conjunto de datos:__ Los registros de la flota se segmentaron de forma balanceada, destinando __una porción mayoritaria para la fase de entrenamiento y el porcentaje remanente para una prueba ciega__ de validación final\.
- __Esquema de Validación Cruzada:__ Se aplicó un esquema de __validación cruzada estratificada de múltiples pliegues__\. En cada iteración, los datos se dividieron de forma que se conservara estrictamente la misma proporción de camiones saludables y defectuosos en cada pliegue, garantizando estimaciones de rendimiento estables y representativas de la población real\.
- __Búsqueda en Cuadrícula \(*Grid Search*\):__ Para calibrar el diseño interno de las redes recurrentes, los autores ejecutaron un proceso automatizado de búsqueda en cuadrícula que evaluó sistemáticamente variadas configuraciones de hiperparámetros, incluyendo la cantidad de unidades ocultas en las capas secuenciales, el porcentaje de descarte aleatorio de neuronas para regularización, la tasa de aprendizaje y el tamaño de los lotes de datos\. Se seleccionaron aquellos parámetros que maximizaron la capacidad de discriminación del modelo\.

__3\. Métricas de Evaluación y Puntuación Financiera__

Para contrastar la efectividad del diagnóstico y cuantificar su viabilidad en la toma de decisiones, se empleó un abanico multidimensional de métricas de clasificación:

- __Métricas Estándar:__ Se midió la exactitud global, la precisión \(proporción de falsas alarmas\), la sensibilidad o recall \(vital para evitar omitir fallas inminentes antes del viaje\), y la puntuación F1 para evaluar el balance general de la clasificación\.
- __Poder de Discriminación:__ Se analizó el área bajo la curva de rendimiento operativo del receptor para verificar la capacidad del clasificador de distinguir entre camiones sanos y defectuosos a diferentes umbrales\.
- __Prueba Estadística de McNemar:__ Se utilizó este método para __comparar la consistencia de las predicciones__ de los modelos competidores y certificar si las diferencias observadas en sus misclasificaciones eran estadísticamente significativas o producto del azar\.
- __Puntuación de Costo de Dominio \(*Cost\-Score*\):__ Una contribución clave fue evaluar el modelo bajo criterios financieros reales, formulando un indicador normalizado que asigna pesos económicos diferentes a las decisiones de taller: reemplazos predictivos preventivos de bajo costo en comparación con los elevadísimos costos de remolques de emergencia, retrasos logísticos y reparaciones reactivas tras una avería catastrófica en carretera\.

__4\. Análisis Técnico de los Resultados__

Las curvas de aprendizaje e historial de pérdidas confirmaron que tanto la red neuronal recurrente tradicional \(__LSTM__\) como su variante bidireccional \(__BiLSTM__\) convergieron de manera uniforme y estable a lo largo de las épocas de entrenamiento\. Al evaluar el desempeño en el conjunto de prueba independiente, el análisis arrojó conclusiones críticas para el mantenimiento de flotas:

- __Superioridad de la Arquitectura Bidireccional:__ El modelo __BiLSTM demostró un rendimiento superior en la detección proactiva__, alcanzando una sensibilidad o recall extremadamente alta y disminuyendo drásticamente el número de fallas mecánicas omitidas en comparación con el modelo LSTM convencional\.
- __Validación de Viabilidad Económica:__ En el análisis del indicador financiero, el modelo BiLSTM obtuvo un __Cost\-Score sumamente cercano a cero__, demostrando empíricamente que su adopción reduce los costos totales de mantenimiento de la empresa a una pequeña fracción en comparación con operar bajo esquemas reactivos tradicionales\.
- __Significancia Estadística:__ Al aplicar la prueba de McNemar, el valor de probabilidad obtenido se ubicó muy por debajo del umbral estándar, lo que permitió rechazar científicamente la hipótesis de igualdad y confirmar que el procesamiento paralelo en dos sentidos temporales \(avance y retroceso cronológico\) de la BiLSTM optimiza de manera real la detección del desgaste\.
- __Descarte de Modelos Alternativos:__ En pruebas experimentales piloto, los modelos secuenciales simples y los basados en convoluciones espaciales \(__CNN__\) demostraron una menor estabilidad y un rendimiento de exactitud muy inferior bajo coberturas parciales de sensores\.
- __Criticidad del Balanceo con SMOTE:__ El análisis de sensibilidad evidenció que omitir el balanceo sintético de la clase de fallas minoritaria degradaba significativamente la sensibilidad de detección de ambos modelos recurrentes, consolidando a SMOTE como una etapa indispensable para la robustez del diagnóstico\.
- __Compromiso de Recursos de Cómputo:__ Finalmente, los autores advierten que la alta precisión predictiva de la BiLSTM conlleva un __mayor tiempo de procesamiento y carga computacional__ que la LSTM estándar, un factor tecnológico relevante que las empresas deben ponderar al integrar estas soluciones en sistemas de diagnóstico rápido en tiempo real\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

Para evaluar y comparar el desempeño de los modelos de aprendizaje profundo propuestos en el diagnóstico del turbocompresor, los autores implementaron un conjunto diversificado de métricas de clasificación y negocio1:

- __Métricas de Clasificación Estándar:__ __Exactitud__ \(*Accuracy*\), __Precisión__, __Sensibilidad__ \(*Recall*\) y __Puntuación F1__ \(*F1\-score*\)12\.
- __Capacidad de Discriminación:__ La curva __ROC__ y el Área Bajo la Curva \(__AUC__\)13\.
- __Validación Estadística:__ La __Prueba de McNemar__ para contrastar significativamente la tasa de error de los modelos14\.
- __Métrica de Negocio \(Cost\-score\):__ Una puntuación normalizada \($S\(C\)$\) basada en los costos reales de mantenimiento \($TP\_c$: Verdaderos Positivos, $FP\_c$: Falsos Positivos, $FN\_c$: Falsos Negativos\), donde un valor cercano a 0 representa una gestión óptima y valores superiores a 1 indican inviabilidad financiera en comparación con no hacer mantenimiento predictivo5\.
- __Tiempos de Procesamiento:__ Tiempo de entrenamiento, tiempo de predicción por muestra y tiempo total16\.

__Resultados Comparativos Obtenidos__

De acuerdo con los experimentos realizados sobre los datos de la flota real, se obtuvieron los siguientes resultados cuantitativos7:

__Métrica__

__Modelo LSTM__

__Modelo BiLSTM \(Propuesto\)__

__Exactitud__ \(*Accuracy*\)

96\.63%

__96\.87%__

__Precisión__

__95\.72%__

95\.25%

__Sensibilidad__ \(*Recall*\)

97\.62%

__98\.65%__

__F1\-score__

96\.66%

__96\.92%__

__Cost\-Score__ \($S\(C\)$\)

0\.02

__0\.01__

__Área Bajo la Curva \(AUC\)__

≈ 0\.993

≈ 0\.993

__Falsos Negativos \(Fallos Omitidos\)__

30

__17__

__Falsos Positivos \(Falsas Alarmas\)__

__55__

62

__Tiempo de Entrenamiento \(s\)__

__451\.47__

550\.93

__Tiempo de Predicción \(s\)__

__0\.55__

0\.59

__Tiempo Total \(s\)__

__452\.02__

551\.52

__Comentarios sobre la Comparación de Resultados__

1. __Superioridad del BiLSTM en la Reducción de Fallas Omitidas:__ El modelo __BiLSTM obtuvo mejores resultados generales__, destacando especialmente en la métrica de __Sensibilidad \(Recall\) con un 98\.65%__ en comparación con el 97\.62% del LSTM estándar78\. En el mantenimiento de flotas, un fallo omitido \(falso negativo\) es crítico y costoso; el BiLSTM logró reducir a casi la mitad las fallas no detectadas \(__17 frente a 30__ del LSTM\)79\.
2. __Viabilidad Financiera Sobresaliente:__ El indicador de costo financiero \(__Cost\-score__\) demuestra un beneficio económico contundente para el modelo __BiLSTM, logrando una puntuación de 0\.01__ frente al 0\.02 del LSTM estándar7\. Ambos valores están sumamente cerca de cero, demostrando que ambos modelos previenen casi en su totalidad los altos costos de inactividad de las unidades y las reparaciones correctivas severas en carretera10\.
3. __Validación Estadística Rigurosa:__ Al aplicar la __Prueba de McNemar__, el valor de probabilidad obtenido fue menor a 0\.05 \($p < 0\.05$\)911\. Esto rechaza la hipótesis nula y demuestra científicamente que la superioridad del modelo BiLSTM no es casual, sino que su capacidad de procesar las señales en ambas direcciones temporales genera una diferencia significativa en la reducción de errores de diagnóstico4more\_horiz\.
4. __Superación de Modelos de Referencia \(Baselines\):__ El modelo propuesto superó significativamente a otras arquitecturas probadas en la literatura\. Un modelo de Red Neuronal Recuente \(__RNN__\) simple logró únicamente un __88% de exactitud__7\. Asimismo, los modelos basados en redes convolucionales \(__CNN__\) demostraron una menor estabilidad y rendimiento bajo condiciones de escasez y cobertura parcial de sensores1415\.
5. __Compromiso de Recursos Computacionales:__ El mejor rendimiento del BiLSTM viene acompañado de un __costo computacional superior__, requiriendo un tiempo de entrenamiento de __550\.93 segundos frente a los 451\.47 segundos__ del LSTM tradicional716\.

__Análisis Crítico sobre la Metodología y Métricas__

__Aspectos Correctos e Innovadores__

- __Inclusión del "Cost\-Score":__ La implementación de una función de costo de mantenimiento normalizada \($S\(C\)$\) es el __mayor acierto metodológico del artículo__517\. La mayoría de las publicaciones científicas evalúan modelos predictivos usando únicamente métricas matemáticas abstractas \(como exactitud o F1\)\. Traducir el rendimiento del clasificador a un impacto financiero real permite que la investigación tenga una aplicabilidad industrial inmediata y comprensible para los tomadores de decisiones de la flota5\.
- __El Enfoque en el Recall y F1\-score:__ En conjuntos de datos de telemetría real donde los eventos de falla representan solo el 16% de la muestra \(desbalance de clases\), la *exactitud* suele ser una métrica engañosa1718\. Centrar la optimización y la selección del modelo en maximizar el __Recall__ y equilibrar el __F1\-score__ demuestra un riguroso entendimiento físico del problema de negocio \(donde las consecuencias de omitir una falla superan por mucho el costo de una inspección preventiva preventiva por una falsa alarma\)217\.

__¿Qué más se pudo hacer? \(Propuestas de Mejora\)__

- __Detallar y Variar los Pesos Financieros del Cost\-Score:__ Aunque la fórmula del *Cost\-score* es teóricamente robusta, los autores no detallan de forma explícita qué valores o proporciones de costo relativo asignaron a las constantes de penalización \($TP\_c, FP\_c, FN\_c$\) en sus experimentos reales5\. Hubiera sido valioso incluir un __análisis de sensibilidad de costos__, evaluando cómo varía la puntuación del modelo si los costos de remolque o la penalización logística por retraso aumentan de manera drástica \(por ejemplo, en rutas transcontinentales frente a rutas de distribución urbana local\)\.
- __Explorar Métodos de Imputación más Complejos:__ Para resolver los valores faltantes intermitentes, los autores emplean __Imputación por Media \(MI\)__ para las variables con menos del 65% de nulos1920\. Dado que las variables dinámicas del motor de un camión \(como presión de sobrealimentación y revoluciones\) cambian juntas de manera no lineal en el tiempo, usar un promedio plano puede distorsionar las distribuciones operativas reales2122\. Hubiera sido metodológicamente más robusto evaluar y comparar técnicas de imputación múltiple avanzadas \(como *KNN Imputer* o *MICE*\), evaluando si esto reducía aún más la tasa de falsos positivos\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

A partir del análisis detallado de la metodología propuesta por Romulo Gonçalves Lins et al\. \(2025\), se identifican las siguientes limitaciones técnicas y áreas críticas susceptibles de mejora:

- __Pérdida de resolución temporal por agrupamiento discreto:__ Para solucionar la irregularidad en la transmisión de datos, los autores agrupan los registros operativos en __bandas rígidas de 5,000 kilómetros__ y aplican un relleno hacia adelante \(*forward fill*\) cuando faltan lecturas\. Esta simplificación temporal puede __amortiguar o eliminar por completo anomalías de alta frecuencia o eventos transitorios críticos__ \(como picos repentinos de presión, restricciones de aire o picos de temperatura de los gases de escape\) que ocurren en periodos cortos y que constituyen precursores directos de fallas mecánicas en el turbocompresor\.
- __Inconsistencia física en los datos sintéticos por uso de SMOTE:__ La técnica __SMOTE__ está diseñada para interpolar linealmente variables independientes en datos tabulares estáticos\. Aplicar SMOTE directamente sobre series de tiempo multivariadas de sensores del motor corre el riesgo de __generar muestras sintéticas físicamente incoherentes__ que violen los principios termodinámicos reales del motor \(por ejemplo, combinaciones imposibles entre la presión de sobrealimentación, las revoluciones del motor y el consumo de combustible\)\.
- __Destrucción de la correlación inter\-variable mediante imputación por media:__ Para las variables con menos del 65% de valores nulos, los autores aplican __Imputación por Media \(MI\)__ de manera uniforme\. Este enfoque asume que los sensores operan de forma independiente, __ignorando la correlación física y temporal__ que existe de manera natural en un motor en marcha \(donde la temperatura del aceite está intrínsecamente ligada a la velocidad y carga del motor\)\.
- __Descarte masivo de alertas tempranas discretas \(DTC\):__ Con el propósito de anonimizar la base de datos de la empresa proveedora, los autores __omitieron por completo los Códigos de Diagnóstico de Fallas \(DTC\)__\. Si bien se justifica comercialmente, priva al modelo de indicadores discretos tempranos \(como alertas de rendimiento fuera de límite o códigos de advertencia de la válvula de alivio\) que, al acoplarse híbridadamente con la telemetría analógica, podrían elevar la precisión y acelerar la detección\.
- __Complejidad y viabilidad física de despliegue a bordo \(Edge AI\):__ La red __BiLSTM__ propuesta requiere procesar las secuencias de datos en __sentido directo e inverso__ de manera simultánea para capturar el contexto futuro, lo que incrementa notablemente la carga computacional y el tiempo de procesamiento\. Esto introduce una __barrera física severa si se pretende desplegar el modelo en tiempo real a bordo de una ECU convencional__, las cuales poseen estrictas limitaciones de memoria y ancho de banda\.

__Aportes y Propuestas de Mejora al Artículo__

Con el fin de mitigar los vacíos identificados en la investigación de los autores, aportamos las siguientes propuestas de innovación metodológica:

- __Generación de datos sintéticos mediante TimeGAN:__ En lugar de SMOTE tradicional, proponemos utilizar Redes Generativas Adversarias de Series de Tiempo \(__TimeGAN__\)\. Esto permitiría simular secuencias sintéticas completas de fallas del turbocompresor que no solo balanceen las clases, sino que __preserven estrictamente la coherencia temporal y las correlaciones físicas de los sensores del motor__ según las leyes de la termodinámica\.
- __Mecanismo de Atención para Diagnóstico e Interpretación del Taller:__ Sugerimos integrar una __capa de atención \(Attention Mechanism\)__ acoplada a las capas de la red neuronal\. De este modo, además de obtener un excelente porcentaje de sensibilidad \(*Recall*\), el sistema proporcionaría __explicabilidad local__ indicando visualmente al mecánico del taller qué sensor específico \(ej\. temperatura de escape o presión de sobrealimentación\) y en qué momento exacto de la ruta se gatilló la degradación del turbocompresor\.
- __Compresión de Modelos para Edge AI mediante Cuantificación y Destilación:__ Para superar la barrera del alto costo computacional del BiLSTM y posibilitar la inferencia en tiempo real a bordo del camión, aportamos una arquitectura de __destilación de conocimiento \(*Knowledge Distillation*\)__\. En este esquema, el modelo BiLSTM apilado actúa como un "modelo maestro" que entrena a una red neuronal convolucional \(CNN\) ligera o a una LSTM cuantificada a precisión de 8 bits \(INT8\), permitiendo su ejecución nativa y de bajo consumo directamente en la ECU del vehículo sin degradar la precisión predictiva\.
- __Validación Cruzada basada en Grupos por ID de Vehículo \(GroupKFold\):__ Para blindar el entrenamiento contra la fuga de datos \(*data leakage*\) debido a la naturaleza longitudinal de los registros, sugerimos cambiar el esquema tradicional de validación cruzada por uno de __GroupKFold__, agrupando estrictamente por identificador del camión\. Esto garantiza que el modelo sea evaluado siempre en unidades totalmente independientes y nunca vistas durante la fase de entrenamiento, reflejando el rendimiento real ante flotas nuevas de la empresa\.

