### RN-KPI-001: Tiempo de Inactividad No Planificado (Downtime %)
- **Categoría:** Cálculo Matemático / KPI Oficial de Tesis
- **Descripción:** El indicador de tiempo de inactividad no planificado expresa el porcentaje de tiempo que la flota permaneció inmovilizada a causa de fallas mecánicas imprevistas respecto al total de horas comerciales programadas en el periodo evaluado.
- **Sustento en Tesis:** Tabla 11 (Indicadores clave de desempeño de la gestión de flotas) y Tabla 19.
- **Fórmula Matemática Oficial:**
  $$\text{Downtime } (\%) = \left( \frac{\sum_{i=1}^{n} \text{Horas fuera de servicio por falla imprevista}_i}{\sum_{j=1}^{m} \text{Horas comerciales programadas de flota}_j} \right) \times 100$$
- **Regla de Cómputo:** Excluye mantenimientos preventivos rígidos calendarizados en terminal base; computa exclusivamente horas transcurridas en órdenes predictivas de auxilio y correctivos imprevistos.

### RN-KPI-002: Tiempo Medio Entre Fallas (MTBF)
- **Categoría:** Cálculo Matemático / KPI de Confiabilidad
- **Descripción:** Mide la confiabilidad técnica de los activos de transporte, cuantificando el promedio de horas de funcionamiento continuo de motor transcurridas entre eventos sucesivos de falla mecánica confirmada.
- **Sustento en Tesis:** Tabla 11 y Definiciones Conceptuales (Tabla 12, concepto MTBF).
- **Fórmula Matemática Oficial:**
  $$\text{MTBF (horas)} = \frac{\sum \text{Horas efectivas de marcha acumuladas con } \text{RPM} > 500}{\text{Número total de fallas mecánicas registradas en el periodo}}$$
- **Regla de Cómputo:** Si el número total de fallas es igual a cero ($N = 0$), el MTBF se asigna formalmente como igual al total de horas de marcha del periodo con la etiqueta de "Cero fallas registradas".

### RN-KPI-003: Tiempo Medio de Reparación (MTTR)
- **Categoría:** Cálculo Matemático / KPI de Mantenibilidad
- **Descripción:** Mide la eficiencia y rapidez del personal técnico de taller para restituir la unidad vehicular a su condición plenamente operativa tras el arribo a la bahía de mantenimiento.
- **Sustento en Tesis:** Tabla 11 y Definiciones Conceptuales (Tabla 12, concepto MTTR).
- **Fórmula Matemática Oficial:**
  $$\text{MTTR (horas)} = \frac{\sum_{i=1}^{k} (\text{Fecha/Hora Liberación}_i - \text{Fecha/Hora Ingreso Físico}_i) \text{ en horas}}{\text{Total de Órdenes de Trabajo cerradas en el periodo } (k)}$$

### RN-KPI-004: Costo de Mantenimiento por Kilómetro Recorrido
- **Categoría:** Cálculo Matemático / KPI Económico
- **Descripción:** Cuantifica el costo financiero directo unitario demandado para sostener la operatividad de la flota por cada kilómetro de carretera transitado en servicio interprovincial.
- **Sustento en Tesis:** Tabla 11 y Dimensión Y2 (Tabla 4).
- **Fórmula Matemática Oficial:**
  $$\text{Costo por km (S/./km)} = \frac{\sum \text{Costos directos totales de mantenimiento liquidados (S/.)}}{\sum \text{Kilómetros recorridos acumulados por odómetro en el periodo}}$$

### RN-KPI-005: Cuantificación de Emisiones Evitadas de Dióxido de Carbono ($CO_2e$)
- **Categoría:** Cálculo Matemático / KPI de Sostenibilidad Ambiental
- **Descripción:** Estima la reducción del impacto ambiental de la operación vehicular lograda mediante la optimización de inyección y eliminación de paradas forzosas con motor en ralentí, contrastando el consumo frente a la línea base O1.
- **Sustento en Tesis:** Dimensión Y3 (Tabla 4), Bases Teóricas sobre sostenibilidad y Tabla 19.
- **Fórmula Matemática Oficial:**
  $$\text{Emisiones Evitadas } (\text{kg } CO_2e) = \left( \text{Consumo Base } O_1 \text{ (Gal)} - \text{Consumo Experimental } O_2 \text{ (Gal)} \right) \times 10.21\text{ kg } CO_2/\text{Galón}$$