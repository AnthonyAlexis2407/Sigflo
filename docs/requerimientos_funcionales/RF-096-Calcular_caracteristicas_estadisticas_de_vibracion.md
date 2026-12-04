### RF096: Calcular características estadísticas de vibración

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M09 — Analítica Predictiva y Machine Learning
- **Actor Principal:** Pipeline de Ingeniería de Características (Backend)[cite: 1, 3]
- **Actores Secundarios:** Motor Matemático (NumPy / SciPy)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Sobre cada ventana móvil deslizante de telemetría de 60 segundos generada en RF095, el sistema deberá procesar las señales de aceleración y vibración triaxial en los ejes X, Y, Z, computando en el dominio del tiempo y la frecuencia sus características matemáticas de ingeniería mecánica: Valor Eficaz o Cuadrático Medio (RMS), Curtosis (*Kurtosis*), Factor Cresta (*Crest Factor*), Desviación Estándar y la primera derivada temporal de temperatura ($dT/dt$), conformando el vector de variables derivadas que alimentará al algoritmo clasificador[cite: 1, 3].
- **Precondiciones:**
  1. Se ha construido y validado una ventana temporal continua de 60 muestras (RF095)[cite: 1, 3].
- **Datos de Entrada:**
  - Matriz de ventana temporal $W \in \mathbb{R}^{60 \times 7}$ conteniendo las series de $x(t)$, $y(t)$, $z(t)$, $rpm(t)$, $temp(t)$, $oil(t)$[cite: 1, 3].
- **Datos de Salida:**
  - Vector de características estadísticas $F \in \mathbb{R}^{K}$ (donde $K$ es la dimensión del vector de atributos, típicamente entre 15 y 25 características escalares estructuradas)[cite: 1, 3].
- **Flujo Principal:**
  1. El servicio toma los vectores de aceleración de 60 puntos para cada uno de los tres ejes: $x = [x_1, \dots, x_{60}]$, $y = [y_1, \dots, y_{60}]$, $z = [z_1, \dots, z_{60}]$[cite: 1, 3].
  2. Ejecuta el cálculo del Valor Cuadrático Medio (RMS) para cada eje:
     $\text{RMS} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} x_i^2}$[cite: 1, 3].
  3. Ejecuta el cálculo de la Curtosis (cuarto momento estadístico normalizado que mide la presencia de picos impulsivos por impactos en rodamientos):
     $\text{Curtosis} = \frac{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^4}{\left(\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2\right)^2}$[cite: 1, 3].
  4. Computa el Factor Cresta (razón entre el pico máximo absoluto y el valor eficaz, sensible a roturas incipientes de pistas de rodadura):
     $CF = \frac{\max(\vert{}x_i\vert{})}{\text{RMS}}$[cite: 1, 3].
  5. Computa la media y desviación estándar de las RPM y de la presión de aceite sobre el bloque de 60 segundos[cite: 1, 3].
  6. Computa la pendiente de variación térmica de refrigerante mediante regresión lineal sobre los 60 puntos ($dT/dt$ expresada en °C/minuto)[cite: 1, 3].
  7. Concatena todos los escalares en un vector unidimensional estructurado de características de ingeniería:
     $F = [\text{RMS}_x, \text{RMS}_y, \text{RMS}_z, \text{Kurt}_x, \text{Kurt}_y, \text{Kurt}_z, CF_x, CF_y, CF_z, \overline{rpm}, \sigma_{rpm}, \overline{temp}, \frac{dT}{dt}, \overline{oil}, \dots]$[cite: 1, 3].
  8. Entrega el vector numérico al módulo de normalización de características (RF097)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Procesamiento en el dominio de la frecuencia (FFT):* Si el hardware en borde muestreó ráfagas de aceleración de alta frecuencia (ej. 1 kHz), el pipeline calcula la Transformada Rápida de Fourier (FFT) y extrae la potencia espectral en bandas seleccionadas (energía en bandas 1X, 2X y armónicos de engranaje).
- **Excepciones:**
  - *2b. División entre cero en Factor Cresta:* Si el valor RMS es exactamente cero (sensor inerte o sin energía), el sistema asigna $CF = 0.0$ para prevenir excepciones aritméticas de desbordamiento de coma flotante (*NaN*).
- **Postcondiciones:**
  - Reducción dimensional de 420 valores crudos dispersos a un vector denso de atributos físicos de alta interpretabilidad para modelos de Machine Learning[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ML-02: Las rutinas matemáticas de cálculo de RMS, Curtosis y Factor Cresta deben implementarse mediante código vectorial compilado en C/C++ o bibliotecas aceleradas (NumPy/BLAS) para asegurar tiempos de cómputo inferiores a 10 milisegundos por ventana.