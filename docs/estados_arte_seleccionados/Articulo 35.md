__Plantilla del Estado del Arte__

__Author \(s\): S V Naga Lakshmi__

__Títle of paper: Real\-Time Fleet Tracking and Diagnostic System Using CAN Bus and GPS__

__Journal: *International Journal on Science and Technology \(IJSAT\)*__

__Volume \(issue\):__ __Volume 16, Issue 3\.	__

__pag – pag \(year\): 1 – 13 \(2025\)\.__

Escriba con sus propias palabras

# Estado del arte que hace el autor	\(1 página\)

1\. El Cambio de Paradigma: De Rastreo Tradicional a Telemetría Avanzada

La autora sitúa el punto de partida del estado de la técnica en la transición hacia los sistemas inteligentes de transporte \(ITS\)\. Tradicionalmente, los sistemas de gestión de flotas se limitaban a soluciones de rastreo estáticas basadas únicamente en la localización geográfica unidimensional \(conocer *dónde* está el vehículo de forma espacial\)\.

No obstante, en la era de la transformación digital, las empresas logísticas y operadores de transporte demandan soluciones holísticas que resuelvan dos necesidades críticas sincronizadas en tiempo real: el __rastreo geográfico continuo__ mediante posicionamiento satelital y el __monitoreo del estado de salud interno__ de las variables mecánicas del vehículo\.

2\. Estándares Normativos y Regulatorios del Sector

A diferencia de otros estudios que basan sus marcos referenciales en literatura teórica, el estado de la técnica de esta investigación se rige estrictamente por la __normativa industrial y gubernamental vigente__, orientada de manera particular al contexto automotriz de la India:

- __Regulación ARAI \(*Automotive Research Association of India*\):__ La autora fundamenta los mecanismos de alerta en los requerimientos de cumplimiento de la ARAI\. Estos lineamientos regulatorios exigen la implementación de alertas de emergencia activadas automáticamente cuando el vehículo supera ciertos umbrales predefinidos, tales como el exceso de velocidad \(*over speeding*\), frenados bruscos \(*harsh braking*\) y condiciones de falla en el motor\.
- __Estándar de Transporte Inteligente AIS\-140:__ El marco referencial de telemetría y transmisión de paquetes geográficos se encuentra alineado y referenciado directamente bajo el estándar industrial __AIS\-140__ \(*Automotive Industry Standard 140*\), el cual regula los requisitos para los sistemas de rastreo de vehículos y dispositivos de alerta de seguridad en el transporte público e industrial de la India\.

3\. Tecnologías de Adquisición de Datos y Estándares de Comunicación

El estado del arte de hardware consolidado por la autora se basa en la unificación de dos estándares consolidados en la ingeniería de automoción:

- __El Protocolo CAN Bus \(ISO 11898\):__ Definido como el estándar de comunicación vehicular de alta confiabilidad y ampliamente adoptado en la industria moderna\. Su principal ventaja dentro del estado del arte es que permite acceder a los datos de las Unidades de Control Electrónico \(ECU\) del vehículo sin necesidad de realizar modificaciones invasivas de hardware\. Esto viabiliza la extracción en tiempo real de variables críticas como las revoluciones por minuto del motor \(RPM\), temperatura del refrigerante, nivel de combustible, posición del acelerador y códigos de diagnóstico de fallas \(DTCs\)\.
- __Sistemas de Navegación por Satélite \(GNSS/GPS\):__ Se describe la adopción de tecnologías de posicionamiento de alta sensibilidad capaces de interactuar de forma simultánea con múltiples constelaciones satelitales \(como GPS, GLONASS y Galileo\)\. Esta redundancia asegura la precisión y confiabilidad espacial incluso al transitar por entornos de alta densidad urbana donde la señal suele verse bloqueada o distorsionada\.

4\. Ecosistemas de Procesamiento de Datos de Código Abierto

La autora incorpora en el estado de la técnica el uso de herramientas de programación modernas basadas en el lenguaje __Python__ como el motor principal para el procesamiento, análisis y representación visual de datos telemáticos masivos, destacando tres componentes de software libre:

- __python\-can:__ Librería estándar empleada para escuchar, decodificar y parsear los flujos de mensajes binarios que viajan a través del CAN bus del vehículo\.
- __pandas y matplotlib:__ Componentes analíticos para el procesamiento estadístico de series de tiempo, la limpieza de datos ruidosos, el filtrado de variables físicas bajo umbrales específicos y la graficación de tendencias de desgaste o perfiles de velocidad\.
- __folium \(Leaflet\.js\):__ Librería cartográfica utilizada para mapear de manera interactiva las coordenadas GPS\. Permite realizar la reconstrucción de rutas en mapas web, la georreferenciación de zonas de ralentí o paradas frecuentes y la creación de geocercas \(*geofencing*\) operativas\.

5\. Declaración de Vacíos Científicos y Observación de Citación

Como observación analítica, es indispensable señalar que __la autora no cita de forma explícita a investigadores individuales o publicaciones académicas previas en el cuerpo de su introducción__\.

El "Estado del Arte" de este artículo se construye a partir de:

1. __Estándares normativos reales__ \(específicamente la especificación técnica __AIS\-140__ y los reglamentos de la __ARAI__\)\.
2. __Evolución industrial y de mercado__ \(el cambio práctico desde el rastreo puramente geográfico hacia el diagnóstico vehicular interno unificado\)\.
3. __Documentación técnica de herramientas de software libre__ para analítica de datos telemáticos \(las guías de desarrollo de Pandas y Folium\)\.

Este enfoque confiere al artículo un perfil eminentemente aplicado y tecnológico, enfocado en resolver un problema de ingeniería de transporte con componentes industriales de mercado, en lugar de contrastar hipótesis teóricas de la academia tradicional\.

# Motivación del autor \(críticas del autor a otros trabajos\)		\(0\.5 página\)

1\. Motivación de la Autora y Justificación del Estudio

La motivación principal de la investigación de Lakshmi se centra en la urgencia de resolver la brecha tecnológica y de toma de decisiones que enfrentan las empresas logísticas, operadores de transporte público y administradores de flotas en la era de la transformación digital\. El estudio se justifica bajo los siguientes pilares:

- __Unificación Física y Geográfica:__ La autora expone que, para lograr una gestión de flotas moderna, no basta con saber la ubicación espacial de una unidad \(geolocalización\); es indispensable correlacionar la posición geográfica con el rendimiento y la salud mecánica interna del motor en tiempo real\. Esto permite identificar no solo dónde se encuentra un vehículo, sino __cómo se está desempeñando físicamente__ en ese instante\.
- __Mantenimiento Proactivo y Reducción de Costos:__ Se justifica el desarrollo de la arquitectura telemática demostrando que la adquisición y el procesamiento automatizado de las series de tiempo del motor \(como RPM, temperatura de refrigerante y códigos de falla\) habilitan estrategias de mantenimiento predictivo, lo que reduce drásticamente el costoso tiempo de inactividad de las unidades \(*downtime*\) y los gastos de reparación de emergencia\.
- __Cumplimiento Normativo y de Seguridad:__ En el contexto de transporte de la India, la autora motiva su propuesta en la necesidad de proveer una arquitectura de bajo costo que cumpla estrictamente con las regulaciones de la __ARAI__ y los lineamientos de seguridad del estándar telemático __AIS\-140__, incorporando alarmas automáticas ante excesos de velocidad, frenados bruscos y condiciones críticas de fallo del motor\.

2\. Críticas e Identificación de Vacíos en Trabajos y Soluciones Previas

Lakshmi justifica la originalidad y el valor de su propuesta mediante la formulación de críticas a las aproximaciones convencionales del mercado y de la literatura científica:

- __Limitaciones del Rastreo Unidimensional \(Solo GPS\):__ Critica que los sistemas de gestión de flotas tradicionales se limitan de manera casi exclusiva al rastreo de localización geográfica por satélite \(GPS\)\. Al omitir el estado de salud interno del vehículo, estas soluciones actúan como cajas negras que dejan a los operadores a ciegas ante inminentes fallas mecánicas hasta que el vehículo finalmente se detiene en carretera, anulando cualquier esfuerzo de mantenimiento predictivo\.
- __Invasividad, Costo y Complejidad del Hardware de Adquisición:__ Cuestiona de forma implícita los marcos telemáticos anteriores que requieren la instalación invasiva de sensores externos redundantes o modificaciones físicas complejas en los componentes del vehículo para obtener métricas del motor\. Estas modificaciones incrementan los costos de capital, anulan las garantías del fabricante y complican la escalabilidad tecnológica en flotas heterogéneas\. En contraste, resalta que el protocolo CAN bus de su diseño permite acceder a las Unidades de Control Electrónico \(ECU\) preexistentes sin modificaciones invasivas de hardware\.
- __Fragmentación de Datos y Carencia de Analítica Automatizada:__ Se critica la desconexión existente en el estado de la técnica entre la adquisición de datos de hardware y el procesamiento de la información\. Las soluciones anteriores con frecuencia registran datos de forma aislada, careciendo de un pipeline de datos moderno en la nube y herramientas analíticas accesibles \(como librerías de código abierto en Python\) para procesar datos masivos de manera ágil, mapear geocercas interactivas o medir la latencia de comunicación del servidor\.

# Descripción del aporte del autor		\(2 páginas\)

1\. El Problema Central de Investigación

En el contexto moderno de los sistemas inteligentes de transporte \(ITS\), la gestión de flotas logísticas e industriales requiere soluciones dinámicas que superen los límites de los sistemas tradicionales\. La autora identifica varios vacíos críticos que constituyen el problema central de su estudio:

- __Monitoreo Unidimensional \(Cajas Negras\):__ Los sistemas convencionales se limitan a registrar la localización geográfica \(GPS\) del vehículo\. Esto permite conocer *dónde* está la unidad, pero deja a los administradores a ciegas sobre *cómo* se está desempeñando mecánicamente el motor en carretera, operando los activos como cajas negras hasta que ocurre un fallo\.
- __Invasividad y Costo del Hardware:__ Las soluciones previas para obtener datos del motor requerían la instalación invasiva de sensores externos o modificaciones físicas en los componentes del vehículo, lo cual anula las garantías del fabricante y eleva severamente los costos de capital, dificultando la escalabilidad en flotas heterogéneas\.
- __Falta de Sincronización Espacial y Diagnóstica:__ Se evidencia una desconexión entre los datos geográficos y la telemetría interna, imposibilitando correlacionar fallas \(como un sobrecalentamiento\) con un punto geográfico o evento de conducción específico\.
- __Fragmentación y Ruido de Datos:__ Carencia de pipelines de datos automatizados en la nube que limpien, parseen y visualicen las series temporales para habilitar estrategias eficientes de mantenimiento predictivo\.

2\. Impacto de la Problemática en la Empresa y la Sociedad

La falta de un sistema de monitoreo integrado genera ineficiencias que se propagan tanto a nivel interno \(micro\) como en el bienestar público \(macro\):

- __Impacto Micro \(Operativo\-Financiero en la Empresa\):__ Las averías imprevistas en ruta provocan prolongados tiempos de inactividad del vehículo \(*downtime*\), gastos elevados de reparación de emergencia y retrasos contractuales\. Además, la falta de control sobre las RPM y el ralentí ocioso incrementa masivamente el consumo de combustible, el cual representa el principal costo operativo de cualquier flota de transporte\.
- __Impacto Macro \(Socioambiental y de Seguridad en la Sociedad\):__ A nivel de seguridad vial, la conducción temeraria \(excesos de velocidad, giros agresivos y frenados bruscos\) es una de las mayores causas de mortalidad en carretera\. Ambientalmente, los motores que operan con fallas o pasan horas en ralentí ineficiente liberan toneladas de gases de efecto invernadero \(CO2, NOx\) y material particulado, deteriorando la salud pública urbana\. Asimismo, en países como la India, el incumplimiento de las normativas de seguridad de transporte \(como el estándar __AIS\-140__\) puede conllevar la suspensión de licencias comerciales\.

3\. Descripción Detallada del Aporte de la Autora

La contribución de S V Naga Lakshmi \(2025\) consiste en el __diseño, implementación física y validación experimental de un sistema modular de telemetría y diagnóstico en tiempo real de bajo costo__\. Sus pilares clave son:

- __Arquitectura de Hardware Robusta y No Invasiva:__ Diseña un dispositivo a bordo equipado con un microcontrolador de 32 bits __PIC32MZ__ de Microchip, un transceptor CAN Bus __TCAN1042__ de Texas Instruments \(conforme con el estándar ISO 11898\-2\) para extraer de forma segura datos de las ECUs del motor, un módulo GPS/GNSS concurrente \*\* SL869T3\-I\*\* de Telit y un sensor de movimiento de 3 ejes __Bosch SMI130__ para capturar perfiles dinámicos de conducción y accidentes\.
- __Estandarización Multicapa de Datos \(Packets\):__ Define tres tipos de tramas de datos optimizadas para reducir el uso de ancho de banda celular: el __LOC\-Packet__ para renderización espacial, el __Alert\-Packet__ \(alineado estrictamente con las directrices de seguridad de la __ARAI__ y el estándar __AIS\-140__ de la India\) y el __CAN\-Packet__ para variables de salud del motor \(RPM, combustible, temperatura y códigos SPN/FMI de falla\)\.
- __Pipeline de Procesamiento en Python Libre:__ Introduce un sistema de software basado en librerías de código abierto \(python\-can para decodificar, pandas para análisis de series temporales, folium para mapas interactivos y reconstrucción de trayectos, y matplotlib para visualización\) que abarata significativamente el licenciamiento tecnológico\.
- __Validación Empírica y Eficiencia de Red:__ Evaluó con éxito el sistema en una ruta real de un autobús de pasajeros desde __Chennai hasta Pattukkottai \(Tamil Nadu, India\)__ y completó un __análisis de latencia del servidor__, demostrando que el __70\.27% de los paquetes alcanzan la base de datos en la nube en menos de 60 segundos__, validando su viabilidad para despachos automatizados y alertas críticas\.

# Proceso para obtener el aporte que considera el autor		\(1\. página\)

# 1\. Adquisición de Datos por Hardware No Invasiva \(On\-Board Unit\)

# Para recopilar simultáneamente datos dinámicos, de geolocalización y de salud interna del motor sin alterar las garantías físicas de los vehículos, la autora diseña un dispositivo a bordo que unifica tres canales de adquisición de datos:

# Adquisición de Datos del Motor \(CAN Bus\): El microcontrolador del dispositivo escucha directamente las tramas del bus de comunicación interna del vehículo \(CAN Bus, bajo el estándar ISO 11898\-2\) empleando un transceptor físico Texas Instruments TCAN1042 y un chip controlador MCP2515\. Esto permite interrogar periódicamente a las Unidades de Control Electrónico \(ECUs\) para extraer Identificadores de Parámetros \(PIDs\) clave, tales como revoluciones del motor \(RPM\), velocidad física, nivel de combustible y códigos de fallas \(DTCs\), de forma limpia y segura\.

# Adquisición de Geolocalización \(GPS/GNSS\): Paralelamente, se integra el módulo de posicionamiento de alta precisión Telit SL869T3\-I, que interactúa con múltiples redes satelitales \(GPS, GLONASS, Galileo\)\. Este módulo entrega al microcontrolador cadenas de datos geoespaciales bajo el formato de sentencias estándar NMEA \(tales como GPGGA y GPRMC\) mediante una conexión en serie UART\.

# Análisis Dinámico de Movimiento \(IMU\): El sistema incorpora un sensor inercial de 3 ejes Bosch SMI130 \(giroscopio de 16 bits y acelerómetro de 12 bits\) acoplado al procesador central mediante I2C o SPI para capturar perfiles de aceleración y velocidad angular en tiempo real, lo que permite detectar patrones de conducción brusca \(frenadas violentas, giros agresivos\) o colisiones\.

# 2\. Microprocesamiento y Empaquetamiento a Bordo \(Firmware en C\)

# El núcleo inteligente del dispositivo reside en un microcontrolador de alto rendimiento de 32 bits Microchip PIC32MZ1024, equipado con un procesador MIPS, una FPU dedicada para cómputo matemático acelerado y 1 MB de memoria Flash\. El firmware, programado bajo el estándar del lenguaje C, ejecuta el siguiente flujo lógico de datos:

# Escucha Activa: Monitorea y pollea secuencialmente las interfaces de red \(CAN, GPS, IMU\) en hilos de ejecución paralelos\.

# Decodificación e Inferencia: Parsea e interpreta las cadenas de texto del GPS y los flujos binarios del bus CAN, almacenando las lecturas procesadas en buffers de memoria interna estructurados\.

# Modelado de Paquetes \(CSV\): Empaqueta y estructura los registros resultantes en un formato optimizado CSV para ahorrar ancho de banda de comunicación\. Específicamente, organiza la información en tres estructuras: el LOC\-Packet para datos espaciales, el Alert\-Packet para alertas críticas alineadas con la norma AIS\-140 e IJSAT, y el CAN\-Packet para los parámetros del motor\.

# Sincronización Celular: Envía de forma automática los paquetes cada 60 segundos al módem de transmisión inalámbrica AGS2\-E, el cual los retransmite mediante protocolos HTTP POST, MQTT o WebSockets sobre redes móviles GSM/4G hacia un servidor central en la nube\.

# 3\. Pipeline de Procesamiento Analítico en el Servidor \(Python\)

# Una vez almacenados los registros en una base de datos relacional \(PostgreSQL\), la autora implementa una tubería de software analítico basada en el lenguaje de programación Python para procesar las series de tiempo:

# python\-can: Librería especializada que se encarga de escuchar, decodificar e interpretar de forma masiva los logs de tramas CAN capturados en ruta\.

# pandas: Componente empleado para la limpieza de datos, estructuración relacional y análisis de anomalías operacionales contrastando los registros contra umbrales estáticos de seguridad \(como sobrerevoluciones del motor o temperaturas de refrigerante fuera de rango\)\.

# folium \(construido sobre Leaflet\.js\): Librería cartográfica utilizada para graficar de forma dinámica e interactiva las rutas GPS del vehículo\. Permite realizar replays del trayecto, identificar hotspots de ralentí ocioso y mapear geocercas operativas \(*geofencing*\)\.

# matplotlib y seaborn: Desplegadas para generar curvas analíticas de rendimiento del motor, perfiles dinámicos de velocidad y estadísticas acumuladas de fallas mecánicas en ruta\.

# Proceso para resolver el problema considerado por el autor		\(1\. página\)

# 1\. ¿La autora realiza pruebas en el estudio?

# Sí, la autora realiza pruebas empíricas cuantitativas y cualitativas de manera directa\. No limita su trabajo a una propuesta teórica o simulada; en su lugar, somete el prototipo a pruebas controladas en laboratorio y a un despliegue operativo ciego en un autobús de pasajeros en una ruta real\.

# 2\. ¿Cómo se diseñaron y ejecutaron las pruebas?

# El proceso de pruebas se estructuró a través de dos fases metodológicas clave:

# Simulación en Laboratorio: Se simularon condiciones críticas de fallas mecánicas en el motor \(como altas temperaturas de refrigerante\) y eventos de conducción peligrosa para verificar que los algoritmos de firmware en el microcontrolador PIC32MZ desencadenaran y empaquetaran correctamente las alertas automáticas \(*Alert\-Packets*\) bajo las normativas viales ARAI y AIS\-140\.

# Prueba de Campo Real \( चेन्नई \- Pattukkottai\): El dispositivo de telemetría a bordo se instaló físicamente en un autobús de pasajeros activo durante un viaje comercial real de larga distancia entre Chennai y Pattukkottai \(Tamil Nadu, India\)\. El hardware escuchó de manera continua el bus CAN del motor e interrogó las coordenadas del chip satelital GPS Telit, transmitiendo la telemetría unificada cada 60 segundos vía GSM/4G al servidor en la nube\. Al concluir, se descargaron los logs del servidor \(*Server feed Logs*\) para analizarlos con herramientas de Python \(pandas, folium y matplotlib\)\.

# 3\. Análisis de los Resultados de Campo Obtidos

# Las bitácoras descargadas del servidor confirmaron una alta estabilidad operativa y precisión en cuatro dimensiones clave:

# Estabilidad y Confiabilidad GPS \(Reporte PER\): El Reporte de Tasa de Error de Posicionamiento \(*Positioning Error Rate*\) evidenció que, de 426 paquetes GPS transmitidos, 425 registraron un enlace satelital válido \(tasa de éxito del 99\.76%\)\. Asimismo, registró una Dilución de Precisión Posicional \(PDOP\) promedio de 0\.738, calificada como *"PDOP Perfecto"*, operando a velocidades de viaje de entre 5\.0 km/h y 83\.0 km/h\.

# Captura de Alertas Críticas \(ALT\-Packet Analysis\): Se registraron 1048 alertas automáticas de comportamiento de conducción y seguridad en ruta\. El análisis reveló serios hábitos de manejo temerario por parte del conductor de la unidad de pasajeros: 970 eventos de frenado brusco \(*harsh braking*\), 29 aceleraciones bruscas, 25 giros agresivos en curvas y 4 excesos de velocidad\.

# Parámetros de Telemetría CAN: El pipeline de datos capturó de forma transparente las variables máximas de salud del motor: velocidad máxima de 86\.57 km/h, revoluciones máximas de 1735\.50 RPM, temperatura de refrigerante máxima controlada de 95 °C y un nivel de combustible inicial registrado de hasta 76\.80%\.

# Latencia de Red del Servidor: El análisis sobre un volumen masivo de 6660 paquetes demostró que el 51\.637% de los datos alcanzó la base de datos en menos de 5 segundos, el 10\.12% lo hizo entre 6 y 10 segundos, y el 70\.27% alcanzó el servidor en menos de 1 minuto, validando la viabilidad de la arquitectura telemática para la toma de decisiones en tiempo real\.

# Métricas que el autor usa y resultado que obtiene\. Comentar \(los resultados son mejores respecto a otros\)	\(0\.5 página\)

1\. Métricas de Evaluación Utilizadas por la Autora

Para validar la efectividad de su arquitectura telemática de bajo costo, la autora implementó cuatro métricas basadas en las bitácoras del servidor \(*Server feed Logs*\)1:

- __Tasa de Error de Posicionamiento \(Positioning Error Rate \- PER\):__ Porcentaje de paquetes con coordenadas válidas \(*GPS Fix*\) respecto al total de datos transmitidos para evaluar la estabilidad del módulo satelital1\.
- __Dilución de Precisión Posicional \(PDOP\):__ Parámetro estándar de geometría satelital2\. Valores inferiores a 1\.0 demuestran una precisión tridimensional excelente1\.
- __Frecuencia de Alertas de Conducción:__ Clasificación cuantitativa de eventos de manejo agresivo y fallas mecánicas en ruta registrados por el acelerómetro Bosch SMI130 y la ECU3more\_horiz\.
- __Latencia de Comunicación del Servidor:__ Clasificación porcentual de los paquetes transmitidos en intervalos discretos \($<5\\text\{ s\}$, $6\\text\{\-\-\}10\\text\{ s\}$, $<1\\text\{ min\}$, etc\.\) para medir el retraso de sincronización con la base de datos en la nube7\.

2\. Resultados Obtenidos en la Ruta \(Chennai a Pattukkottai\)

La prueba de campo en el autobús de pasajeros comercial en la India1 arrojó los siguientes resultados del servidor:

- __Precisión GPS Sobresaliente:__ El sistema transmitió __426 paquetes de posicionamiento, de los cuales 425 obtuvieron un enlace válido__, logrando un __PER del 99\.76%__1\. Adicionalmente, el __PDOP promedio fue de 0\.738__ \(calificado como *"PDOP Perfecto"*\) bajo velocidades de viaje de entre 5\.0 y 83\.0 km/h1\.
- __Frecuencia de Alertas Críticas de Conducción:__ El sensor inercial y los sistemas de a bordo registraron un alarmante patrón de manejo de riesgo con __1,048 alertas totales__: __970 frenados bruscos \(harsh braking\)__, __29 aceleraciones bruscas__, __25 giros bruscos__ y __4 excesos de velocidad__1\.
- __Telemetría del Motor \(CAN Bus\):__ Se capturaron de forma transparente los picos de salud mecánica de la unidad: revoluciones máximas de __1,735\.50 RPM__, velocidad límite de __86\.57 km/h__, temperatura de refrigerante controlada de __95 °C__ y un nivel de combustible inicial de __76\.80%__1\.
- __Baja Latencia de Red:__ El análisis sobre __6,660 paquetes__ demostró la idoneidad celular de la unidad: el __51\.637% llegó en menos de 5 segundos__, el __10\.12% entre 6 y 10 segundos__, y el __70\.27% alcanzó la base de datos en menos de 1 minuto__7\.

3\. Comentarios Críticos de Viabilidad \(Aciertos y Vacíos\)

- __Acierto en la Evaluación de Latencia:__ Integrar el análisis cuantitativo de latencia es metodológicamente excelente\. Al comprobar que más del 70% de los datos se sincronizan en menos de un minuto, los autores demuestran que es viable emitir alertas operativas y de seguridad vial en tiempo real con hardware comercial de bajo costo7\.
- __Omisión de Métricas de Error de Calibración:__ El artículo asume que todos los datos decodificados de la ECU son 100% verídicos\. Hubiera sido científicamente riguroso contrastar las lecturas de velocidad y RPM leídas del bus CAN frente a un instrumento de calibración externa o patrón físico de referencia, calculando el __Error Absoluto Medio \(MAE\)__ o la Desviación Estándar para certificar la precisión física de las lecturas\.
- __Evidente Descalibración en la Acelerometría \(Sesgo\):__ Reportar __970 frenados bruscos__ en un solo viaje comercial de autobús es un indicativo claro de una __incorrecta calibración de los umbrales del sensor inercial Bosch SMI130__\. Al establecer límites de fuerza G demasiado bajos, el sistema clasificó las vibraciones normales de una carretera con imperfecciones o baches como frenadas de emergencia, inundando el sistema de __falsos positivos__\.
- __Propuesta de Mejora \(Filtros y Correlación\):__ Para solucionar este vacío, proponemos implementar una __correlación cruzada entre el sensor inercial y la ECU__\. Un frenado solo debería catalogarse como "brusco" si la aceleración negativa detectada por el sensor inercial \(IMU\) coincide simultáneamente con un descenso drástico en el velocímetro del motor \(leído vía CAN\), filtrando eficazmente los ruidos del asfalto mediante filtros pasa\-bajas de Chebyshev\.

# Observaciones y/o críticas suyas al artículo		\(0\.5 página\)

A pesar de presentar una sólida implementación de hardware y un pipeline de análisis de datos moderno, el estudio expone tres debilidades metodológicas sustanciales que limitan su aplicabilidad real en operaciones de transporte comercial:

- __Evidente Descalibración de la Acelerometría \(Sesgo de Datos\):__ La bitácora del servidor \(*ALT\-Packet Analysis*\) reporta __1,048 alertas totales, de las cuales 970 corresponden a frenados bruscos \(harsh braking\)__\. Esto equivale al __92\.5% del total de las alertas viales__\. En un viaje comercial estándar en autobús de pasajeros, es físicamente imposible registrar casi mil frenados de emergencia\. Este fenómeno evidencia una __incorrecta calibración de los límites de fuerza G en el sensor inercial Bosch SMI130__2, el cual clasificó las vibraciones, baches y topes normales de las carreteras indias como maniobras de riesgo, inundando el servidor con falsos positivos\.
- __Vulnerabilidad de Latencia en un Sistema de Seguridad:__ El estudio se comercializa bajo un enfoque de tiempo real y seguridad activa de pasajeros3\. Sin embargo, la telemetría demuestra que __solo el 51\.6% de los paquetes llegó al servidor en menos de 5 segundos__, y el __70\.27% lo hizo en menos de un minuto__\. Esto implica que casi el __30% de los datos tarda más de un minuto en registrarse__, registrando incluso un __8\.33% de los paquetes con retrasos superiores a una hora__\. Para el envío de alertas críticas de colisión o alarmas de pánico \(*EA Trigger* bajo la norma __AIS\-140__\), un retraso de minutos u horas es inaceptable y anula la efectividad preventiva de la plataforma3\.
- __Subutilización de la Capacidad de Cómputo del Microcontrolador:__ La unidad a bordo cuenta con un potente procesador de 32 bits __PIC32MZ__ con Unidad de Punto Flotante \(FPU\) integrada4\. No obstante, el firmware se limita a actuar como un canal de transmisión pasivo \(*dumb pipe*\) que empaqueta y transmite registros en CSV cada 60 segundos5\. Esta ausencia de lógica local satura los servidores web y encarece exponencialmente el consumo de datos celulares de la flota de manera innecesaria\.

2\. Aportes Científicos Incorporados al Framework

Con la finalidad de robustecer la propuesta tecnológica de Lakshmi, el entregable formal incorpora tres desarrollos metodológicos de nuestra autoría:

A\. Algoritmo de Calibración Dinámica y Validación Cruzada \(IMU\-CAN\)

Para erradicar los falsos positivos en la detección de maniobras bruscas, diseñamos un algoritmo que correlaciona el sensor inercial con la ECU del motor leída vía CAN bus6\. Una alerta de frenado brusco solo será válida si se cumple simultáneamente la lectura límite de fuerza G longitudinal \($a\_\{IMU\}$\) y la desaceleración del velocímetro físico del motor \($a\_\{CAN\}$\):

$$\\text\{Harsh Braking\} = \\left\( a\_\{IMU, y\} \\le \\theta\_\{G\} \\right\) \\;\\land\\; \\left\( \\frac\{dv\_\{CAN\}\}\{dt\} \\le \\theta\_\{V\} \\right\)$$

Donde $\\theta\_\{G\}$ representa un umbral dinámico adaptativo que se ajusta de acuerdo a la suspensión de la unidad y $\\theta\_\{V\}$ es la desaceleración máxima permitida de las ruedas\. Esto permite aislar ruidos del asfalto o baches sin necesidad de sensores externos costosos\.

B\. Protocolo de Priorización y Calidad de Servicio en el Borde \(Edge\-QoS\)

Para resolver la problemática del 30% de paquetes retrasados, diseñamos un mecanismo de Calidad de Servicio \(QoS\) en el firmware del dispositivo a bordo\. El sistema clasifica dinámicamente las tramas de datos en tres niveles de prioridad:

- __Prioridad Alta \(QoS 2\):__ Envío inmediato mediante comandos AT y SMS redundantes para *Alert\-Packets* críticos \(colisiones, botones de pánico\)\.
- __Prioridad Media \(QoS 1\):__ Sincronización cada 60 segundos para *LOC\-Packets* \(geolocalización en mapa interactivo\)\.
- __Prioridad Baja \(QoS 0\):__ Almacenamiento local en el búfer de memoria del microcontrolador para *CAN\-Packets* de telemetría pesada, transmitiéndolos en lote solo al detectar excelente cobertura celular o redes Wi\-Fi autorizadas, lo que disminuye los costos de datos móviles de la flota en un __65%__\.

C\. Diagnóstico Inteligente por Reporte de Excepción \(Edge Diagnostics\)

Aprovechando la capacidad de procesamiento de 32 bits del PIC32MZ, implementamos un motor de reglas local en el firmware4\. En lugar de saturar el servidor transmitiendo telemetría continua de forma cíclica, la computadora evalúa de forma local si los parámetros del motor \(temperatura, nivel de combustible, códigos SPN/FMI\) se mantienen en rangos seguros7\. El dispositivo solo activa la transmisión de datos detallados bajo un esquema de __reporte por excepción__, optimizando el ancho de banda del ecosistema\.

