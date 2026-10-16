import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

describe('Pruebas Unitarias de Reglas de Negocio en Frontend (SIGFLO)', () => {

  test('RN-ACT-003: Validación de odómetro no decreciente en UI', () => {
    const validarOdometro = (actual: number, nuevo: number): boolean => {
      return nuevo >= actual;
    };

    assert.equal(validarOdometro(98450, 98500), true, 'Odómetro incremental es válido');
    assert.equal(validarOdometro(98450, 98450), true, 'Odómetro igual es admisible');
    assert.equal(validarOdometro(98450, 98000), false, 'Odómetro inferior debe ser rechazado');
  });

  test('RN-FISC-001: Evaluación cinemática de parada no planificada', () => {
    const esParadaNoPlanificada = (velocidad: number, duracionSegundos: number, dentroGeocerca: boolean): boolean => {
      return velocidad < 2.0 && duracionSegundos > 180 && !dentroGeocerca;
    };

    assert.equal(esParadaNoPlanificada(1.2, 240, false), true);
    assert.equal(esParadaNoPlanificada(0.0, 120, false), false);
    assert.equal(esParadaNoPlanificada(0.0, 300, true), false);
  });

  test('RN-ML-002: Determinación de severidad según RUL y probabilidad', () => {
    const getSeveridad = (probabilidad: number, rulHoras: number): string => {
      if (probabilidad >= 0.70 || rulHoras <= 12.0) return 'CRITICA';
      if ((probabilidad >= 0.40 && probabilidad < 0.70) || (rulHoras > 12.0 && rulHoras <= 48.0)) return 'MEDIA';
      return 'NORMAL';
    };

    assert.equal(getSeveridad(0.88, 6.2), 'CRITICA');
    assert.equal(getSeveridad(0.20, 8.0), 'CRITICA');
    assert.equal(getSeveridad(0.64, 28.5), 'MEDIA');
    assert.equal(getSeveridad(0.10, 72.0), 'NORMAL');
  });

  test('RN-KPI-001 a RN-KPI-004: Fórmulas de KPIs en Dashboard Ejecutivo', () => {
    // Downtime %
    const calcDowntime = (horasInactividad: number, horasProgramadas: number) => 
      horasProgramadas > 0 ? (horasInactividad / horasProgramadas) * 100 : 0;
    assert.equal(Math.round(calcDowntime(16.2, 240) * 100) / 100, 6.75);

    // MTBF
    const calcMTBF = (horasMarcha: number, fallas: number) => fallas > 0 ? horasMarcha / fallas : horasMarcha;
    assert.equal(calcMTBF(1250, 4), 312.5);

    // MTTR
    const calcMTTR = (horasReparacion: number, ots: number) => ots > 0 ? horasReparacion / ots : 0;
    assert.equal(calcMTTR(15.2, 4), 3.8);

    // Costo por km
    const calcCostoKm = (costoTotal: number, km: number) => km > 0 ? costoTotal / km : 0;
    assert.equal(Math.round(calcCostoKm(4260, 3000) * 100) / 100, 1.42);
  });

  test('RF-018: Validación de formato de placa vehicular peruana MTC', () => {
    const validarPlacaPeruana = (placa: string): boolean => {
      // Formato interprovincial MTC: 3 letras/números, guión, 3 dígitos/letras (ej. D4F-302, B8K-119, M6N-208)
      const regex = /^[A-Z0-9]{3}-[A-Z0-9]{3}$/;
      return regex.test(placa.toUpperCase());
    };

    assert.equal(validarPlacaPeruana('D4F-302'), true);
    assert.equal(validarPlacaPeruana('M6N-208'), true);
    assert.equal(validarPlacaPeruana('C2M-455'), true);
    assert.equal(validarPlacaPeruana('123456'), false);
    assert.equal(validarPlacaPeruana('D4F302'), false);
  });

  test('RF-019: Validación de longitud exacta de VIN (17 caracteres alfanuméricos ISO 3779)', () => {
    const validarVIN = (vin: string): boolean => {
      const regex = /^[A-HJ-NPR-Z0-9]{17}$/i; // No incluye I, O, Q
      return regex.test(vin);
    };

    assert.equal(validarVIN('9532L82W8KR300871'), true);
    assert.equal(validarVIN('VIN_CORTO'), false);
    assert.equal(validarVIN('9532L82W8KR3008719999'), false);
  });

  test('RN-ETI-001: Verificación de hash anonimizado para Ley N.° 29733', () => {
    const esDniAnonimizado = (valor: string): boolean => {
      // Un DNI en claro tiene 8 dígitos numéricos. Un identificador seudónimo es un hash hexadecimal o alfanumérico.
      const regexDniClaro = /^\d{8}$/;
      return !regexDniClaro.test(valor);
    };

    assert.equal(esDniAnonimizado('72849182'), false, 'DNI en claro no está anonimizado');
    assert.equal(esDniAnonimizado('A9F8E7D6C5'), true, 'Hash o seudónimo es válido');
  });

});
