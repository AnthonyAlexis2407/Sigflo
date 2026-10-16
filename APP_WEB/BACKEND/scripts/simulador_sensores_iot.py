"""
SIGFLO - Simulador de Transmisión de Sensores IoT y Generador de Dataset
Permite emular hardware telemático y generar datasets sintéticos etiquetados para ML.
"""

import sys
import time
import math
import random
import json
import urllib.request
import urllib.error
from datetime import datetime, timedelta
import pandas as pd
import numpy as np
import os

API_BASE = "http://127.0.0.1:8000/api/v1/telemetria/ingesta"

WAYPOINTS = [
    {"nombre": "Terminal Plaza Norte", "lat": -11.9990, "lng": -77.0490, "vel": 45.0, "temp": 82.0, "vib": 0.8},
    {"nombre": "Chosica (km 38)", "lat": -11.9360, "lng": -76.6980, "vel": 55.0, "temp": 86.0, "vib": 1.1},
    {"nombre": "Matucana (km 74)", "lat": -11.8440, "lng": -76.3880, "vel": 62.0, "temp": 89.0, "vib": 1.4},
    {"nombre": "San Mateo (km 94)", "lat": -11.7580, "lng": -76.2990, "vel": 58.0, "temp": 91.5, "vib": 1.8},
    {"nombre": "Ticlio (km 132)", "lat": -11.5970, "lng": -76.1950, "vel": 42.0, "temp": 95.0, "vib": 2.2},
    {"nombre": "La Oroya (km 174)", "lat": -11.5170, "lng": -75.9050, "vel": 60.0, "temp": 90.0, "vib": 1.5},
    {"nombre": "Jauja (km 247)", "lat": -11.7760, "lng": -75.4980, "vel": 68.0, "temp": 87.5, "vib": 1.3},
    {"nombre": "Huancayo (km 298)", "lat": -12.0680, "lng": -75.2100, "vel": 35.0, "temp": 85.0, "vib": 0.9},
]

def enviar_lectura_sensor(placa="D4F-302", mac="24:6F:28:A1:3B:10", lat=-11.85, lng=-75.45, 
                          velocidad_kmh=68.0, rpm=1450, temperatura_motor_c=88.5, 
                          presion_aceite_psi=45.0, vibracion_rms_g=1.35, 
                          nivel_combustible_pct=78.0, offline_sync=False):
    payload = {
        "mac_address": mac, "placa": placa, "lat": lat, "lng": lng,
        "velocidad_kmh": velocidad_kmh, "rpm": rpm, "temperatura_motor_c": temperatura_motor_c,
        "presion_aceite_psi": presion_aceite_psi, "vibracion_rms_g": vibracion_rms_g,
        "nivel_combustible_pct": nivel_combustible_pct, "offline_sync": offline_sync
    }
    try:
        t0 = time.time()
        req_data = json.dumps(payload).encode('utf-8')
        req = urllib.request.Request(API_BASE, data=req_data, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=5) as response:
            dt = (time.time() - t0) * 1000
            data = json.loads(response.read().decode('utf-8'))
            print(f"[{datetime.now().strftime('%H:%M:%S')}] [OK] {placa} -> {data.get('mensaje')} ({dt:.1f}ms) | Temp: {temperatura_motor_c:.1f}C, Vib: {vibracion_rms_g:.2f}g")
            return True, data
    except urllib.error.HTTPError as e:
        print(f"[{datetime.now().strftime('%H:%M:%S')}] [ERR] Error HTTP {e.code}: {e.read().decode('utf-8')}")
        return False, None
    except Exception as e:
        print(f"[{datetime.now().strftime('%H:%M:%S')}] [WARN] Conexion rechazada: {e}")
        return False, None

def simular_recorrido_completo(placa="D4F-302", intervalo_seg=2.0, inducir_falla=False):
    for i, wp in enumerate(WAYPOINTS):
        temp, vib, vel = wp["temp"], wp["vib"], wp["vel"]
        if inducir_falla and i in (3, 4):
            temp += 15.0
            vib += 3.5
            print(f"⚠️ [ANOMALÍA INDUCIDA]: Temp {temp}°C, Vib {vib}g")
        enviar_lectura_sensor(
            placa=placa, lat=wp["lat"], lng=wp["lng"], velocidad_kmh=vel,
            rpm=int(vel * 22) + random.randint(50, 150),
            temperatura_motor_c=temp, presion_aceite_psi=42.0 - (temp - 80) * 0.3,
            vibracion_rms_g=vib, nivel_combustible_pct=round(85.0 - i * 3.5, 1)
        )
        time.sleep(intervalo_seg)

def _perfil_ruta(km):
    """Interpola los valores de referencia del tramo según el kilómetro recorrido (PE-22)."""
    kms = [0, 38, 74, 94, 132, 174, 247, 298]
    def it(campo):
        return float(np.interp(km, kms, [w[campo] for w in WAYPOINTS]))
    return {c: it(c) for c in ("lat", "lng", "vel", "temp", "vib")}


def _lectura(rng, km, off_temp, off_vib):
    ref = _perfil_ruta(km)
    vel = max(8.0, ref["vel"] + rng.normal(0, 4.0))
    temp = ref["temp"] + off_temp + rng.normal(0, 1.0)
    vib = abs(ref["vib"] + off_vib + rng.normal(0, 0.10))
    pres = 42.0 - 0.3 * (temp - 80) + rng.normal(0, 0.8)
    return ref, vel, temp, vib, pres


def _degradar(temp, vib, pres, progreso, mag):
    """Degradación progresiva no lineal: la vibración y la temperatura se aceleran al final."""
    return (temp + mag["temp"] * progreso ** 1.5,
            vib + mag["vib"] * progreso ** 2,
            pres - mag["pres"] * progreso)


def generar_dataset_csv(ruta_salida="dataset_telemetria.csv", n_unidades=10, n_viajes=20,
                        prob_falla=0.25, semilla=42):
    """Genera un dataset etiquetado: 1 lectura por minuto por la ruta Lima-Huancayo.
    El 25 % de los viajes desarrolla una degradación progresiva que termina en falla;
    falla_proxima = 1 en los 30 minutos previos a la falla."""
    print("Generando dataset etiquetado de telemetría...")
    rng = np.random.default_rng(semilla)
    fecha_base = datetime(2026, 3, 2, 6, 0, 0)  # periodo de estudio: marzo-noviembre 2026
    datos = []
    for u in range(1, n_unidades + 1):
        placa = f"U{u:02d}-000"
        off_temp, off_vib = rng.normal(0, 1.5), rng.normal(0, 0.08)  # estado propio de cada unidad
        for v in range(1, n_viajes + 1):
            id_viaje = f"V{u:02d}{v:03d}"
            inicio = fecha_base + timedelta(days=v, minutes=15 * u)
            tiene_falla = rng.random() < prob_falla
            t_falla = int(rng.integers(120, 320)) if tiene_falla else None
            t_inicio_deg = t_falla - int(rng.integers(40, 120)) if tiene_falla else None
            mag = {"temp": rng.uniform(12, 22), "vib": rng.uniform(2.0, 3.5), "pres": rng.uniform(6, 14)}
            km, m = 0.0, 0
            while km < 298:
                ref, vel, temp, vib, pres = _lectura(rng, km, off_temp, off_vib)
                en_deg, minutos_a_falla, falla_proxima = 0, np.nan, 0
                if tiene_falla and m >= t_inicio_deg:
                    progreso = (m - t_inicio_deg) / (t_falla - t_inicio_deg)
                    temp, vib, pres = _degradar(temp, vib, pres, progreso, mag)
                    en_deg, minutos_a_falla = 1, t_falla - m
                    falla_proxima = int(minutos_a_falla <= 30)
                datos.append({
                    "id_viaje": id_viaje, "placa": placa,
                    "fecha_hora": (inicio + timedelta(minutes=m)).strftime("%Y-%m-%d %H:%M:%S"),
                    "km": round(km, 2), "lat": round(ref["lat"], 5), "lng": round(ref["lng"], 5),
                    "velocidad_kmh": round(vel, 1), "rpm": int(vel * 22 + rng.integers(50, 151)),
                    "temperatura_motor_c": round(temp, 2), "presion_aceite_psi": round(pres, 2),
                    "vibracion_rms_g": round(vib, 3),
                    "nivel_combustible_pct": round(max(5.0, 90 - km * 0.2), 1),
                    "en_degradacion": en_deg, "falla_proxima": falla_proxima, "minutos_a_falla": minutos_a_falla,
                })
                if tiene_falla and m >= t_falla:
                    break  # la unidad queda inmovilizada
                km += vel / 60.0
                m += 1
    df = pd.DataFrame(datos)
    df.to_csv(ruta_salida, index=False)
    viajes_falla = int(df.groupby("id_viaje")["en_degradacion"].max().sum())
    print(f"Dataset generado en: {ruta_salida} | {len(df)} lecturas | {df['id_viaje'].nunique()} viajes | "
          f"{viajes_falla} viajes con falla | {int(df['falla_proxima'].sum())} lecturas de prefalla")


def simular_viaje_en_vivo(placa="D4F-302", intervalo_seg=0.5, inducir_falla=True, semilla=7):
    """Envía al API un tramo de 60 lecturas (1 por minuto simulado) con degradación progresiva,
    para que el modelo disponga de la ventana de 10 lecturas que requiere."""
    rng = np.random.default_rng(semilla)
    mag = {"temp": 18.0, "vib": 3.0, "pres": 10.0}
    km = 60.0
    for m in range(60):
        ref, vel, temp, vib, pres = _lectura(rng, km, 0.0, 0.0)
        if inducir_falla and m >= 10:
            temp, vib, pres = _degradar(temp, vib, pres, (m - 10) / 50, mag)
        enviar_lectura_sensor(placa=placa, lat=ref["lat"], lng=ref["lng"], velocidad_kmh=round(vel, 1),
                              rpm=int(vel * 22 + rng.integers(50, 151)), temperatura_motor_c=round(temp, 2),
                              presion_aceite_psi=round(pres, 2), vibracion_rms_g=round(vib, 3),
                              nivel_combustible_pct=round(max(5.0, 90 - km * 0.2), 1))
        km += vel / 60.0
        time.sleep(intervalo_seg)

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--dataset":
        generar_dataset_csv(os.path.join(os.path.dirname(__file__), "dataset_telemetria.csv"))
    elif len(sys.argv) > 1 and sys.argv[1] == "--falla":
        simular_viaje_en_vivo(inducir_falla=True)
    elif len(sys.argv) > 1 and sys.argv[1] == "--normal-vivo":
        simular_viaje_en_vivo(inducir_falla=False)
    elif len(sys.argv) > 1 and sys.argv[1] == "--unica":
        enviar_lectura_sensor()
    else:
        print("Modos de uso:")
        print("  python simulador_sensores_iot.py --unica    (Envía 1 trama puntual)")
        print("  python simulador_sensores_iot.py --falla    (Envía 60 lecturas con degradación progresiva)")
        print("  python simulador_sensores_iot.py --normal-vivo (Envía 60 lecturas sin falla)")
        print("  python simulador_sensores_iot.py --dataset  (Genera CSV para Machine Learning)")
        print("  python simulador_sensores_iot.py            (Ejecuta recorrido normal)")
        print()
        simular_recorrido_completo(inducir_falla=False)
