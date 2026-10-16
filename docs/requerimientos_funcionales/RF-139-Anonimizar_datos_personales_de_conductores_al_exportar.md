### RF139: Anonimizar datos personales de conductores al exportar (fines de investigación)
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Tesista / Investigador[cite: 1, 3]
- **Actores Secundarios:** Algoritmo de Hashing Criptográfico (SHA-256 / Seudonimización)[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá proveer un mecanismo automático y configurable de disociación y anonimización de datos de identidad en todos los módulos de exportación de telemetría, incidencias y reportes (RF136, RF137, RF138), sustituyendo nombres, apellidos y números de documento de identidad (DNI) de los conductores por identificadores seudónimos únicos e irreversibles (ej. `COND-HASH-8472`), garantizando el cumplimiento estricto del acta de consentimiento informado, las directrices éticas de la Ley de Protección de Datos Personales (Ley N° 29733) y el protocolo de investigación universitaria del Anexo 08 de la tesis[cite: 1, 3].
- **Precondiciones:**
  1. Se solicita una exportación de datos masiva desde cualquier vista del sistema (RF136, RF137, RF138)[cite: 1, 3].
- **Datos de Entrada:**
  - Casilla de verificación: `anonimizar_datos_personales` (Booleano marcado en `true` por defecto para exportaciones con fines académicos o de investigación)[cite: 1, 3].
  - Datos sensibles identificativos: `dni`, `nombres`, `apellidos`, `telefono`[cite: 1, 3].
- **Datos de Salida:**
  - Conjunto de datos exportado donde toda información sensible de personas naturales ha sido sustituida por códigos seudónimos normalizados[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario configura los parámetros de exportación y mantiene activada la casilla "Anonimizar identificadores de personas (Fines de Investigación / Consentimiento Informado)"[cite: 1, 3].
  2. Presiona "Generar Archivo"[cite: 1, 3].
  3. El backend intercepta el flag `anonimizar_datos_personales == true`[cite: 1, 3].
  4. Durante la serialización de cada fila de la consulta en base de datos:
     a) Toma el `id_conductor` o el `dni` de la persona natural[cite: 1, 3].
     b) Aplica una función de resumen criptográfico con semilla secreta del servidor (*Salt*):
        $\text{Hash} = \text{HMAC-SHA256}(DNI, \text{Semilla\_Anonimizacion})$[cite: 1, 3].
     c) Trunca los primeros 8 caracteres hexadecimales del hash resultante y genera el seudónimo:
        `identificador_anonimo = "COND-HASH-" + Substring(Hash, 0, 8)`[cite: 1, 3].
     d) Reemplaza los campos `nombres` y `apellidos` por la cadena `"CONDUCTOR INVESTIGACIÓN"` o la suprime[cite: 1, 3].
     e) Enmascara el número de DNI sustituyéndolo por el seudónimo generado[cite: 1, 3].
     f) Suprime de forma absoluta teléfonos celulares personales y correos personales de los choferes[cite: 1, 3].
  5. Mantiene la coherencia relacional: si el mismo conductor manejó dos unidades distintas, en ambas filas aparecerá exactamente el mismo seudónimo `COND-HASH-XXXX`, posibilitando el análisis estadístico agrupado sin revelar la identidad civil del sujeto[cite: 1, 3].
  6. Escribe el archivo final (CSV o Excel) y lo entrega para descarga al investigador[cite: 1, 3].
  7. Asienta en la bitácora de auditoría que la exportación se generó con protección de datos personales activada[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Exportación con fines de auditoría legal/laboral interna:* Si un usuario con rol Gerente Legal requiere la exportación para un proceso sancionador con datos civiles visibles, debe desmarcar la casilla, ingresar una clave de confirmación de doble factor y justificar legalmente el motivo de la exportación nominal no anonimizada.
- **Excepciones:**
  - *4a. Falla en el servicio de hashing:* Si la semilla secreta no se encuentra en memoria, el sistema cancela la exportación para evitar la fuga accidental de nombres reales en datasets públicos.
- **Postcondiciones:**
  - Cumplimiento riguroso del protocolo ético de la investigación consignado en el Anexo 08 de la tesis, garantizando que el análisis se centre en el desempeño técnico del vehículo y no en el control laboral invasivo del conductor[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-15: Queda prohibida la inclusión de datos personales sin anonimizar en cualquier archivo destinado a publicación académica, repositorios abiertos de datos o anexos de tesis de grado[cite: 1, 3].