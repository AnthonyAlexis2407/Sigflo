### RF026: Registrar y validar unicidad de dirección MAC del hardware
- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Sistema (Backend / Frontend)
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá verificar que la dirección de control de acceso al medio (MAC Address) del dispositivo IoT cumpla con el formato estándar EUI-48 (seis pares de dígitos hexadecimales separados por dos puntos o guiones) y confirmar de manera estricta que no exista ningún otro hardware en la organización que comparta dicha dirección física.
- **Precondiciones:**
  1. Solicitud emitida durante el alta de un módulo IoT (RF025) o durante su edición.
- **Datos de Entrada:**
  - `mac_address`: Cadena de texto a auditar[cite: 1].
  - `id_dispositivo_excluir`: UUIDv4 opcional durante ediciones.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON: `{"mac_valida": true/false, "disponible": true/false, "mac_normalizada": "00:1B:44:11:3A:B7"}`.
- **Flujo Principal:**
  1. El técnico ingresa la MAC en el campo de texto.
  2. El frontend normaliza la cadena: remueve espacios, transforma a mayúsculas y homologa guiones a dos puntos (`mac.toUpperCase().replace(/-/g, ':')`).
  3. Se evalúa la expresión regular: `^([0-9A-F]{2}:){5}[0-9A-F]{2}$`.
  4. Si la cadena no encaja con la estructura hexadecimal, el cliente bloquea el formulario indicando: "Dirección MAC inválida. Formato requerido: XX:XX:XX:XX:XX:XX".
  5. Cumplido el patrón, se consulta al endpoint `/api/v1/iot/validar-mac?mac={mac}`.
  6. El backend ejecuta la verificación de formato y comprueba la tabla `DISPOSITIVO_IOT`:
     `SELECT COUNT(*) FROM DISPOSITIVO_IOT WHERE mac_address = :mac`[cite: 1].
  7. Si el resultado es cero, responde confirmando disponibilidad (`disponible: true`).
  8. Si es >= 1, notifica duplicidad (`disponible: false`).
- **Flujos Alternativos:**
  - *2a. Formato sin separadores:* Si el usuario ingresa 12 caracteres hexadecimales continuos (ej. "001B44113AB7"), el frontend formatea automáticamente la cadena insertando los dos puntos cada dos caracteres.
- **Excepciones:**
  - *3a. Caracteres no hexadecimales:* Si se ingresan letras posteriores a la 'F', la validación de expresión regular rechaza la entrada de inmediato.
- **Postcondiciones:**
  - Comprobación matemática y relacional de la identidad del módulo de red.
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-02: La columna `mac_address` de la tabla `DISPOSITIVO_IOT` debe contener una restricción única (`CONSTRAINT uq_dispositivo_mac UNIQUE (mac_address)`)[cite: 1].