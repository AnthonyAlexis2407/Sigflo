import asyncio
import asyncpg

sql_bridges = """
-- 1. Bridge para sp_calcular_kpis_mantenimiento
CREATE OR REPLACE FUNCTION fn_calcular_kpis_mantenimiento(
    p_fecha_inicio TIMESTAMPTZ DEFAULT NULL,
    p_fecha_fin TIMESTAMPTZ DEFAULT NULL
)
RETURNS TABLE (
    disponibilidad_pct NUMERIC,
    mtbf_horas NUMERIC,
    mttr_horas NUMERIC,
    cpk_pen_km NUMERIC,
    total_flota INTEGER,
    unidades_operativas INTEGER,
    kilometros_totales NUMERIC,
    costo_total_mantenimiento NUMERIC
) AS $$
DECLARE
    v_disp NUMERIC;
    v_mtbf NUMERIC;
    v_mttr NUMERIC;
    v_cpk NUMERIC;
    v_flota INTEGER;
    v_operativas INTEGER;
    v_km NUMERIC;
    v_costo NUMERIC;
BEGIN
    CALL sp_calcular_kpis_mantenimiento(
        p_fecha_inicio, p_fecha_fin,
        v_disp, v_mtbf, v_mttr, v_cpk, v_flota, v_operativas, v_km, v_costo
    );
    RETURN QUERY SELECT v_disp, v_mtbf, v_mttr, v_cpk, v_flota, v_operativas, v_km, v_costo;
END;
$$ LANGUAGE plpgsql;

-- 2. Bridge para sp_cerrar_orden_trabajo
CREATE OR REPLACE FUNCTION fn_cerrar_orden_trabajo(
    p_id_orden UUID,
    p_calificacion VARCHAR,
    p_diagnostico_real TEXT,
    p_costo_mano_obra NUMERIC,
    p_horas_inactividad NUMERIC,
    p_usuario VARCHAR
)
RETURNS TABLE (
    exito BOOLEAN,
    costo_total NUMERIC,
    mensaje VARCHAR
) AS $$
DECLARE
    v_exito BOOLEAN;
    v_costo NUMERIC;
    v_msg VARCHAR;
BEGIN
    CALL sp_cerrar_orden_trabajo(
        p_id_orden, p_calificacion, p_diagnostico_real,
        p_costo_mano_obra, p_horas_inactividad, p_usuario,
        v_exito, v_costo, v_msg
    );
    RETURN QUERY SELECT v_exito, v_costo, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 3. Bridge para sp_generar_orden_desde_alerta
CREATE OR REPLACE FUNCTION fn_generar_orden_desde_alerta(
    p_id_alerta UUID,
    p_id_taller UUID,
    p_tecnico VARCHAR,
    p_usuario_creador VARCHAR
)
RETURNS TABLE (
    id_orden UUID,
    numero_ot VARCHAR,
    mensaje VARCHAR
) AS $$
DECLARE
    v_id UUID;
    v_num VARCHAR;
    v_msg VARCHAR;
BEGIN
    CALL sp_generar_orden_desde_alerta(
        p_id_alerta, p_id_taller, p_tecnico, p_usuario_creador,
        v_id, v_num, v_msg
    );
    RETURN QUERY SELECT v_id, v_num, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 4. Bridge para sp_dictaminar_parada_no_planificada
CREATE OR REPLACE FUNCTION fn_dictaminar_parada_no_planificada(
    p_id_evento UUID,
    p_id_supervisor UUID,
    p_nuevo_estado VARCHAR,
    p_justificacion_dictamen TEXT
)
RETURNS TABLE (
    exito BOOLEAN,
    mensaje VARCHAR
) AS $$
DECLARE
    v_exito BOOLEAN;
    v_msg VARCHAR;
BEGIN
    CALL sp_dictaminar_parada_no_planificada(
        p_id_evento, p_id_supervisor, p_nuevo_estado, p_justificacion_dictamen,
        v_exito, v_msg
    );
    RETURN QUERY SELECT v_exito, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 5. Bridge para sp_despachar_auxilio_mecanico_cercano
CREATE OR REPLACE FUNCTION fn_despachar_auxilio_mecanico_cercano(
    p_placa VARCHAR,
    p_lat DOUBLE PRECISION,
    p_lng DOUBLE PRECISION,
    p_incidente VARCHAR,
    p_probabilidad NUMERIC,
    p_rul NUMERIC
)
RETURNS TABLE (
    id_auxilio UUID,
    codigo_sax VARCHAR,
    id_taller_asignado UUID,
    nombre_taller VARCHAR,
    distancia_km NUMERIC,
    mensaje VARCHAR
) AS $$
DECLARE
    v_auxilio UUID;
    v_sax VARCHAR;
    v_taller UUID;
    v_nom VARCHAR;
    v_dist NUMERIC;
    v_msg VARCHAR;
BEGIN
    CALL sp_despachar_auxilio_mecanico_cercano(
        p_placa, p_lat, p_lng, p_incidente, p_probabilidad, p_rul,
        v_auxilio, v_sax, v_taller, v_nom, v_dist, v_msg
    );
    RETURN QUERY SELECT v_auxilio, v_sax, v_taller, v_nom, v_dist, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 6. Bridge para sp_vincular_dispositivo_iot
CREATE OR REPLACE FUNCTION fn_vincular_dispositivo_iot(
    p_id_unidad UUID,
    p_id_dispositivo UUID,
    p_usuario_admin VARCHAR
)
RETURNS TABLE (
    exito BOOLEAN,
    mensaje VARCHAR
) AS $$
DECLARE
    v_exito BOOLEAN;
    v_msg VARCHAR;
BEGIN
    CALL sp_vincular_dispositivo_iot(
        p_id_unidad, p_id_dispositivo, p_usuario_admin,
        v_exito, v_msg
    );
    RETURN QUERY SELECT v_exito, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 7. Bridge para sp_desvincular_dispositivo_iot
CREATE OR REPLACE FUNCTION fn_desvincular_dispositivo_iot(
    p_id_unidad UUID,
    p_usuario_admin VARCHAR,
    p_motivo VARCHAR
)
RETURNS TABLE (
    exito BOOLEAN,
    mensaje VARCHAR
) AS $$
DECLARE
    v_exito BOOLEAN;
    v_msg VARCHAR;
BEGIN
    CALL sp_desvincular_dispositivo_iot(
        p_id_unidad, p_usuario_admin, p_motivo,
        v_exito, v_msg
    );
    RETURN QUERY SELECT v_exito, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 8. Bridge para sp_desbloquear_reactivar_usuario
CREATE OR REPLACE FUNCTION fn_desbloquear_reactivar_usuario(
    p_id_usuario UUID,
    p_admin_nombre VARCHAR,
    p_motivo VARCHAR
)
RETURNS TABLE (
    exito BOOLEAN,
    mensaje VARCHAR
) AS $$
DECLARE
    v_exito BOOLEAN;
    v_msg VARCHAR;
BEGIN
    CALL sp_desbloquear_reactivar_usuario(
        p_id_usuario, p_admin_nombre, p_motivo,
        v_exito, v_msg
    );
    RETURN QUERY SELECT v_exito, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 9. Bridge para sp_asignar_conductores_unidad
CREATE OR REPLACE FUNCTION fn_asignar_conductores_unidad(
    p_id_unidad UUID,
    p_id_conductor_titular UUID,
    p_id_conductor_relevo UUID,
    p_usuario_coordinador VARCHAR
)
RETURNS TABLE (
    exito BOOLEAN,
    mensaje VARCHAR
) AS $$
DECLARE
    v_exito BOOLEAN;
    v_msg VARCHAR;
BEGIN
    CALL sp_asignar_conductores_unidad(
        p_id_unidad, p_id_conductor_titular, p_id_conductor_relevo, p_usuario_coordinador,
        v_exito, v_msg
    );
    RETURN QUERY SELECT v_exito, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 10. Bridge para sp_evaluar_parada_cinematica
CREATE OR REPLACE FUNCTION fn_evaluar_parada_cinematica(
    p_id_viaje UUID,
    p_placa VARCHAR,
    p_lat DOUBLE PRECISION,
    p_lng DOUBLE PRECISION,
    p_velocidad NUMERIC,
    p_duracion_segundos INTEGER
)
RETURNS TABLE (
    es_infraccion BOOLEAN,
    id_evento UUID,
    codigo_evento VARCHAR,
    mensaje VARCHAR
) AS $$
DECLARE
    v_inf BOOLEAN;
    v_id UUID;
    v_cod VARCHAR;
    v_msg VARCHAR;
BEGIN
    CALL sp_evaluar_parada_cinematica(
        p_id_viaje, p_placa, p_lat, p_lng, p_velocidad, p_duracion_segundos,
        v_inf, v_id, v_cod, v_msg
    );
    RETURN QUERY SELECT v_inf, v_id, v_cod, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 11. Bridge para sp_exportar_telemetria_anonimizada_auditada
CREATE OR REPLACE FUNCTION fn_exportar_telemetria_anonimizada_auditada(
    p_fecha_inicio TIMESTAMPTZ,
    p_fecha_fin TIMESTAMPTZ,
    p_usuario_solicitante VARCHAR,
    p_motivo VARCHAR
)
RETURNS TABLE (
    total_registros BIGINT,
    checksum_exportacion VARCHAR,
    mensaje VARCHAR
) AS $$
DECLARE
    v_total BIGINT;
    v_check VARCHAR;
    v_msg VARCHAR;
BEGIN
    CALL sp_exportar_telemetria_anonimizada_auditada(
        p_fecha_inicio, p_fecha_fin, p_usuario_solicitante, p_motivo,
        v_total, v_check, v_msg
    );
    RETURN QUERY SELECT v_total, v_check, v_msg;
END;
$$ LANGUAGE plpgsql;

-- 12. Bridge para sp_registrar_intento_login
CREATE OR REPLACE FUNCTION fn_registrar_intento_login(
    p_email VARCHAR,
    p_exitoso BOOLEAN,
    p_ip_origen INET DEFAULT '127.0.0.1'::INET
)
RETURNS TABLE (
    bloqueado BOOLEAN,
    intentos_restantes INTEGER,
    mensaje VARCHAR
) AS $$
DECLARE
    v_bloq BOOLEAN;
    v_rest INTEGER;
    v_msg VARCHAR;
BEGIN
    CALL sp_registrar_intento_login(
        p_email, p_exitoso, p_ip_origen,
        v_bloq, v_rest, v_msg
    );
    RETURN QUERY SELECT v_bloq, v_rest, v_msg;
END;
$$ LANGUAGE plpgsql;
"""

async def deploy():
    conn = await asyncpg.connect('postgresql://postgres:alexis@127.0.0.1:5432/bd_sigflo')
    await conn.execute(sql_bridges)
    print("ALL FUNCTION BRIDGES DEPLOYED SUCCESSFULLY TO bd_sigflo!")
    await conn.close()

if __name__ == '__main__':
    asyncio.run(deploy())
