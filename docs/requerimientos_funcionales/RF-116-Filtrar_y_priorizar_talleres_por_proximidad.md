### RF116: Filtrar y priorizar talleres por proximidad y compatibilidad con la falla detectada
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Coordinador de Operaciones / Motor de Despacho Técnico[cite: 1, 3]
- **Actores Secundarios:** Motor Geoespacial[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá cruzar los talleres cercanos calculados en RF115 con el subsistema mecánico averiado identificado por la explicación de Machine Learning (RF100, RF102), filtrando y descartando aquellos centros que no cuenten con la especialidad técnica o capacidad de repuestos requerida para atender la falla específica (por ejemplo, omitir talleres que solo atienden frenos si la falla es de recalentamiento de motor diésel) y desplegando la lista ordenada de mayor a menor idoneidad operativa[cite: 1, 3].
- **Precondiciones:**
  1. Se ha calculado la lista de talleres próximos (RF115)[cite: 1, 3].
  2. La solicitud de auxilio contiene el subsistema mecánico afectado (`subsistema_afectado`) (RF110)[cite: 1, 3].
- **Datos de Entrada:**
  - Lista de talleres calculados en RF115[cite: 1, 3].
  - `subsistema_afectado`: String derivado de la inferencia ML ('MOTOR_DIESEL', 'SISTEMA_FRENOS', 'TRANSMISION', 'SISTEMA_ELECTRICO', 'SUSPENSION_RODAMIENTOS')[cite: 1, 3].
- **Datos de Salida:**
  - Lista depurada y priorizada de talleres compatibles presentada en el Dashboard del Coordinador de Operaciones con badges de especialidad[cite: 1, 3].
- **Flujo Principal:**
  1. El servicio de despacho recibe los talleres ordenados por distancia y el subsistema averiado[cite: 1, 3].
  2. Para cada taller candidato, evalúa su arreglo de especialidades (`especialidades`):
     - Si `taller.especialidades.contains(subsistema_afectado)`:
       * Marca el taller como 'COMPATIBLE_CERTIFICADO'[cite: 1, 3].
     - Si no contiene la especialidad exacta pero es un taller central de terminal:
       * Marca como 'COMPATIBILIDAD_GENERAL'[cite: 1, 3].
     - Si es un taller de convenio menor sin la capacidad técnica:
       * Marca como 'NO_COMPATIBLE' o lo oculta de la preselección[cite: 1, 3].
  3. Evalúa la disponibilidad de bahías: si el taller tiene bahías libres (`capacidad_bahias > 0`), incrementa su puntaje de prioridad[cite: 1, 3].
  4. Ordena la lista final presentando en primer lugar las opciones óptimas (menor distancia en carretera + compatibilidad técnica certificada)[cite: 1, 3].
  5. Despliega en la interfaz del Coordinador la tarjeta de recomendación automática:
     "Taller Recomendado por el Sistema: [Nombre Taller] (a 18 km en sentido de avance, Especialista en [Subsistema], 2 bahías disponibles)"[cite: 1, 3].
  6. El Coordinador puede aceptar la recomendación del sistema o seleccionar manualmente otra opción de la lista[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Ningún taller cercano con la especialidad requerida:* El sistema advierte al operador: "Ningún taller en 100 km cuenta con la especialidad certificada para [Subsistema]. Se muestran los centros de auxilio general más próximos para revisión de contingencia".
- **Excepciones:**
  - *1a. Subsistema no identificado por ambigüedad analítica:* Si el modelo predijo falla general sin asignar componente específico, el sistema muestra todos los talleres disponibles ordenados estrictamente por proximidad geográfica en carretera[cite: 1, 3].
- **Postcondiciones:**
  - Asignación inteligente del centro de rescate que previene traslados fallidos a talleres incapaces de reparar la avería en cuestión[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-06: El sistema debe advertir explícitamente en color rojo al operador si este intenta derivar una unidad a un taller marcado como no compatible con la especialidad de la falla reportada[cite: 1, 3].