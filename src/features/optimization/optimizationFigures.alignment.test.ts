import { describe, expect, it } from 'vitest';
import { mathModelConfig } from '../../config/model';
import { optimizeResponseThreshold, responseTime, type MathResult } from '../../math';
import {
  buildCapacityFigure,
  buildResponseFigure,
  buildVerificationFigure,
} from './optimizationFigures';
import { parseThreshold } from './optimizationInput';

const valueOf = <T>(result: MathResult<T>): T => {
  if (!result.ok) throw new Error(result.error.message);
  return result.value;
};

describe('figuras de optimización con el modelo académico', () => {
  it.each([
    [100, 0],
    [200, 200],
    [300, 333],
    [500, 500],
    [1000, 692],
    [25000, 984],
    [399700, 999],
  ])('encuentra el máximo entero para L=%s', (threshold, maximum) => {
    const solution = optimizeResponseThreshold(threshold);
    expect(solution).toMatchObject({ kind: 'feasible', maximumIntegerUsers: maximum });
    if (solution.kind === 'feasible') {
      expect(solution.responseAtMaximumMs).toBeLessThanOrEqual(threshold);
      if (maximum < 999) expect(solution.responseAtNextUserMs).toBeGreaterThan(threshold);
    }
  });

  it('distingue umbrales sin solución, dominio y singularidad', () => {
    expect(optimizeResponseThreshold(99)).toEqual({ kind: 'no-feasible-load', thresholdMs: 99 });
    expect(responseTime(999)).toMatchObject({ ok: true, value: 399700 });
    expect(responseTime(1000)).toMatchObject({ ok: false, error: { code: 'singularity' } });
  });

  it.each([100, 300, 500, 1000, 25000])('representa regiones y puntos para L=%s', (threshold) => {
    const figure = valueOf(buildResponseFigure(threshold, 500));
    expect(
      figure.data.every((point) => point.users < 1000 && Number.isFinite(point.responseMs)),
    ).toBe(true);
    expect(figure.regions.feasible?.[0]).toBe(0);
    expect(figure.regions.infeasible[1]).toBe(1000);
    expect(figure.points.some((point) => point.role === 'intersection')).toBe(true);
    expect(figure.points.some((point) => point.role === 'maximum')).toBe(true);
  });

  it('representa ausencia de solución sin inventar frontera', () => {
    const figure = valueOf(buildResponseFigure(99, 500));
    expect(figure.regions).toEqual({ feasible: null, infeasible: [0, 1000] });
    expect(valueOf(buildVerificationFigure(99))).toBeNull();
  });

  it('verifica la frontera continua, máximo y siguiente usuario', () => {
    const figure = valueOf(buildVerificationFigure(500));
    expect(figure).not.toBeNull();
    expect(figure!.points.map((point) => point.role)).toEqual(['intersection', 'maximum', 'next']);
    expect(figure!.points.map((point) => point.users)).toEqual([500, 500, 501]);
    expect(figure!.integers.some((point) => point.users === 500)).toBe(true);
  });

  it('no evalúa el siguiente usuario en el máximo operativo', () => {
    const figure = valueOf(buildVerificationFigure(399700));
    expect(figure!.points.map((point) => point.role)).toEqual(['intersection', 'maximum']);
    expect(figure!.integers.at(-1)?.users).toBe(999);
  });

  it('construye escalera y curva continua sin superar la capacidad', () => {
    const figure = valueOf(buildCapacityFigure(399700));
    expect(figure.steps.at(-1)).toMatchObject({ maximumUsers: 999 });
    expect(
      figure.steps.every((point) => point.maximumUsers === null || point.maximumUsers < 1000),
    ).toBe(true);
    expect(
      figure.continuous.every(
        (point) => point.continuousUsers === null || point.continuousUsers < 1000,
      ),
    ).toBe(true);
    expect(figure.model.version).toBe(mathModelConfig.version);
  });

  it.each([
    ['500', 500],
    ['25 000', 25000],
    ['399700', 399700],
  ])('acepta umbral %s', (input, expected) => {
    expect(valueOf(parseThreshold(input))).toBe(expected);
  });
  it.each(['', 'abc', 'NaN', 'Infinity', '-5', '1.000,5'])(
    'rechaza umbral inválido %s',
    (input) => {
      expect(parseThreshold(input).ok).toBe(false);
    },
  );
});
