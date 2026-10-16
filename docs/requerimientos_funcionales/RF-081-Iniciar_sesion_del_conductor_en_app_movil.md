### RF081: Iniciar sesión del conductor en la aplicación móvil
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Servicio de Autenticación Backend, Base de Datos Local (SQLite / Encrypted Shared Preferences)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** La aplicación móvil instalada en el dispositivo de cabina deberá proveer una interfaz táctil simplificada y de alto contraste donde el conductor introduzca su documento de identidad (DNI) o correo institucional y su contraseña personal, validando la vigencia de su habilitación ante el backend mediante conexión HTTPS/TLS y almacenando localmente de forma segura las credenciales de sesión para permitir el acceso fuera de línea si el servicio inicia en un terminal con señal intermitente[cite: 1, 3].
- **Precondiciones:**
  1. El conductor se encuentra previamente registrado en el sistema con el rol `ROLE_CONDUCTOR` y estado `ACTIVO` (RF004)[cite: 1, 3].
  2. La app móvil se encuentra instalada en el dispositivo móvil o tablet vehicular.
- **Datos de Entrada:**
  - `identificador`: Cadena de texto (número de DNI de 8 dígitos o correo electrónico corporativo).
  - `password`: Cadena de texto con la contraseña del conductor.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `auth_response`: Objeto JSON con tokens JWT (`access_token`, `refresh_token`)[cite: 3], datos del conductor (`id_conductor`, `nombre_completo`, `categoria_licencia`, `vigencia_licencia`) y relación de servicios o unidades asignadas para el turno.
- **Flujo Principal:**
  1. El conductor abre la aplicación móvil en cabina y se presenta la pantalla de acceso con teclado numérico/alfanumérico accesible.
  2. Ingresa su DNI y contraseña, presionando el botón "Ingresar a Turno".
  3. La app valida localmente que los campos no estén vacíos y despacha una solicitud HTTP POST hacia `/api/v1/auth/login-conductor`.
  4. El backend verifica las credenciales y comprueba que el usuario posea el rol de Conductor.
  5. Verifica en el registro del MTC/empresa que la licencia de conducir no se encuentre caducada o suspendida.
  6. Si las credenciales y el estado son conformes, emite los tokens JWT correspondientes (RF002)[cite: 3].
  7. La app móvil recibe la respuesta, cifra el access token en el almacén seguro (Android Keystore / iOS Keychain) y guarda los datos de perfil en la base SQLite interna.
  8. La interfaz transiciona automáticamente a la pantalla de selección y confirmación de unidad vehicular (RF082)[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Autenticación biométrica local:* Si el dispositivo móvil cuenta con lector de huella digital y el conductor ya inició sesión previamente en ese terminal, la app ofrece autenticación biométrica rápida para evitar digitación en cabina.
  - *3b. Inicio de sesión en terminal sin red celular:* Si el dispositivo móvil no tiene enlace celular al momento de encender la app pero el conductor ya contaba con una sesión iniciada en los últimos 7 días con refresh token vigente en almacén cifrado, el sistema valida la firma del token en local y permite el ingreso en "Modo Conducción Offline".
- **Excepciones:**
  - *4a. Credenciales inválidas:* La app emite una vibración breve y muestra el mensaje: "DNI o contraseña incorrectos. Verifique sus datos".
  - *5a. Licencia de conducir vencida:* El sistema deniega el acceso con código HTTP 403 Forbidden y muestra en pantalla: "Acceso bloqueado: Su licencia de conducir se encuentra vencida. Acérquese a la oficina de Operaciones".
- **Postcondiciones:**
  - El conductor queda autenticado y habilitado para vincularse al vehículo que operará durante la ruta interprovincial[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-01: La sesión móvil del conductor mantendrá un periodo de validez prolongado mediante refresco automático silencioso de token mientras la unidad permanezca en ruta activa para evitar cierres de sesión intempestivos durante la marcha en carretera.