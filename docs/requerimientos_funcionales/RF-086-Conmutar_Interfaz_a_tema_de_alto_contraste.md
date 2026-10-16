### RF086: Conmutar interfaz a tema de alto contraste nocturno
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular / Sensor de Luz Ambiental del Dispositivo
- **Actores Secundarios:** Sistema Operativo Móvil (Android / iOS)
- **Prioridad:** Baja (Could)
- **Descripción Detallada:** La aplicación móvil deberá incorporar un mecanismo de conmutación temática automática y manual que adapte los colores de la interfaz a un esquema de modo nocturno de ultra-bajo brillo (fondo negro puro `#000000` con tipografías y punteros en rojo opaco o ámbar suave) entre las 18:00 y las 06:00 horas o ante caídas de luz ambiental detectadas por el fotodiodo del terminal para impedir el deslumbramiento y la pérdida de adaptación visual nocturna del conductor en carretera oscura[cite: 1, 3].
- **Precondiciones:**
  1. Aplicación móvil en ejecución en primer plano.
- **Datos de Entrada:**
  - Hora local del reloj del sistema o lectura del sensor de luminosidad ambiental (`lux < 10`).
  - Interruptor manual de tema en pantalla ('AUTOMATICO', 'MODO_NOCHE_FORZADO', 'MODO_DIA_FORZADO').
- **Datos de Salida:**
  - Paleta de colores de la interfaz reconfigurada en tiempo de ejecución sin reinicio de la actividad o vistas.
- **Flujo Principal:**
  1. La aplicación móvil consulta la hora local o el sensor de luz del dispositivo durante la marcha.
  2. Si la hora se sitúa entre las 18:00 y las 06:00 horas (o el sensor detecta oscuridad en cabina):
     - Activa la paleta temática `Theme.CabinaNocturna`.
     - Todos los fondos blancos o grises se transforman en negro absoluto (aprovechando el ahorro de energía en pantallas OLED/AMOLED).
     - Los textos principales se presentan en color ámbar tenue (#FFA000) o rojo suave (#EF5350), longitudes de onda que no degradan la rodopsina ocular del conductor en la noche.
     - La intensidad del brillo de la pantalla se modula al 20 % del máximo.
  3. Al amanecer (06:01 horas) o al ingresar a zonas iluminadas:
     - La app restaura suavemente el tema diurno de alto contraste con fondo gris oscuro y tipografías blancas legibles bajo la luz solar directa.
- **Flujos Alternativos:**
  - *1a. Control manual por el conductor:* Con el bus detenido, el chofer puede presionar el botón de acceso rápido con icono de luna/sol en la cabecera para fijar de manera forzada el tema nocturno durante el cruce de túneles prolongados o neblina densa.
- **Excepciones:**
  - *2a. Dispositivo sin sensor de luminosidad:* Si el smartphone carece de sensor de luz, el sistema se rige estrictamente por la hora del reloj del sistema operativo.
- **Postcondiciones:**
  - Preservación de la seguridad visual y reducción de la fatiga ocular del conductor en viajes interprovinciales nocturnos de largo aliento.
- **Reglas de Negocio y Validaciones:**
  - RN-APP-06: El modo nocturno de cabina no podrá utilizar fondos blancos ni colores azules brillantes que provoquen reflejos parásitos en el parabrisas delantero del ómnibus.