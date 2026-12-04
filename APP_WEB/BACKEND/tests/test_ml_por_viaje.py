"""Verifica que el modelo por viaje reproduce los resultados reportados en la tesis."""
from app.ml.por_viaje.entrenar_por_viaje import entrenar


def test_modelo_por_viaje_reproduce_tesis():
    m = entrenar()
    assert m["viajes"] == 200 and m["viajes_positivos"] == 78
    assert m["umbral"] == 0.16
    assert m["sensibilidad"] == 1.0
    assert m["matriz_confusion"] == {"VN": 38, "FP": 84, "FN": 0, "VP": 78}
    assert abs(m["auc"] - 0.685) < 0.001
