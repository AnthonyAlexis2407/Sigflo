import asyncio
import json
from datetime import datetime, date
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.session import engine, SessionLocal
from app.db.base_class import Base
from app.core.security import get_password_hash
from app.models.usuario import Usuario
from app.models.flota import Conductor, UnidadVehicular, DispositivoIoT
from app.models.geo import RutaInterprovincial, ParadaAutorizada
from app.models.operaciones import Viaje, EventoParadaNoPlanificada, OrdenTrabajo
from app.models.analitica import ModeloPredictivo, AlertaPredictiva, TallerMecanico, AuxilioMecanicoRuta, LogAuditoria

async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with SessionLocal() as db:
        # Check if already seeded
        result = await db.execute(select(Usuario))
        if result.scalars().first() is not None:
            return # Already initialized

        # 1. Usuarios
        hashed_pwd = get_password_hash("123")
        admin_pwd = get_password_hash("admin")
        
        usuarios = [
            Usuario(email="admin@sigflo.com", password_hash=admin_pwd, nombre="Andrés", apellido="Paucar Rivera", rol="Administrador"),
            Usuario(email="rquispe@sigflo.com", password_hash=hashed_pwd, nombre="Rosa", apellido="Quispe Mallma", rol="Coordinador de Operaciones"),
            Usuario(email="caliaga@sigflo.com", password_hash=hashed_pwd, nombre="Carlos", apellido="Aliaga Cóndor", rol="Jefe de Taller"),
            Usuario(email="vsalazar@sigflo.com", password_hash=hashed_pwd, nombre="Víctor", apellido="Salazar Ortiz", rol="Gerente de Operaciones"),
            Usuario(email="mrojas@sigflo.com", password_hash=hashed_pwd, nombre="Mario", apellido="Rojas Tito", rol="Conductor"),
            Usuario(email="lcanchari@sigflo.com", password_hash=hashed_pwd, nombre="Luis", apellido="Canchari Ñaupari", rol="Conductor"),
            Usuario(email="htorres@sigflo.com", password_hash=hashed_pwd, nombre="Hugo", apellido="Torres Vila", rol="Almacenero", bloqueado=True),
            Usuario(email="smeza@sigflo.com", password_hash=hashed_pwd, nombre="Silvia", apellido="Meza Ramos", rol="Coordinador de Operaciones", activo=False),
        ]
        db.add_all(usuarios)
        await db.flush()

        # 2. Conductores
        conductores = [
            Conductor(id_usuario=usuarios[4].id_usuario, nombre_completo="Mario Rojas Tito", numero_licencia="Q12345678", categoria_licencia="A-IIIC"),
            Conductor(id_usuario=usuarios[5].id_usuario, nombre_completo="Luis Canchari Ñaupari", numero_licencia="Q87654321", categoria_licencia="A-IIIC"),
            Conductor(nombre_completo="Edwin Mendoza Lazo", numero_licencia="Q45678912", categoria_licencia="A-IIIC"),
            Conductor(nombre_completo="Pedro Sulca Ramos", numero_licencia="Q98765432", categoria_licencia="A-IIIC"),
        ]
        db.add_all(conductores)
        await db.flush()

        # 3. Unidades Vehiculares
        unidades = [
            UnidadVehicular(
                placa="D4F-302", vin="9532L82W8KR300871", marca="Volvo", modelo="B420R", anio_fabricacion=2023,
                numero_motor="D13K420-0081", tipo_combustible="Diésel B5", capacidad_asientos=50,
                configuracion="Bus dos pisos", capacidad_tanque_gal=130.0, kilometraje_actual=98450.0,
                estado_operativo="EN_RUTA", conductor_titular="Edwin Mendoza Lazo", conductor_relevo="Pedro Sulca Ramos",
                lat=-11.85, lng=-76.45, velocidad_kmh=78.4, rpm=1420, temperatura_c=92.1, vibracion_rms=2.85, nivel_severidad="CRITICO"
            ),
            UnidadVehicular(
                placa="M6N-208", vin="9532L82W8KR300872", marca="Scania", modelo="K410", anio_fabricacion=2022,
                numero_motor="DC13-115-092", tipo_combustible="Diésel B5", capacidad_asientos=48,
                configuracion="Bus dos pisos", capacidad_tanque_gal=120.0, kilometraje_actual=142300.0,
                estado_operativo="OPERATIVO", conductor_titular="Mario Rojas Tito", conductor_relevo="Pedro Sulca Ramos",
                lat=-11.95, lng=-76.60, velocidad_kmh=62.0, rpm=1250, temperatura_c=84.0, vibracion_rms=1.20, nivel_severidad="NORMAL"
            ),
            UnidadVehicular(
                placa="C2M-455", vin="9532L82W8KR300873", marca="Mercedes-Benz", modelo="O-500RSD", anio_fabricacion=2023,
                numero_motor="OM457LA-441", tipo_combustible="Diésel B5", capacidad_asientos=52,
                configuracion="Bus dos pisos", capacidad_tanque_gal=140.0, kilometraje_actual=85120.0,
                estado_operativo="EN_RUTA", conductor_titular="Luis Canchari Ñaupari", conductor_relevo="",
                lat=-11.65, lng=-76.25, velocidad_kmh=55.0, rpm=1300, temperatura_c=86.5, vibracion_rms=1.45, nivel_severidad="NORMAL"
            ),
            UnidadVehicular(
                placa="B8K-119", vin="9532L82W8KR300874", marca="Volvo", modelo="B430R", anio_fabricacion=2021,
                numero_motor="D13C430-1044", tipo_combustible="Diésel B5", capacidad_asientos=50,
                configuracion="Bus dos pisos", capacidad_tanque_gal=130.0, kilometraje_actual=210400.0,
                estado_operativo="MANTENIMIENTO", conductor_titular="", conductor_relevo="",
                lat=-12.06, lng=-75.20, velocidad_kmh=0.0, rpm=0, temperatura_c=24.0, vibracion_rms=0.0, nivel_severidad="NORMAL"
            ),
            UnidadVehicular(
                placa="T3V-901", vin="9532L82W8KR300875", marca="Scania", modelo="K440", anio_fabricacion=2024,
                numero_motor="DC13-143-022", tipo_combustible="Diésel B5", capacidad_asientos=50,
                configuracion="Bus dos pisos", capacidad_tanque_gal=130.0, kilometraje_actual=32800.0,
                estado_operativo="EN_RUTA", conductor_titular="Mario Rojas Tito", conductor_relevo="",
                lat=-11.52, lng=-75.89, velocidad_kmh=82.0, rpm=1480, temperatura_c=88.0, vibracion_rms=1.60, nivel_severidad="NORMAL"
            ),
            UnidadVehicular(
                placa="A1P-704", vin="9532L82W8KR300876", marca="Volvo", modelo="B420R", anio_fabricacion=2022,
                numero_motor="D13K420-0199", tipo_combustible="Diésel B5", capacidad_asientos=50,
                configuracion="Bus dos pisos", capacidad_tanque_gal=130.0, kilometraje_actual=175900.0,
                estado_operativo="OPERATIVO", conductor_titular="Luis Canchari", conductor_relevo="",
                lat=-12.04, lng=-77.03, velocidad_kmh=0.0, rpm=0, temperatura_c=22.0, vibracion_rms=0.0, nivel_severidad="NORMAL"
            ),
        ]
        db.add_all(unidades)
        await db.flush()

        # 4. Dispositivos IoT
        dispositivos = [
            DispositivoIoT(codigo="IOT-A1-0028", mac_address="24:6F:28:A1:9B:12", id_unidad=unidades[0].id_unidad, topic_mqtt="sigflo/telemetria/D4F-302", estado_conexion=True),
            DispositivoIoT(codigo="IOT-A1-0029", mac_address="24:6F:28:A1:9B:34", id_unidad=unidades[1].id_unidad, topic_mqtt="sigflo/telemetria/M6N-208", estado_conexion=True),
            DispositivoIoT(codigo="IOT-A1-0030", mac_address="24:6F:28:A1:9B:56", id_unidad=unidades[2].id_unidad, topic_mqtt="sigflo/telemetria/C2M-455", estado_conexion=True),
            DispositivoIoT(codigo="IOT-A1-0031", mac_address="24:6F:28:A1:9C:04", id_unidad=None, topic_mqtt="sigflo/telemetria/disponible", estado_conexion=False),
        ]
        db.add_all(dispositivos)

        # 5. Rutas y Paradas
        ruta = RutaInterprovincial(
            nombre_ruta="Ruta Central 1: Lima — La Oroya — Huancayo",
            codigo_ruta="PE-22",
            origen="Lima (Terminal Plaza Norte)",
            destino="Huancayo (Terminal Terrestre)",
            distancia_km=305.0,
            tiempo_estimado_horas=6.5,
            ancho_corredor_metros=500.0,
            geojson_trazado=json.dumps([
                [-12.00, -77.05], [-11.95, -76.80], [-11.85, -76.45],
                [-11.65, -76.25], [-11.52, -75.89], [-11.80, -75.50], [-12.06, -75.20]
            ])
        )
        db.add(ruta)
        await db.flush()

        paradas = [
            ParadaAutorizada(id_ruta=ruta.id_ruta, nombre_parada="Terminal Plaza Norte (Lima)", lat=-12.00, lng=-77.05, radio_tolerancia_metros=200.0, tiempo_maximo_minutos=30),
            ParadaAutorizada(id_ruta=ruta.id_ruta, nombre_parada="San Mateo de Huanchor (km 96)", lat=-11.75, lng=-76.30, radio_tolerancia_metros=150.0, tiempo_maximo_minutos=15),
            ParadaAutorizada(id_ruta=ruta.id_ruta, nombre_parada="Casapalca (km 118)", lat=-11.65, lng=-76.25, radio_tolerancia_metros=150.0, tiempo_maximo_minutos=15),
            ParadaAutorizada(id_ruta=ruta.id_ruta, nombre_parada="La Oroya (km 176)", lat=-11.52, lng=-75.89, radio_tolerancia_metros=200.0, tiempo_maximo_minutos=20),
            ParadaAutorizada(id_ruta=ruta.id_ruta, nombre_parada="Terminal Terrestre Huancayo", lat=-12.06, lng=-75.20, radio_tolerancia_metros=250.0, tiempo_maximo_minutos=45),
        ]
        db.add_all(paradas)

        # 6. Eventos de Paradas No Planificadas
        paradas_np = [
            EventoParadaNoPlanificada(
                codigo_evento="PNP-2026-09-0081", placa="D4F-302", conductor_nombre="Edwin Mendoza Lazo",
                duracion_minutos=42, ubicacion="km 132, San Mateo — Ticlio", lat=-11.85, lng=-76.45,
                motivo="Falla mecánica", justificacion_conductor="Alza brusca de temperatura en el compartimiento de alternador y vibración intensa.",
                estado_validacion="Pendiente"
            ),
            EventoParadaNoPlanificada(
                codigo_evento="PNP-2026-09-0078", placa="C2M-455", conductor_nombre="Luis Canchari",
                duracion_minutos=18, ubicacion="km 184, Curva Paccha", lat=-11.60, lng=-76.10,
                motivo="Cierre de vía temporal", justificacion_conductor="Interrupción por trabajos de mantenimiento en la calzada de Provías Nacional.",
                estado_validacion="Justificada"
            ),
            EventoParadaNoPlanificada(
                codigo_evento="PNP-2026-09-0075", placa="B8K-119", conductor_nombre="Mario Rojas",
                duracion_minutos=35, ubicacion="km 64, Chosica", lat=-11.94, lng=-76.70,
                motivo="Comercio informal", justificacion_conductor="",
                estado_validacion="Injustificada"
            ),
        ]
        db.add_all(paradas_np)

        # 7. Órdenes de Trabajo
        ordenes = [
            OrdenTrabajo(
                numero_ot="OT-2026-0348", placa="D4F-302", tipo_mantenimiento="Predictivo",
                sistema_afectado="Alternador / Rodamientos", descripcion_falla="Vibración RMS crítica (2.85 g) y temperatura 92°C detectada por modelo ML.",
                prioridad="Crítica", estado="En taller", tecnico_asignado="Carlos Aliaga Cóndor",
                taller_asignado="Taller Autorizado San Mateo", diagnostico_real="Rodamiento delantero del rotor con desgaste severo por fatiga superficial.",
                calificacion_predictiva="Verdadero positivo", costo_repuestos_pen=1450.0, costo_mano_obra_pen=380.0, horas_inactividad=5.2
            ),
            OrdenTrabajo(
                numero_ot="OT-2026-0347", placa="M6N-208", tipo_mantenimiento="Preventivo",
                sistema_afectado="Motor / Lubricación", descripcion_falla="Inspección programada de 100 000 km y cambio de filtros.",
                prioridad="Media", estado="Cerrada", tecnico_asignado="Julio Quispe",
                taller_asignado="Taller Central Huancayo", diagnostico_real="Servicio preventivo completado según pauta del fabricante.",
                calificacion_predictiva="Verdadero positivo", costo_repuestos_pen=820.0, costo_mano_obra_pen=250.0, horas_inactividad=3.0
            ),
            OrdenTrabajo(
                numero_ot="OT-2026-0346", placa="B8K-119", tipo_mantenimiento="Correctivo",
                sistema_afectado="Sistema de Refrigeración", descripcion_falla="Fuga de líquido refrigerante en manguera superior de radiador.",
                prioridad="Alta", estado="En taller", tecnico_asignado="Raúl Fernández",
                taller_asignado="MecaDiesel La Oroya", diagnostico_real="Manguera fisurada por envejecimiento de polímero.",
                calificacion_predictiva="Verdadero positivo", costo_repuestos_pen=320.0, costo_mano_obra_pen=180.0, horas_inactividad=8.0
            ),
        ]
        db.add_all(ordenes)

        # 8. Modelos Predictivos
        cm_prod = json.dumps({"TN": 8409, "FP": 189, "FN": 0, "TP": 279})
        hip_prod = json.dumps({
            "umbral": 0.03,
            "artefacto": "app/ml/artefactos/modelo_predictivo.joblib",
            "cost_score": 0.0282,
            "dataset": "scripts/dataset_telemetria.csv"
        })
        modelos = [
            ModeloPredictivo(
                version="RegLog-v202610061913",
                algoritmo="Regresión logística",
                recall=1.000,
                precision_score=0.596,
                f1_score=0.747,
                auc_roc=0.998,
                estado="Producción",
                hiperparametros=hip_prod,
                matriz_confusion=cm_prod
            )
        ]
        db.add_all(modelos)

        # 9. Alertas Predictivas
        alertas = [
            AlertaPredictiva(
                codigo_alerta="ALR-2026-09-0418", placa="D4F-302", subsistema="Rodamientos de alternador",
                severidad="CRITICA", probabilidad_falla=0.88, rul_horas=6.2,
                descripcion="Vibración RMS eje Y por encima de 2.8 g acompañada de gradiente térmico de +14°C en 20 min.",
                diagnostico_explicativo="El modelo predictivo estima riesgo inminente de traba mecánica en alternador.",
                lat=-11.85, lng=-76.45, ubicacion_texto="km 132, San Mateo — Ticlio"
            ),
            AlertaPredictiva(
                codigo_alerta="ALR-2026-09-0417", placa="C2M-455", subsistema="Retardador hidráulico Voith",
                severidad="MEDIA", probabilidad_falla=0.64, rul_horas=28.5,
                descripcion="Incremento en temperatura de aceite de transmisión tras bajada pronunciada.",
                diagnostico_explicativo="Pérdida paulatina de eficiencia de enfriamiento en intercambiador de calor.",
                lat=-11.65, lng=-76.25, ubicacion_texto="km 118, Casapalca"
            ),
        ]
        db.add_all(alertas)

        # 10. Talleres Mecánicos
        talleres = [
            TallerMecanico(nombre="Taller Autorizado San Mateo", ubicacion_km="San Mateo · km 96", especialidad="Motor · Suspensión · Frenos", capacidad_bahias="2 de 3 bahías", distancia_km=28.4, tiempo_llegada_min=34, lat=-11.75, lng=-76.30),
            TallerMecanico(nombre="Servicentro Casapalca", ubicacion_km="Casapalca · km 118", especialidad="Motor · Eléctrico", capacidad_bahias="1 de 2 bahías", distancia_km=41.0, tiempo_llegada_min=52, lat=-11.65, lng=-76.25),
            TallerMecanico(nombre="MecaDiesel La Oroya", ubicacion_km="La Oroya · km 176", especialidad="Motor · Transmisión · Frenos", capacidad_bahias="3 de 4 bahías", distancia_km=62.7, tiempo_llegada_min=78, lat=-11.52, lng=-75.89),
            TallerMecanico(nombre="Taller Central — Terminal Huancayo", ubicacion_km="Huancayo · Integral", especialidad="Integral", capacidad_bahias="4 de 6 bahías", distancia_km=214.0, tiempo_llegada_min=245, lat=-12.06, lng=-75.20),
        ]
        db.add_all(talleres)

        # 11. Auxilio Mecánico
        auxilio = AuxilioMecanicoRuta(
            codigo_sax="SAX-2026-0212", placa="D4F-302", incidente="Degradación dinámica / rodamientos",
            ubicacion_texto="km 132, San Mateo — Ticlio", probabilidad_falla=0.88, rul_horas=6.2,
            estado="Pendiente"
        )
        db.add(auxilio)

        # 12. Logs de Auditoría
        logs = [
            LogAuditoria(usuario_nombre="C. Aliaga", usuario_rol="Jefe de Taller", recurso="OT-2026-0347", accion="Calificó predicción como Verdadero positivo", modulo="Órdenes de Trabajo", detalle="Cierre técnico de orden con confirmación de rodamiento fisurado."),
            LogAuditoria(usuario_nombre="R. Quispe", usuario_rol="Coordinador de Operaciones", recurso="PNP-2026-09-0078", accion="Validó justificación de parada", modulo="Paradas No Planificadas", detalle="Comprobación de reporte de Provías Nacional."),
            LogAuditoria(usuario_nombre="A. Paucar", usuario_rol="Administrador", recurso="M6N-208", accion="Modificó especificaciones técnicas", modulo="Flota Vehicular", detalle="Actualizó configuración de combustible y odómetro."),
            LogAuditoria(usuario_nombre="V. Salazar", usuario_rol="Gerente de Operaciones", recurso="Series Telemetría", accion="Exportó series temporales", modulo="Auditoría y Exportación", detalle="Exportación CSV aplicando anonimización Ley N.° 29733."),
        ]
        db.add_all(logs)

        await db.commit()
