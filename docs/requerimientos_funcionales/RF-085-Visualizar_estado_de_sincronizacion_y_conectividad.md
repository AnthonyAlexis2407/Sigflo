### RF085: Visualizar estado de sincronización y conectividad de red de la unidad
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Módem Celular del Bus / Módulo IoT[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** La aplicación móvil deberá indicar de manera clara y gráfica el estado de la conexión a Internet celular del vehículo, alertando al conductor si la unidad se encuentra transitando por una zona sin cobertura (modo offline de almacenamiento local) o si el hardware está en proceso de transmisión en ráfaga descargando los datos acumulados hacia la nube tras salir de un sector de sombra[cite: 1, 3].
- **Precondiciones:**
  1. Modo de conducción activo en la app móvil (RF083)[cite: 1, 3].
- **Datos de Entrada:**
  - Estado de conectividad de la trama telemétrica: `offline_sync` (booleano), `nivel_senal_csq` (0 a 31)[cite: 1, 3].
- **Datos de Salida:**
  - Widget gráfico de antena celular con barras de intensidad y etiqueta explicativa:
    - **"Red Móvil: En Línea (4G)"** con barras verdes[cite: 1, 3].
    - **"Modo Offline: Guardando en Memoria Local"** con icono de memoria MicroSD en color ámbar[cite: 1, 3].
    - **"Sincronizando Historial..."** con icono de flechas circulares en movimiento[cite: 1, 3].
- **Flujo Principal:**
  1. La aplicación móvil interpreta el estado de conectividad reportado por el bus[cite: 1, 3].
  2. Si la unidad tiene enlace 4G activo y transmite en tiempo real:
     - Dibuja el icono de antena celular con las barras correspondientes a la potencia de señal recibida.
  3. Si la unidad entra en un cañón montañoso y pierde la red celular (RF053):
     - El indicador conmuta a un icono de disco/memoria en color ámbar acompañado del texto "Modo Offline (Datos Protegidos en Memoria)"[cite: 1, 3].
     - Se informa al conductor que las funciones de alerta y registro continúan operando localmente sin riesgo de pérdida de información[cite: 1, 3].
  4. Al recuperar la señal y comenzar la transmisión masiva de tramas (RF055):
     - El indicador muestra una animación de sincronización de datos con barra de progreso porcentual hasta vaciar el buffer local[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Verificación del módem propio del smartphone:* Si la app móvil no cuenta con telemetría de red del bus, evalúa la conectividad de datos móviles de su propia tarjeta SIM y presenta el estado de su conexión HTTPS con el servidor central.
- **Excepciones:**
  - *2a. Sin señal por más de 3 horas:* Si el modo offline persiste por un lapso superior a 180 minutos en un tramo donde debía existir red, la app advierte al conductor para que verifique si la antena externa del techo del bus sufrió daños mecánicos por ramas o cables.
- **Postcondiciones:**
  - Tranquilidad operativa para el conductor al saber que el sistema no falla, sino que se encuentra resguardando la información en memoria interna de forma prevista por diseño[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-05: El paso a modo offline no debe emitir sonidos de alarma molestos para el conductor, restringiéndose exclusivamente a una transición visual en el icono de estado.