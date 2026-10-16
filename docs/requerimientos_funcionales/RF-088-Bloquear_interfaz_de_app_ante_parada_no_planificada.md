### RF088: Bloquear interfaz de la app ante detección de parada no planificada
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Sistema Operativo Móvil
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al levantarse la alerta de Parada No Planificada, la aplicación móvil deberá desplegar una ventana modal de pantalla completa en primer plano que inhabilite el botón físico/virtual de retroceso del teléfono, bloquee el acceso al resto de módulos o menús de la app y no permita reanudar la vista del velocímetro hasta que el conductor seleccione un motivo y transmita o guarde la justificación formal de la detención[cite: 1, 3].
- **Precondiciones:**
  1. Se ha recibido o disparado localmente la alerta de parada no planificada (RF087)[cite: 1, 3].
- **Datos de Entrada:**
  - Interacción táctil del conductor en cabina.
- **Datos de Salida:**
  - Modal bloqueante a pantalla completa desplegando:
    - Encabezado de advertencia: "Parada No Planificada en Carretera"[cite: 1, 3].
    - Tiempo transcurrido detenido con cronómetro en vivo[cite: 1, 3].
    - Selector táctil de motivo obligatorio (RF089)[cite: 1, 3].
    - Campo de comentario explicativo (RF090)[cite: 1, 3].
    - Botón para adjuntar foto (RF091)[cite: 1, 3].
    - Botón de acción principal: "Enviar Justificación a Operaciones" (RF092)[cite: 1, 3].
- **Flujo Principal:**
  1. La aplicación móvil despliega la vista `ParadaModalActivity` en modo modal exclusivo (`setCancelable(false)`)[cite: 1, 3].
  2. Sobrescribe el evento del botón de retroceso (`onBackPressed`) anulando su función y mostrando un mensaje flotante: "Debe registrar la justificación de la detención antes de continuar"[cite: 1, 3].
  3. Oculta la barra de navegación del sistema mediante modo inmersivo para prevenir salidas accidentales de la pantalla.
  4. La pantalla muestra un cronómetro que avanza segundo a segundo informando al chofer el tiempo que lleva inmovilizado[cite: 1, 3].
  5. Mantiene deshabilitado el botón "Enviar Justificación" hasta que el usuario elija un motivo del catálogo y escriba el comentario mínimo requerido[cite: 1, 3].
  6. Tras completarse el envío exitoso de la justificación (RF092), la ventana modal se desbloquea suavemente y retorna al cuadro de instrumentos ordinario[cite: 1, 3].
- **Flujos Alternativos:**
  - *6a. Reanudación intempestiva de marcha sin enviar justificación:* Si el bus comienza a moverse a velocidad > 15 km/h antes de que el chofer llene el formulario, la app desbloquea transitoriamente el velocímetro por seguridad vial de conducción (no se debe obligar a digitar mientras se conduce), pero fija una alerta permanente en la barra superior obligando a completar el descargo en la siguiente detención legal.
- **Excepciones:**
  - *1a. Intento de cierre forzado de la aplicación:* Si el conductor cierra la app desde el administrador de tareas del teléfono, el servicio en segundo plano detecta la muerte del proceso y relanza inmediatamente la actividad modal bloqueante al reiniciar.
- **Postcondiciones:**
  - Se garantiza el cumplimiento administrativo obligatorio de registro de justificaciones en ruta interprovincial[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-08: La pantalla modal de parada no planificada no podrá cerrarse tocando fuera de sus bordes ni mediante gestos táctiles de deslizamiento lateral.