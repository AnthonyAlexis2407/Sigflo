import pandas as pd
import numpy as np

def _calc_slope(x):
    if len(x) < 2:
        return 0.0
    # x es un array 1D
    # Calculamos la pendiente (coeficiente de x) de una regresión lineal simple
    return np.polyfit(np.arange(len(x)), x, 1)[0]

def calcular_features_ventana(df: pd.DataFrame, window_size: int = 10, agrupador: str = None) -> pd.DataFrame:
    """
    Calcula features sobre una ventana deslizante (media, max, desv, pendiente)
    para las variables de telemetría.
    
    Args:
        df: DataFrame con las lecturas (debe estar ordenado cronológicamente).
        window_size: Tamaño de la ventana deslizante.
        agrupador: Columna por la cual agrupar (ej. 'id_viaje' o 'placa'). 
                   Si es None, asume que df ya corresponde a una sola entidad/viaje.
    """
    df = df.copy()
    
    if 'fecha_hora' in df.columns:
        df['fecha_hora'] = pd.to_datetime(df['fecha_hora'])
        if agrupador:
            df = df.sort_values([agrupador, 'fecha_hora'])
        else:
            df = df.sort_values('fecha_hora')
            
    cols_objetivo = ['temperatura_motor_c', 'vibracion_rms_g', 'presion_aceite_psi']
    
    def apply_features(grupo):
        res = grupo.copy()
        for col in cols_objetivo:
            if col not in res.columns:
                continue
            
            roll = res[col].rolling(window=window_size, min_periods=1)
            roll_min2 = res[col].rolling(window=window_size, min_periods=2)
            
            res[f'{col}_mean'] = roll.mean()
            res[f'{col}_max'] = roll.max()
            res[f'{col}_std'] = roll.std().fillna(0)
            res[f'{col}_slope'] = roll_min2.apply(_calc_slope, raw=True).fillna(0)
            
        return res

    if agrupador and agrupador in df.columns:
        # Para evitar problemas con groupby en pandas 2.0
        result_dfs = []
        for name, group in df.groupby(agrupador):
            res = apply_features(group)
            if agrupador not in res.columns:
                res[agrupador] = name
            result_dfs.append(res)
        df_feats = pd.concat(result_dfs, ignore_index=True)
    else:
        df_feats = apply_features(df)
        
    # Variables crudas adicionales que se conservan si existen
    if 'velocidad_kmh' in df_feats.columns:
        pass # se conservan automáticamente
        
    return df_feats
