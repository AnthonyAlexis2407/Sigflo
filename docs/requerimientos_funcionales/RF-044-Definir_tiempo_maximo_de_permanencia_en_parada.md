### RF044: Definir tiempo máximo de permanencia permitido en la parada
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir parametrizar el tiempo máximo admisible (en minutos) que una unidad vehicular puede permanecer inmovilizada dentro de la geocerca de una parada autorizada antes de que el sistema considere que existe un retraso operativo no planificado y emita una notificación preventiva de exceso de permanencia en escala al Centro de Control.
- **Precondiciones:**
  1. Configuración de parada autorizada abierta (RF041).
- **Datos de Entrada:**
  - `tiempo_maximo_minutos`: Entero positivo (entre 2 y 120 minutos, según el tipo de parada).
- **Datos de Salida:**
  - Parámetro persistido en la tabla `PARADA_RUTA`.
- **Flujo Principal:**
  1. El Administrador ingresa a la configuración de tiempos de la parada.
  2. Define el umbral temporal máximo según la naturaleza operativa:
     - Peajes técnicos: 5 a 10 minutos.
     - Escalas intermedias de ascenso/descenso de pasajeros: 15 a 30 minutos.
     - Terminales de origen (embarque): 45 a 60 minutos.
  3. Presiona "Guardar Parada".
  4. El backend valida que el valor sea un entero positivo coherente con el tipo de parada.
  5. Almacena el valor en la columna `tiempo_maximo_minutos`.
  6. El sistema confirma la persistencia del parámetro.
- **Flujos Alternativos:**
  - *2a. Paradas sin límite estricto:* Para el terminal de destino final del servicio, el campo se puede configurar en `null` (sin tiempo límite de permanencia post-viaje).
- **Excepciones:**
  - *4a. Tiempo incoherente:* Si se ingresa un valor de 0 minutos o superior a 240 minutos, el sistema emite HTTP 422 indicando: "El tiempo máximo de permanencia debe situarse entre 2 y 120 minutos".
- **Postcondiciones:**
  - El motor de fiscalización espacial utilizará este umbral para alertar retrasos de itinerario incluso si el bus se encuentra en un punto legal.
- **Reglas de Negocio y Validaciones:**
  - RN-RUT-09: Toda detención que supere el `tiempo_maximo_minutos` dentro de una parada legal no se catalogará como parada no autorizada, sino como evento de 'EXCESO_TIEMPO_EN_ESCALA', notificando al Coordinador sin bloquear la app del conductor.