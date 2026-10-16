import asyncio
import uuid
import json
from datetime import datetime, timezone, timedelta, date
from app.db.session import engine, SessionLocal
from sqlalchemy import text
from app.core.security import get_password_hash

async def seed():
    async with SessionLocal() as db:
        print("Starting comprehensive database seeding for bd_sigflo...")
        
        # 1. Clean existing tables safely
        tables_to_clear = [
            "items_trabajo", "ordenes_trabajo", "auxilios_mecanicos",
            "alertas_predictivas", "eventos_paradas_no_planificadas",
            "telemetria_can_bus", "viajes", "dispositivos_iot",
            "paradas_autorizadas", "rutas_interprovinciales",
            "conductores", "talleres_mecanicos", "modelos_predictivos",
            "unidades_vehiculares"
        ]
        for t in tables_to_clear:
            await db.execute(text(f"TRUNCATE TABLE {t} CASCADE;"))
        await db.commit()
        print("Cleared operational tables for fresh seed.")

        # 2. Check and ensure users exist
        hashed_pwd = get_password_hash("123")
        admin_pwd = get_password_hash("admin")

        usuarios_data = [
            ("11111111-1111-1111-1111-111111111111", "admin@sigflo.com", admin_pwd, "Andrés", "Paucar Rivera", "Administrador", True, False),
            ("22222222-2222-2222-2222-222222222222", "rquispe@sigflo.com", hashed_pwd, "Rosa", "Quispe Mallma", "Coordinador de Operaciones", True, False),
            ("33333333-3333-3333-3333-333333333333", "caliaga@sigflo.com", hashed_pwd, "Carlos", "Aliaga Cóndor", "Jefe de Taller", True, False),
            ("44444444-4444-4444-4444-444444444444", "vsalazar@sigflo.com", hashed_pwd, "Víctor", "Salazar Ortiz", "Gerente de Operaciones", True, False),
            ("55555555-5555-5555-5555-555555555555", "mrojas@sigflo.com", hashed_pwd, "Mario", "Rojas Tito", "Conductor", True, False),
            ("66666666-6666-6666-6666-666666666666", "lcanchari@sigflo.com", hashed_pwd, "Luis", "Canchari Ñaupari", "Conductor", True, False),
            ("77777777-7777-7777-7777-777777777777", "htorres@sigflo.com", hashed_pwd, "Hugo", "Torres Vila", "Almacenero", True, True),
            ("88888888-8888-8888-8888-888888888888", "smeza@sigflo.com", hashed_pwd, "Silvia", "Meza Ramos", "Coordinador de Operaciones", False, False)
        ]

        for u in usuarios_data:
            await db.execute(text("""
                INSERT INTO usuarios (id_usuario, email, password_hash, nombre, apellido, rol, activo, bloqueado)
                VALUES (:id, :email, :pwd, :nom, :ape, :rol, :act, :bloq)
                ON CONFLICT (email) DO UPDATE 
                SET nombre = EXCLUDED.nombre, apellido = EXCLUDED.apellido, rol = EXCLUDED.rol,
                    password_hash = EXCLUDED.password_hash, activo = EXCLUDED.activo, bloqueado = EXCLUDED.bloqueado;
            """), {"id": u[0], "email": u[1], "pwd": u[2], "nom": u[3], "ape": u[4], "rol": u[5], "act": u[6], "bloq": u[7]})
        await db.commit()
        print("Users verified.")

        # 3. Conductores
        cond_data = [
            ("cc111111-1111-1111-1111-111111111111", "55555555-5555-5555-5555-555555555555", "Mario Rojas Tito", "Q12345678", "A-IIIC", date(2028, 6, 15)),
            ("cc222222-2222-2222-2222-222222222222", "66666666-6666-6666-6666-666666666666", "Luis Canchari Ñaupari", "Q87654321", "A-IIIC", date(2027, 11, 20)),
            ("cc333333-3333-3333-3333-333333333333", None, "Edwin Mendoza Lazo", "Q45678912", "A-IIIC", date(2028, 1, 10)),
            ("cc444444-4444-4444-4444-444444444444", None, "Pedro Sulca Ramos", "Q98765432", "A-IIIC", date(2029, 3, 30))
        ]
        for c in cond_data:
            await db.execute(text("""
                INSERT INTO conductores (id_conductor, id_usuario, nombre_completo, numero_licencia, categoria_licencia, fecha_vencimiento_licencia, activo)
                VALUES (:id, :uid, :nom, :lic, :cat, :venc, true)
                ON CONFLICT (numero_licencia) DO NOTHING;
            """), {"id": c[0], "uid": c[1], "nom": c[2], "lic": c[3], "cat": c[4], "venc": c[5]})
        await db.commit()

        # 4. Unidades Vehiculares
        # 6 Real buses in corridor
        unidades_data = [
            ("ba111111-1111-1111-1111-111111111111", "D4F-302", "9532L82W8KR300871", "Volvo", "B420R", 2023, "D13K420-0081", "Diésel B5", 50, "Bus dos pisos", 130.0, 98450.0, "EN_RUTA", "Edwin Mendoza Lazo", "Pedro Sulca Ramos", -11.85, -76.45, 78.4, 1420, 92.1, 2.85, "CRITICA"),
            ("ba222222-2222-2222-2222-222222222222", "M6N-208", "9532L82W8KR300872", "Scania", "K410", 2022, "DC13-115-092", "Diésel B5", 48, "Bus dos pisos", 120.0, 142300.0, "OPERATIVO", "Mario Rojas Tito", "Pedro Sulca Ramos", -11.95, -76.60, 62.0, 1250, 84.0, 1.20, "NORMAL"),
            ("ba333333-3333-3333-3333-333333333333", "C2M-455", "9532L82W8KR300873", "Mercedes-Benz", "O-500RSD", 2023, "OM457LA-441", "Diésel B5", 52, "Bus dos pisos", 140.0, 85120.0, "EN_RUTA", "Luis Canchari Ñaupari", "", -11.65, -76.25, 55.0, 1300, 86.5, 1.45, "NORMAL"),
            ("ba444444-4444-4444-4444-444444444444", "B8K-119", "9532L82W8KR300874", "Volvo", "B430R", 2021, "D13C430-1044", "Diésel B5", 50, "Bus dos pisos", 130.0, 210400.0, "MANTENIMIENTO", "", "", -12.06, -75.20, 0.0, 0, 24.0, 0.0, "NORMAL"),
            ("ba555555-5555-5555-5555-555555555555", "T3V-901", "9532L82W8KR300875", "Scania", "K440", 2024, "DC13-143-022", "Diésel B5", 50, "Bus dos pisos", 130.0, 32800.0, "EN_RUTA", "Mario Rojas Tito", "", -11.52, -75.89, 82.0, 1480, 88.0, 1.60, "NORMAL"),
            ("ba666666-6666-6666-6666-666666666666", "A1P-704", "9532L82W8KR300876", "Volvo", "B420R", 2022, "D13K420-0199", "Diésel B5", 50, "Bus dos pisos", 130.0, 175900.0, "OPERATIVO", "Luis Canchari Ñaupari", "", -12.04, -77.03, 0.0, 0, 22.0, 0.0, "NORMAL")
        ]

        for u in unidades_data:
            await db.execute(text("""
                INSERT INTO unidades_vehiculares (
                    id_unidad, placa, vin, marca, modelo, anio_fabricacion, numero_motor,
                    tipo_combustible, capacidad_asientos, configuracion, capacidad_tanque_gal,
                    kilometraje_actual, estado_operativo, conductor_titular, conductor_relevo,
                    lat, lng, geom_posicion, velocidad_kmh, rpm, temperatura_c, vibracion_rms,
                    nivel_severidad, activo
                ) VALUES (
                    :id, :placa, :vin, :marca, :modelo, :anio, :motor,
                    :comb, :asientos, :conf, :tanque,
                    :km, :estado, :titular, :relevo,
                    :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), :vel, :rpm, :temp, :vib,
                    :sev, true
                )
                ON CONFLICT (placa) DO UPDATE 
                SET kilometraje_actual = EXCLUDED.kilometraje_actual,
                    estado_operativo = EXCLUDED.estado_operativo,
                    lat = EXCLUDED.lat, lng = EXCLUDED.lng,
                    velocidad_kmh = EXCLUDED.velocidad_kmh, rpm = EXCLUDED.rpm,
                    temperatura_c = EXCLUDED.temperatura_c, vibracion_rms = EXCLUDED.vibracion_rms,
                    nivel_severidad = EXCLUDED.nivel_severidad;
            """), {
                "id": u[0], "placa": u[1], "vin": u[2], "marca": u[3], "modelo": u[4],
                "anio": u[5], "motor": u[6], "comb": u[7], "asientos": u[8], "conf": u[9],
                "tanque": u[10], "km": u[11], "estado": u[12], "titular": u[13], "relevo": u[14],
                "lat": u[15], "lng": u[16], "vel": u[17], "rpm": u[18], "temp": u[19],
                "vib": u[20], "sev": u[21]
            })
        await db.commit()

        # 5. Dispositivos IoT
        dispositivos_data = [
            ("dd111111-1111-1111-1111-111111111111", "IOT-A1-0028", "24:6F:28:A1:9B:12", "ba111111-1111-1111-1111-111111111111", "sigflo/telemetria/D4F-302", 10, "v1.2.4", True),
            ("dd222222-2222-2222-2222-222222222222", "IOT-A1-0029", "24:6F:28:A1:9B:34", "ba222222-2222-2222-2222-222222222222", "sigflo/telemetria/M6N-208", 10, "v1.2.4", True),
            ("dd333333-3333-3333-3333-333333333333", "IOT-A1-0030", "24:6F:28:A1:9B:56", "ba333333-3333-3333-3333-333333333333", "sigflo/telemetria/C2M-455", 10, "v1.2.4", True),
            ("dd444444-4444-4444-4444-444444444444", "IOT-A1-0031", "24:6F:28:A1:9B:78", "ba444444-4444-4444-4444-444444444444", "sigflo/telemetria/B8K-119", 10, "v1.2.4", False),
            ("dd555555-5555-5555-5555-555555555555", "IOT-A1-0032", "24:6F:28:A1:9C:04", "ba555555-5555-5555-5555-555555555555", "sigflo/telemetria/T3V-901", 10, "v1.2.4", True),
            ("dd666666-6666-6666-6666-666666666666", "IOT-A1-0033", "24:6F:28:A1:9C:22", None, "sigflo/telemetria/disponible", 10, "v1.2.4", False)
        ]
        for d in dispositivos_data:
            await db.execute(text("""
                INSERT INTO dispositivos_iot (id_dispositivo, codigo, mac_address, id_unidad, topic_mqtt, frecuencia_muestreo_hz, firmware_version, estado_conexion)
                VALUES (:id, :cod, :mac, :uid, :topic, :freq, :fw, :con)
                ON CONFLICT (mac_address) DO UPDATE
                SET id_unidad = EXCLUDED.id_unidad, estado_conexion = EXCLUDED.estado_conexion;
            """), {"id": d[0], "cod": d[1], "mac": d[2], "uid": d[3], "topic": d[4], "freq": d[5], "fw": d[6], "con": d[7]})
        await db.commit()

        # 6. Ruta y Paradas
        trazado_json = json.dumps([
            [-11.9990, -77.0490], [-11.9355, -76.7025], [-11.7870, -76.3420],
            [-11.7040, -76.2300], [-11.5860, -76.0520], [-11.5170, -75.9050],
            [-11.7720, -75.4770], [-12.0643, -75.2047]
        ])
        trazado_wkt = "LINESTRING(-77.049 -11.999, -76.7025 -11.9355, -76.342 -11.787, -76.23 -11.704, -76.052 -11.586, -75.905 -11.517, -75.477 -11.772, -75.2047 -12.0643)"

        await db.execute(text("""
            INSERT INTO rutas_interprovinciales (
                id_ruta, codigo_ruta, nombre_ruta, origen, destino, distancia_km,
                tiempo_estimado_horas, ancho_corredor_metros, geojson_trazado, geom_trazado, estado
            ) VALUES (
                'ee111111-1111-1111-1111-111111111111', 'PE-22', 'Lima – Huancayo vía Carretera Central',
                'Lima (Terminal Plaza Norte)', 'Huancayo (Terminal Terrestre)', 305.00,
                6.50, 500.00, :geojson, ST_GeomFromText(:wkt, 4326), 'ACTIVA'
            )
            ON CONFLICT (codigo_ruta) DO NOTHING;
        """), {"geojson": trazado_json, "wkt": trazado_wkt})
        await db.commit()

        paradas_data = [
            ("fa111111-1111-1111-1111-111111111111", "ee111111-1111-1111-1111-111111111111", "Terminal Plaza Norte - Lima", -11.9990, -77.0490, 150.0, 30, "Terminal origen"),
            ("fa222222-2222-2222-2222-222222222222", "ee111111-1111-1111-1111-111111111111", "Control Técnico Chosica (Km 34)", -11.9355, -76.7025, 100.0, 15, "Control intermedio"),
            ("fa333333-3333-3333-3333-333333333333", "ee111111-1111-1111-1111-111111111111", "Auxilio y Refrigerio San Mateo (Km 94)", -11.7040, -76.2300, 150.0, 25, "Auxilio y refrigerio"),
            ("fa444444-4444-4444-4444-444444444444", "ee111111-1111-1111-1111-111111111111", "La Oroya - Intersección Central", -11.5170, -75.9050, 120.0, 20, "Control y desvío"),
            ("fa555555-5555-5555-5555-555555555555", "ee111111-1111-1111-1111-111111111111", "Terminal Los Andes - Huancayo", -12.0643, -75.2047, 150.0, 45, "Terminal destino")
        ]
        for p in paradas_data:
            await db.execute(text("""
                INSERT INTO paradas_autorizadas (id_parada, id_ruta, nombre_parada, lat, lng, geom_punto, radio_tolerancia_metros, tiempo_maximo_minutos, tipo_parada)
                VALUES (:id, :rid, :nom, :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), :rad, :tmax, :tipo)
                ON CONFLICT (id_parada) DO NOTHING;
            """), {"id": p[0], "rid": p[1], "nom": p[2], "lat": p[3], "lng": p[4], "rad": p[5], "tmax": p[6], "tipo": p[7]})
        await db.commit()

        # 7. Talleres Mecánicos
        talleres_data = [
            ("fb111111-1111-1111-1111-111111111111", "Taller Central Ate — Lima", "Km 12 Carretera Central", "Electrónica CAN Bus · Overhaul Motor", "4 de 6 bahías", 12.0, 25, -12.024, -76.920),
            ("fb222222-2222-2222-2222-222222222222", "Taller Autorizado San Mateo", "Km 94 Carretera Central", "Frenos · Suspensión · Rodamientos", "2 de 3 bahías", 28.4, 34, -11.704, -76.230),
            ("fb333333-3333-3333-3333-333333333333", "Taller Maestranza La Oroya", "Km 175 Carretera Central", "Neumática · Calibración Inyectores", "3 de 4 bahías", 45.0, 50, -11.517, -75.905),
            ("fb444444-4444-4444-4444-444444444444", "Base Operativa Huancayo", "Av. Mariscal Castilla 2400", "Mantenimiento Integral · Rulinas", "5 de 5 bahías", 214.0, 245, -12.0643, -75.2047)
        ]
        for t in talleres_data:
            await db.execute(text("""
                INSERT INTO talleres_mecanicos (id_taller, nombre, ubicacion_km, especialidad, capacidad_bahias, distancia_km, tiempo_llegada_min, lat, lng, geom_ubicacion, activo)
                VALUES (:id, :nom, :ubi, :esp, :cap, :dist, :time, :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), true)
                ON CONFLICT (id_taller) DO NOTHING;
            """), {"id": t[0], "nom": t[1], "ubi": t[2], "esp": t[3], "cap": t[4], "dist": t[5], "time": t[6], "lat": t[7], "lng": t[8]})
        await db.commit()

        # 8. Modelos Predictivos
        # El registro de modelos se alimenta únicamente con versiones entrenadas por app/ml/train.py
        modelos_data = []
        for m in modelos_data:
            await db.execute(text("""
                INSERT INTO modelos_predictivos (id_modelo, version, algoritmo, recall, precision_score, f1_score, auc_roc, estado, hiperparametros, matriz_confusion)
                VALUES (:id, :ver, :alg, :rec, :prec, :f1, :auc, :est, :hip, :mat)
                ON CONFLICT (version) DO UPDATE
                SET estado = EXCLUDED.estado, recall = EXCLUDED.recall, precision_score = EXCLUDED.precision_score;
            """), {"id": m[0], "ver": m[1], "alg": m[2], "rec": m[3], "prec": m[4], "f1": m[5], "auc": m[6], "est": m[7], "hip": m[8], "mat": m[9]})
        await db.commit()

        # 9. Viajes
        now = datetime.now(timezone.utc)
        viajes_data = [
            ("11111111-2222-3333-4444-555555555551", "ba111111-1111-1111-1111-111111111111", "cc333333-3333-3333-3333-333333333333", "ee111111-1111-1111-1111-111111111111", now - timedelta(hours=4), None, 98150.0, None, "EN_CURSO"),
            ("11111111-2222-3333-4444-555555555552", "ba333333-3333-3333-3333-333333333333", "cc222222-2222-2222-2222-222222222222", "ee111111-1111-1111-1111-111111111111", now - timedelta(hours=6), None, 84800.0, None, "EN_CURSO"),
            ("11111111-2222-3333-4444-555555555553", "ba222222-2222-2222-2222-222222222222", "cc111111-1111-1111-1111-111111111111", "ee111111-1111-1111-1111-111111111111", now - timedelta(days=2), now - timedelta(days=2, hours=-7), 141995.0, 142300.0, "FINALIZADO"),
            ("11111111-2222-3333-4444-555555555554", "ba555555-5555-5555-5555-555555555555", "cc111111-1111-1111-1111-111111111111", "ee111111-1111-1111-1111-111111111111", now - timedelta(hours=3), None, 32500.0, None, "EN_CURSO")
        ]
        for v in viajes_data:
            await db.execute(text("""
                INSERT INTO viajes (id_viaje, id_unidad, id_conductor, id_ruta, fecha_inicio, fecha_fin, kilometraje_inicial, kilometraje_final, estado)
                VALUES (:id, :uid, :cid, :rid, :ini, :fin, :kmi, :kmf, :est)
                ON CONFLICT (id_viaje) DO NOTHING;
            """), {"id": v[0], "uid": v[1], "cid": v[2], "rid": v[3], "ini": v[4], "fin": v[5], "kmi": v[6], "kmf": v[7], "est": v[8]})
        await db.commit()

        # 10. Alertas Predictivas
        shap_d4f = json.dumps([
            {"nombre": "Vibración RMS eje Y", "valor": "+0.41", "unidad": "g"},
            {"nombre": "Temperatura rodamiento", "valor": "+0.32", "unidad": "°C"},
            {"nombre": "Presión diferencial", "valor": "-0.08", "unidad": "bar"}
        ])
        shap_c2m = json.dumps([
            {"nombre": "Temperatura transmisión", "valor": "+0.28", "unidad": "°C"},
            {"nombre": "Presión circuito retardador", "valor": "-0.19", "unidad": "psi"},
            {"nombre": "Gradiente térmico bajada", "valor": "+0.15", "unidad": "°C/min"}
        ])

        alertas_data = [
            ("ab111111-1111-1111-1111-111111111111", "ALR-2026-09-0418", "D4F-302", "ba111111-1111-1111-1111-111111111111", "Rodamiento de masa posterior izquierdo", "CRITICA", 0.88, 6.2, "Degradación acústica acelerada y micro-vibración en pista de rodadura externa", "El modelo Random Survival Forest pronostica fallo por fatiga en rodamientos con 88% de confianza. Se requiere auxilio mecánico preventivo antes del paso por Ticlio.", shap_d4f, -11.85, -76.45, "km 132, San Mateo — Ticlio", now - timedelta(hours=2), "ACTIVA"),
            ("ab222222-2222-2222-2222-222222222222", "ALR-2026-09-0417", "C2M-455", "ba333333-3333-3333-3333-333333333333", "Retardador hidráulico Voith", "MEDIA", 0.64, 28.5, "Incremento anómalo en temperatura de aceite de transmisión en gradiente negativo", "Pérdida paulatina de eficiencia de enfriamiento en intercambiador de calor.", shap_c2m, -11.65, -76.25, "km 118, Casapalca", now - timedelta(hours=5), "ACTIVA"),
            ("ab333333-3333-3333-3333-333333333333", "ALR-2026-09-0416", "M6N-208", "ba222222-2222-2222-2222-222222222222", "Circuito de Inyección Common Rail", "BAJA", 0.42, 64.0, "Desbalance leve de caudal en inyector N.° 4 detectado por firma acústica CAN", "Desviación de corrección de inyección dentro del umbral admisible preliminar.", "[]", -11.95, -76.60, "km 45, Chosica", now - timedelta(days=1), "EN_ATENCION")
        ]
        for a in alertas_data:
            await db.execute(text("""
                INSERT INTO alertas_predictivas (
                    id_alerta, codigo_alerta, placa, id_unidad, subsistema, severidad,
                    probabilidad_falla, rul_horas, descripcion, diagnostico_explicativo,
                    top_variables_shap, lat, lng, geom_ubicacion, ubicacion_texto, fecha_deteccion, estado
                ) VALUES (
                    :id, :cod, :placa, :uid, :sub, :sev,
                    :prob, :rul, :desc, :diag,
                    :shap, :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), :ubi, :fecha, :est
                )
                ON CONFLICT (codigo_alerta) DO NOTHING;
            """), {
                "id": a[0], "cod": a[1], "placa": a[2], "uid": a[3], "sub": a[4], "sev": a[5],
                "prob": a[6], "rul": a[7], "desc": a[8], "diag": a[9], "shap": a[10],
                "lat": a[11], "lng": a[12], "ubi": a[13], "fecha": a[14], "est": a[15]
            })
        await db.commit()

        # 11. Eventos de Paradas No Planificadas (Multiple with dates for date filter)
        paradas_np_data = [
            ("22222222-3333-4444-5555-666666666661", "PNP-2026-09-0081", "11111111-2222-3333-4444-555555555551", "D4F-302", now - timedelta(hours=2, minutes=15), 42, "km 132, San Mateo — Ticlio", -11.85, -76.45, "Falla mecánica", "Alza brusca de temperatura en el compartimiento de alternador y vibración intensa.", "Pendiente", True, None, None, None),
            ("22222222-3333-4444-5555-666666666662", "PNP-2026-09-0078", "11111111-2222-3333-4444-555555555552", "C2M-455", now - timedelta(days=1, hours=3), 18, "km 184, Curva Paccha", -11.60, -76.10, "Cierre de vía temporal", "Interrupción por trabajos de mantenimiento en la calzada de Provías Nacional.", "Justificada", True, "22222222-2222-2222-2222-222222222222", now - timedelta(days=1, hours=2), "Se confirmó derrumbe leve con comunicado Provías."),
            ("22222222-3333-4444-5555-666666666663", "PNP-2026-09-0075", "11111111-2222-3333-4444-555555555553", "B8K-119", now - timedelta(days=3, hours=5), 35, "km 64, Chosica", -11.94, -76.70, "Detención no justificada", "Comercio informal y ascenso de pasajeros sin boleto.", "Injustificada", True, "22222222-2222-2222-2222-222222222222", now - timedelta(days=3, hours=4), "Infracción a RN-FISC-001. Se emite acta de sanción."),
            ("22222222-3333-4444-5555-666666666664", "PNP-2026-09-0072", "11111111-2222-3333-4444-555555555554", "T3V-901", now - timedelta(days=7, hours=2), 12, "km 96, Matucana", -11.75, -76.30, "Control Policial / SUTRAN", "Operativo rutinario de fiscalización de pesos y medidas.", "Justificada", False, "22222222-2222-2222-2222-222222222222", now - timedelta(days=7, hours=1), "Acta policial verificada conforme."),
            ("22222222-3333-4444-5555-666666666665", "PNP-2026-09-0069", "11111111-2222-3333-4444-555555555551", "D4F-302", now - timedelta(days=15, hours=8), 22, "km 176, La Oroya", -11.52, -75.89, "Emergencia médica pasajero", "Descompensación por mal de altura (soroche) de pasajero de tercera edad.", "Justificada", True, "22222222-2222-2222-2222-222222222222", now - timedelta(days=15, hours=7), "Atención médica en posta de salud La Oroya confirmada.")
        ]
        for p in paradas_np_data:
            await db.execute(text("""
                INSERT INTO eventos_paradas_no_planificadas (
                    id_evento, codigo_evento, id_viaje, placa, fecha_hora, duracion_minutos,
                    ubicacion, lat, lng, geom_ubicacion, motivo, justificacion_conductor,
                    estado_validacion, audio_alerta_emitida, id_supervisor_validador,
                    fecha_dictamen, justificacion_dictamen
                ) VALUES (
                    :id, :cod, :vid, :placa, :fecha, :dur,
                    :ubi, :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), :motivo, :just_cond,
                    :est, :audio, :sup, :fdict, :jdict
                )
                ON CONFLICT (codigo_evento) DO NOTHING;
            """), {
                "id": p[0], "cod": p[1], "vid": p[2], "placa": p[3], "fecha": p[4], "dur": p[5],
                "ubi": p[6], "lat": p[7], "lng": p[8], "motivo": p[9], "just_cond": p[10],
                "est": p[11], "audio": p[12], "sup": p[13], "fdict": p[14], "jdict": p[15]
            })
        await db.commit()

        # 12. Auxilio Mecánico
        auxilios_data = [
            ("33333333-4444-5555-6666-777777777771", "SAX-2026-0212", "D4F-302", "ba111111-1111-1111-1111-111111111111", "Degradación dinámica / rodamientos", "km 132, San Mateo — Ticlio", 0.88, 6.2, "fb222222-2222-2222-2222-222222222222", "Taller Autorizado San Mateo", "Asignado", now - timedelta(hours=2)),
            ("33333333-4444-5555-6666-777777777772", "SAX-2026-0209", "B8K-119", "ba444444-4444-4444-4444-444444444444", "Pérdida de refrigerante por manguera superior", "km 176, La Oroya", 0.94, 1.5, "fb333333-3333-3333-3333-333333333333", "Taller Maestranza La Oroya", "Concluido", now - timedelta(days=2)),
            ("33333333-4444-5555-6666-777777777773", "SAX-2026-0205", "C2M-455", "ba333333-3333-3333-3333-333333333333", "Sobrecalentamiento en retardador Voith", "km 118, Casapalca", 0.72, 8.0, "fb222222-2222-2222-2222-222222222222", "Taller Autorizado San Mateo", "Concluido", now - timedelta(days=5))
        ]
        for ax in auxilios_data:
            await db.execute(text("""
                INSERT INTO auxilios_mecanicos (
                    id_auxilio, codigo_sax, placa, id_unidad, incidente, ubicacion_texto,
                    probabilidad_falla, rul_horas, id_taller_asignado, nombre_taller_asignado,
                    estado, fecha_solicitud
                ) VALUES (
                    :id, :cod, :placa, :uid, :inc, :ubi, :prob, :rul, :tid, :tnom, :est, :fecha
                )
                ON CONFLICT (codigo_sax) DO NOTHING;
            """), {
                "id": ax[0], "cod": ax[1], "placa": ax[2], "uid": ax[3], "inc": ax[4], "ubi": ax[5],
                "prob": ax[6], "rul": ax[7], "tid": ax[8], "tnom": ax[9], "est": ax[10], "fecha": ax[11]
            })
        await db.commit()

        # 13. Órdenes de Trabajo (spanning across dates with items)
        ordenes_data = [
            ("ac111111-1111-1111-1111-111111111111", "OT-2026-0347", "D4F-302", "ba111111-1111-1111-1111-111111111111", "ab111111-1111-1111-1111-111111111111", "fb222222-2222-2222-2222-222222222222", now - timedelta(hours=3), None, "Predictivo", "Transmisión y Rodamientos", "Holgura axial y pérdida de lubricación identificada por alerta telemática ALR-2026-09-0418", "Alta", "En taller", "Carlos Aliaga", "Taller Autorizado San Mateo", "Holgura axial de 0,8 mm en rodamiento de masa posterior izquierda con picaduras en pista exterior.", "Verdadero positivo", 1035.00, 247.50, 4.5),
            ("ac222222-2222-2222-2222-222222222222", "OT-2026-0346", "B8K-119", "ba444444-4444-4444-4444-444444444444", None, "fb333333-3333-3333-3333-333333333333", now - timedelta(days=2), now - timedelta(days=2, hours=-5), "Correctivo", "Sistema de Refrigeración", "Fuga masiva de refrigerante por manguera superior de culata rota.", "Crítica", "Cerrada", "Raúl Fernández", "Taller Maestranza La Oroya", "Manguera fisurada por fatiga térmica y envejecimiento de polímero.", "Verdadero positivo", 450.00, 180.00, 5.0),
            ("ac333333-3333-3333-3333-333333333333", "OT-2026-0345", "M6N-208", "ba222222-2222-2222-2222-222222222222", None, "fb444444-4444-4444-4444-444444444444", now - timedelta(days=6), now - timedelta(days=6, hours=-3), "Preventivo", "Motor / Lubricación", "Mantenimiento periódico programado de 140 000 km según protocolo Scania.", "Media", "Cerrada", "Julio Quispe", "Base Operativa Huancayo", "Cambio integral de filtros de aceite, combustible y secador de aire completado con éxito.", "Verdadero positivo", 820.00, 250.00, 3.0),
            ("ac444444-4444-4444-4444-444444444444", "OT-2026-0344", "C2M-455", "ba333333-3333-3333-3333-333333333333", "ab222222-2222-2222-2222-222222222222", "fb222222-2222-2222-2222-222222222222", now - timedelta(days=12), now - timedelta(days=12, hours=-4), "Predictivo", "Retardador hidráulico Voith", "Calentamiento anómalo en bajadas pronunciadas reportado por modelo ML.", "Alta", "Cerrada", "Carlos Aliaga", "Taller Autorizado San Mateo", "Filtro de aceite de retardador colmatado por barnices. Válvula solenoide calibrada.", "Verdadero positivo", 620.00, 190.00, 4.0),
            ("ac555555-5555-5555-5555-555555555555", "OT-2026-0343", "T3V-901", "ba555555-5555-5555-5555-555555555555", None, "fb111111-1111-1111-1111-111111111111", now - timedelta(days=20), now - timedelta(days=20, hours=-2), "Preventivo", "Sistema de Frenos EBS", "Calibración de pastillas y prueba de dinamómetro.", "Baja", "Cerrada", "Andrés Paucar", "Taller Central Ate — Lima", "Pastillas al 75% de vida útil restante. Calibración neumática de moduladores conforme.", "Verdadero positivo", 150.00, 120.00, 2.0)
        ]

        for ot in ordenes_data:
            await db.execute(text("""
                INSERT INTO ordenes_trabajo (
                    id_orden, numero_ot, placa, id_unidad, id_alerta, id_taller,
                    fecha_creacion, fecha_cierre, tipo_mantenimiento, sistema_afectado,
                    descripcion_falla, prioridad, estado, tecnico_asignado, taller_asignado,
                    diagnostico_real, calificacion_predictiva, costo_repuestos_pen, costo_mano_obra_pen,
                    horas_inactividad
                ) VALUES (
                    :id, :num, :placa, :uid, :aid, :tid,
                    :fcrea, :fcier, :tipo, :sis,
                    :desc, :prio, :est, :tec, :taller,
                    :diag, :calif, :crep, :cmo, :hina
                )
                ON CONFLICT (numero_ot) DO NOTHING;
            """), {
                "id": ot[0], "num": ot[1], "placa": ot[2], "uid": ot[3], "aid": ot[4], "tid": ot[5],
                "fcrea": ot[6], "fcier": ot[7], "tipo": ot[8], "sis": ot[9], "desc": ot[10],
                "prio": ot[11], "est": ot[12], "tec": ot[13], "taller": ot[14], "diag": ot[15],
                "calif": ot[16], "crep": ot[17], "cmo": ot[18], "hina": ot[19]
            })
        await db.commit()

        # 14. Items de Trabajo
        items_data = [
            ("ad111111-1111-1111-1111-111111111111", "ac111111-1111-1111-1111-111111111111", "Rodamiento de masa posterior 6312-2RS", "Repuesto", 2.0, 380.0, 760.0),
            ("ad222222-2222-2222-2222-222222222222", "ac111111-1111-1111-1111-111111111111", "Retén de masa posterior", "Repuesto", 2.0, 65.0, 130.0),
            ("ad333333-3333-3333-3333-333333333333", "ac111111-1111-1111-1111-111111111111", "Manguera de culata superior", "Repuesto", 1.0, 145.0, 145.0),
            ("ad444444-4444-4444-4444-444444444444", "ac111111-1111-1111-1111-111111111111", "Mano de obra técnica especializada", "Mano de obra", 5.5, 45.0, 247.5),
            ("ad555555-5555-5555-5555-555555555555", "ac222222-2222-2222-2222-222222222222", "Manguera reforzada de radiador EPDM", "Repuesto", 1.0, 290.0, 290.0),
            ("ad666666-6666-6666-6666-666666666666", "ac222222-2222-2222-2222-222222222222", "Refrigerante 50/50 OAT (galón)", "Insumo", 2.0, 80.0, 160.0),
            ("ad777777-7777-7777-7777-777777777777", "ac222222-2222-2222-2222-222222222222", "Mano de obra mecánico de turno", "Mano de obra", 4.0, 45.0, 180.0)
        ]
        for it in items_data:
            await db.execute(text("""
                INSERT INTO items_trabajo (id_item, id_orden, descripcion, tipo_item, cantidad, precio_unitario_pen, subtotal_pen)
                VALUES (:id, :oid, :desc, :tipo, :qty, :pu, :sub)
                ON CONFLICT (id_item) DO NOTHING;
            """), {"id": it[0], "oid": it[1], "desc": it[2], "tipo": it[3], "qty": it[4], "pu": it[5], "sub": it[6]})
        await db.commit()

        # 15. Telemetría CAN-bus (Rich series across time for IoT & Export)
        print("Generating realistic CAN-bus telemetry points...")
        pts = [
            (-11.9990, -77.0490, 45.0, 1150, 82.0, 48.0, 95.0, 1.10),
            (-11.9355, -76.7025, 62.0, 1280, 84.5, 47.5, 91.0, 1.25),
            (-11.8500, -76.4500, 78.4, 1420, 92.1, 46.0, 86.0, 2.85),
            (-11.7870, -76.3420, 52.0, 1220, 87.0, 47.0, 82.0, 1.40),
            (-11.7040, -76.2300, 35.0, 1100, 89.2, 45.5, 78.0, 1.65),
            (-11.6500, -76.2500, 55.0, 1300, 86.5, 46.2, 75.0, 1.45),
            (-11.5860, -76.0520, 40.0, 1380, 91.0, 44.8, 71.0, 2.10),
            (-11.5170, -75.9050, 68.0, 1410, 85.0, 48.0, 68.0, 1.30),
            (-11.7720, -75.4770, 82.0, 1480, 86.0, 48.5, 62.0, 1.20),
            (-12.0643, -75.2047, 0.0, 0, 24.0, 0.0, 58.0, 0.0)
        ]

        # Generate telemetry for D4F-302 over past 24 hours
        dev_id = "dd111111-1111-1111-1111-111111111111"
        for i, pt in enumerate(pts):
            t_sample = now - timedelta(hours=len(pts) - i)
            await db.execute(text("""
                INSERT INTO telemetria_can_bus (
                    id_dispositivo, fecha_hora, velocidad_kmh, rpm,
                    temperatura_motor_c, presion_aceite_psi, nivel_combustible_pct,
                    vibracion_rms_g, lat, lng, geom_posicion, offline_sync
                ) VALUES (
                    :did, :fecha, :vel, :rpm,
                    :temp, :pres, :comb,
                    :vib, :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), false
                );
            """), {
                "did": dev_id, "fecha": t_sample, "vel": pt[2], "rpm": pt[3],
                "temp": pt[4], "pres": pt[5], "comb": pt[6], "vib": pt[7],
                "lat": pt[0], "lng": pt[1]
            })

        # Generate telemetry for C2M-455
        dev_c2m = "dd333333-3333-3333-3333-333333333333"
        for i, pt in enumerate(pts[:6]):
            t_sample = now - timedelta(hours=6 - i)
            await db.execute(text("""
                INSERT INTO telemetria_can_bus (
                    id_dispositivo, fecha_hora, velocidad_kmh, rpm,
                    temperatura_motor_c, presion_aceite_psi, nivel_combustible_pct,
                    vibracion_rms_g, lat, lng, geom_posicion, offline_sync
                ) VALUES (
                    :did, :fecha, :vel, :rpm,
                    :temp, :pres, :comb,
                    :vib, :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), false
                );
            """), {
                "did": dev_c2m, "fecha": t_sample, "vel": pt[2] * 0.9, "rpm": pt[3],
                "temp": pt[4] - 2, "pres": pt[5], "comb": pt[6], "vib": pt[7] * 0.7,
                "lat": pt[0] + 0.005, "lng": pt[1] + 0.005
            })

        await db.commit()
        print("Inserted historical telemetry rows.")

        print("=== DATABASE SEEDING COMPLETED WITH 100% OPERATIONAL FIDELITY ===")

if __name__ == '__main__':
    asyncio.run(seed())
