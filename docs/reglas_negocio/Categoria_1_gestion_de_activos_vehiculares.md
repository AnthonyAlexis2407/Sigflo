### RN-ACT-001: Cardinalidad Estricta Vehículo-Dispositivo IoT
- **Categoría:** Restricción / Integridad Referencial
- **Descripción:** La relación operativa entre una unidad vehicular habilitada y un módulo físico telemétrico es estrictamente uno a uno (1:1). Ningún vehículo podrá tener más de un dispositivo IoT activo simultáneamente, y ningún dispositivo IoT podrá estar vinculado a más de una unidad vehicular al mismo tiempo.
- **Sustento en Tesis:** Modelo conceptual de datos (Figura 15) y delimitación vehicular (Tabla 2).
- **Implementación Técnica:**
  - Base de Datos: Índice único condicional `CREATE UNIQUE INDEX uq_unidad_dispositivo_activo ON DISPOSITIVO_IOT (id_unidad) WHERE estado = 'EMPAREJADO';`.
  - Backend: Validación en el servicio de vinculación (RF027). Si la unidad o el hardware ya presentan un vínculo activo, la transacción aborta con error HTTP 409 Conflict.

### RN-ACT-002: Prohibición Absoluta de Borrado Físico (Baja Lógica Obligatoria)
- **Categoría:** Integridad de Datos / Auditoría
- **Descripción:** Queda prohibida la eliminación física (`DELETE` en SQL) de registros de unidades vehiculares, dispositivos IoT o conductores que posean historial telemétrico, viajes u órdenes de trabajo asociadas. Cualquier retiro del inventario debe realizarse mediante conmutación de estado a 'INACTIVO' o 'DADO_DE_BAJA'.
- **Sustento en Tesis:** Trazabilidad metodológica longitudinal (Capítulo III, apartado 3.2.1) y registro documental histórico (Anexo 06).
- **Implementación Técnica:**
  - Base de Datos: Triggers `BEFORE DELETE` en tablas maestras que cancelan la operación levantando una excepción de integridad: `RAISE EXCEPTION 'Operación DELETE no permitida en entidades con series de tiempo asociadas';`.
  - Backend: Exponer únicamente endpoints de conmutación de estado lógico (`PATCH /api/v1/flota/unidades/{id}/inactivar`).

### RN-ACT-003: Monotonía No Decreciente del Odómetro Vehicular
- **Categoría:** Validación / Integridad de Datos
- **Descripción:** El odómetro acumulado de una unidad vehicular constituye una función monótona no decreciente a lo largo del tiempo ($Km_{t} \ge Km_{t-1}$). Ninguna actualización telemétrica o manual podrá asentar un kilometraje inferior al último valor histórico validado, salvo reemplazo físico comprobado de tablero en taller mediante Orden de Trabajo.
- **Sustento en Tesis:** Ficha de análisis documental de indicadores históricos (Tabla 30) y costo por kilómetro (Tabla 11).
- **Implementación Técnica:**
  - Base de Datos: `CHECK (kilometraje_acumulado >= kilometraje_anterior)`.
  - Backend: El servicio de actualización de odómetro (RF021) rechaza con HTTP 422 cualquier lectura donde el delta de distancia sea negativo sin una OT de sustitución de cuadro de instrumentos adjunta.

### RN-ACT-004: Inmutabilidad del Identificador de Chasis (VIN)
- **Categoría:** Restricción / Integridad Estructural
- **Descripción:** El Número de Identificación Vehicular (VIN) es inmutable una vez registrado el vehículo en el software. La plataforma debe impedir cualquier mutación del campo `vin` tras su creación inicial, permitiendo únicamente rectificaciones mediante procedimiento administrativo especial de doble factor con auditoría pericial.
- **Sustento en Tesis:** Modelo conceptual de datos (Figura 15).
- **Implementación Técnica:**
  - Base de Datos: Trigger `BEFORE UPDATE OF vin ON UNIDAD_VEHICULAR` que anula la actualización si el valor previo no era nulo.
  - Backend: El DTO de actualización técnica excluye la propiedad `vin` de su esquema de entrada.