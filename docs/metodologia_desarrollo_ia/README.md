# Metodología de desarrollo: ciclo de vida impulsado por IA (AI-DLC)

SIGFLO se desarrolló con el **ciclo de vida de desarrollo impulsado por inteligencia artificial (AI-DLC)**, que reemplaza la organización por sprints del desarrollo ágil convencional. La IA actúa como colaboradora central del proceso —propone planes, descompone los requerimientos y genera los artefactos— y el equipo humano valida, corrige y aprueba cada paso antes de que la IA continúe.

## Fases

| Fase | Semanas | Actividades | Aporte de la IA | Validación humana | Artefactos |
|---|---|---|---|---|---|
| **Concepción** (Inception) | 1 a 5 | Comprensión del negocio, modelado AS-IS/TO-BE, requerimientos, unidades de trabajo | Descompone la intención en épicas, historias y criterios de aceptación | Sesiones de elaboración colectiva (*Mob Elaboration*) con la empresa | BPMN, 140 RF, 60 RNF, criterios Dado–Cuando–Entonces, 8 unidades de trabajo |
| **Construcción** (Construction) | 5 a 26 | Diseño de dominio y lógico, código, pruebas, integración de fuentes, modelo predictivo | Genera modelo de dominio, esquema de datos, código y pruebas | Revisión de cada bolt: código, pruebas y criterios de aceptación | Unidades U1 a U8: API REST, tablero web, app móvil y modelo de riesgo |
| **Operación** (Operations) | 26 a 32 | Despliegue, operación piloto, observabilidad, medición y documentación | Propone scripts de despliegue, consultas de monitoreo y manuales | Verificación en pruebas antes de producción | Sistema en producción, 200 viajes registrados, manuales |

## Unidades de trabajo y bolts

| Unidad | Alcance | Iteración de este repositorio |
|---|---|---|
| U1 | Seguridad, control de acceso y gestión de flota | [IT-01](../iteraciones/IT-01-Fundacion_Arquitectonica_y_Gestion_Base.md) |
| U2 | Fuentes de datos de la empresa y procesamiento por viaje | [IT-02](../iteraciones/IT-02-Ecosistema_IoT_y_Trazado_Espacial.md), [IT-03](../iteraciones/IT-03-Ingesta_Telemetrica_y_Centro_de_Monitoreo.md) |
| U3 | Rutas, geocercas y monitoreo cartográfico | [IT-02](../iteraciones/IT-02-Ecosistema_IoT_y_Trazado_Espacial.md), [IT-03](../iteraciones/IT-03-Ingesta_Telemetrica_y_Centro_de_Monitoreo.md) |
| U4 | Aplicación móvil del conductor | [IT-04](../iteraciones/IT-04-Control_de_Contingencias_y_App_Movil.md) |
| U5 | Fiscalización de paradas y desvíos | [IT-04](../iteraciones/IT-04-Control_de_Contingencias_y_App_Movil.md) |
| U6 | Analítica predictiva y Machine Learning | [IT-05](../iteraciones/IT-05-Mantenimiento_Predictivo_XAI_y_Auxilio.md) |
| U7 | Auxilio mecánico y órdenes de trabajo | [IT-05](../iteraciones/IT-05-Mantenimiento_Predictivo_XAI_y_Auxilio.md) |
| U8 | Reportes, KPIs y exportación | [IT-06](../iteraciones/IT-06-Consolidacion_Analitica_y_Cierre.md) |

Cada unidad se ejecuta en **bolts** de uno a tres días con un ciclo de cinco pasos:

1. La IA propone el plan del bolt.
2. El equipo lo aprueba o lo ajusta.
3. La IA genera el diseño, el código y las pruebas.
4. El equipo revisa el código y ejecuta las pruebas (si hay observaciones, se vuelve al paso 3).
5. Se integra el incremento validado al repositorio.

Las decisiones relevantes y los prompts se registran en la **bitácora de uso de la IA**.

## Matriz de doble entrada

Ver [Matriz_Doble_Entrada_Desarrollo_IA.md](Matriz_Doble_Entrada_Desarrollo_IA.md): cruza las nueve etapas del desarrollo con las herramientas de IA (ChatGPT, Gemini, Google Antigravity y Claude) y la validación humana.

## Mapa conceptual del proceso

![Mapa conceptual del desarrollo de software con IA](mapa_conceptual_desarrollo_ia.png)

```mermaid
flowchart TB
  C[Desarrollo de software con IA - AI-DLC] -->|se apoya en| H[Herramientas de IA]
  C -->|se organiza en| F[Tres fases]
  C -->|se controla con| V[Validación humana]
  H --> H1[ChatGPT: prompts] & H2[Gemini: ideas y estructura] & H3[Google Antigravity: código y pruebas] & H4[Claude: documentación]
  V --> V1[Criterios Dado-Cuando-Entonces] & V2[Definición de terminado] & V3[Bitácora de uso de la IA]
  F --> F1[1. Concepción] & F2[2. Construcción] & F3[3. Operación]
  F1 -->|mediante| E1[Elaboración colectiva] -->|produce| A1[Historias, 140 RF, 60 RNF y 8 unidades]
  F2 -->|ejecuta| U[Unidades U1 a U8] -->|cada una en| B[Bolts de 1 a 3 días]
  B --> B1[1. IA propone] --> B2[2. Equipo aprueba] --> B3[3. IA genera] --> B4[4. Revisión humana] --> B5[5. Integración]
  B4 -.si hay observaciones.-> B3
  F3 -->|comprende| O[Despliegue, piloto de 200 viajes y observabilidad]
  O -.retroalimenta.-> F1
  B5 -->|acumula| P[Producto SIGFLO]
  O -->|pone en producción| P
```
