### RF071: Contabilizar tiempo de detención acumulado de la unidad vehicular
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Motor de Reglas Espaciales (Backend)
- **Actores Secundarios:** Servidor de Caché (Redis)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Mientras una unidad vehicular en ruta mantenga su velocidad por debajo del umbral de detención (< 2.0 km/h), el sistema deberá calcular a cada segundo el tiempo transcurrido continuo en segundos desde el inicio de la detención, evaluando de forma acumulativa si se alcanzan los umbrales críticos temporales para la fiscalización espacial[cite: 1, 3].
- **Precondiciones:**
  1. La unidad se encuentra con el flag de detención potencial activo en Redis (RF070)[cite: 1, 3].
- **Datos de Entrada:**
  - `hora_inicio`: Timestamp UNIX de inicio de detención almacenado en `detencion:{id_unidad}`[cite: 1, 3].
  - `ts_actual`: Timestamp de la última trama recibida (UTC)[cite: 1, 3].
- **Datos de Salida:**
  - `segundos_detenido`: Entero resultante de $(\text{ts\_actual} - \text{hora\_inicio}) / 1000$[cite: 1, 3].
- **Flujo Principal:**
  1. Al llegar una nueva lectura con velocidad < 2.0 km/h, el motor recupera la marca temporal inicial `hora_inicio` de Redis[cite: 1, 3].
  2. Computa la diferencia en segundos: `segundos_detenido = (ts_actual - hora_inicio) / 1000`[cite: 1, 3].
  3. Actualiza el atributo `tiempo_acumulado_seg = segundos_detenido` en la estructura de memoria rápida de la unidad[cite: 1, 3].
  4. Evalúa las compuertas de decisión:
     - Si `segundos_detenido >= 180` (3 minutos) y el estado en memoria es 'DETENIDO_EVALUANDO':
       * Invoca inmediatamente al evaluador espacial de paradas autorizadas (RF072)[cite: 1, 3].
     - Si `segundos_detenido < 180`:
       * Continúa el monitoreo silencioso sin disparar alertas operativas para no saturar al Centro de Control con detenciones rutinarias de tráfico[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Reanudación de marcha:* Si la velocidad sube de 2.0 km/h, el flujo de RF070 interrumpe el acumulador y liquida el cálculo del tiempo total de inmovilidad[cite: 1, 3].
- **Excepciones:**
  - *1a. Pérdida de trama intermedia:* Si se pierde una trama por sombra celular momentánea pero el reloj de hardware demuestra que al reconectar el bus seguía detenido en la misma coordenada, el sistema computa el tiempo retrospectivamente a partir de los timestamps de las tramas sincronizadas sin perder la cuenta de los segundos inmovilizado[cite: 1, 3].
- **Postcondiciones:**
  - Cuantificación cronológica exacta de la detención que sirve de base para declarar la infracción de parada no planificada[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-02: El cronómetro de detención solo se reiniciará a cero si la unidad se desplaza a una velocidad superior a 10.0 km/h durante un tramo de al menos 50 metros, evitando que micro-movimientos en atascos reinicien artificialmente el contador.