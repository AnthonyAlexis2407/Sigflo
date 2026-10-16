# Iteración 1: Fundación Arquitectónica y Gestión Base

## 1. Objetivo Estratégico y Técnico
Desplegar la infraestructura base del sistema SIGFLO. El objetivo es establecer un backend seguro, escalable y una base de datos relacional robusta que soporte el registro del capital humano (usuarios, conductores, roles) y los activos físicos (unidades vehiculares, especificaciones técnicas).

## 2. Alcance y Desglose de Tareas
**Módulos Cubiertos:** M01 (Seguridad y Autenticación), M02 (Gestión de Flota).
- **Épica 1: Seguridad Core:** Implementar inicio/cierre de sesión, hashing de contraseñas, validación de roles y tokens. (RF001 - RF012).
- **Épica 2: Maestros de Flota:** Desarrollo de APIs CRUD para unidades vehiculares, actualizando kilometrajes y estados operativos. (RF013 - RF024).
- **Tareas Técnicas:** 
  - Configuración del cluster PostgreSQL.
  - Implementación del middleware de autenticación (JWT).
  - Desarrollo de UI base administrativa (React/Vue).

## 3. Requerimientos No Funcionales Clave y Métricas de Éxito
- **Seguridad (RNF014, RNF018):** El 100% de las contraseñas usan algoritmos de derivación fuertes (ej. Argon2/Bcrypt). Expiración asimétrica de tokens configurada a 15 minutos (Access) y 7 días (Refresh).
- **Rendimiento (RNF007):** Latencia de respuesta para consultas tabulares en el catálogo de flota inferior a 500 ms (Percentil 95).
- **Trazabilidad (RNF011):** Auditoría estricta de todos los accesos e intentos fallidos.

## 4. Reglas de Negocio Estrictas
- **RN-SEG:** Bloqueo automático temporal tras múltiples intentos de inicio de sesión fallidos; el token queda inmediatamente invalidado al cerrar sesión (lista negra en Redis).
- **RN-MAN:** Imposibilidad de registrar vehículos con placa o VIN duplicado en el sistema; un vehículo Inactivo no puede ser asignado a un viaje.

## 5. Entregables y Criterios de Aceptación
- Cumplimiento de **CA-01-Seguridad_autenticacion.md**
- Cumplimiento de **CA-02-Gestion_de_flota.md**

## 6. Fundamentación Científica (Estado del Arte)
La literatura sobre flotas inteligentes (ej. *Intelligent Fleet and Delivery Management: AI Applications*) enfatiza que cualquier sistema predictivo carece de valor si el "gemelo digital" (la representación de la unidad vehicular en la base de datos) no posee integridad referencial. Además, una arquitectura de seguridad por tokens descentralizada previene la vulneración de los endpoints cuando el sistema escale a miles de peticiones simultáneas.

## 7. Riesgos Técnicos y Mitigación
- **Riesgo:** Fugas de datos personales o vulneración de sesión.
- **Mitigación:** Implementación obligatoria de SSL/TLS (HTTPS) para el tráfico en tránsito y almacenamiento de secrets en bóvedas seguras (ej. HashiCorp Vault o AWS Secrets Manager), satisfaciendo los RNFs de seguridad.
