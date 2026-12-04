# SIGFLO – Centro de Control Web

Aplicación web para administradores, coordinadores de operaciones y personal de taller.

## Tecnología

React 19 · TypeScript · Vite · Tailwind CSS · React Router · Leaflet (mapas) · Recharts (gráficos) · lucide-react (íconos)

## Módulos (`src/pages`)

| Página | Función |
|---|---|
| `Login` | Acceso con control de roles |
| `CentroControl` | Mapa de la flota y estado de las unidades en tiempo real |
| `FlotaVehicular`, `EditarUnidad` | Registro y edición de unidades y conductores |
| `RutasYGeocercas` | Rutas interprovinciales, corredores de tolerancia y paradas autorizadas |
| `ParadasNoPlanificadas` | Validación y dictamen de paradas y desvíos |
| `AlertasPredictivas` | Riesgo de falla por unidad con explicación de los factores (SHAP) |
| `ModelosPredictivos` | Versiones del modelo, métricas, reentrenamiento y despliegue |
| `OrdenesTrabajo`, `AuxilioMecanico` | Órdenes de trabajo y despacho de auxilio al taller más cercano |
| `IndicadoresKPIs` | Disponibilidad, MTBF, MTTR, costo por km y rendimiento de combustible |
| `AuditoriaYExportacion` | Bitácora de auditoría y exportación de reportes |
| `UsuariosYRoles` | Administración de usuarios |
| `DispositivosIoT` | Módulo opcional para una etapa futura de instrumentación |

## Ejecución

```bash
npm install
npm run dev        # http://localhost:5173 (requiere el backend en http://127.0.0.1:8000)
npm run build      # compilación de producción
npm test           # pruebas de reglas de negocio del frontend
```
