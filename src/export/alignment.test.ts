import { describe, expect, it } from 'vitest';
import { capacityApproximations } from '../math';
import { resolveFigure } from './registry';

describe('contrato académico independiente de las exportaciones M11', () => {
  it.each([
    ['inbound', 1, 2.2, 96, '1 + 0,02t', '1t + 0,01t²'],
    ['outbound', 4, 10, 420, '4 + 0,1t', '4t + 0,05t²'],
  ] as const)(
    'preserva fórmulas, tasa, área y acumulado del flujo %s',
    (flow, start, end, amount, rate, accumulation) => {
      for (const kind of ['rate', 'accumulated'] as const) {
        const result = resolveFigure(`integrals-${flow}-${kind}`);
        if (!result.ok) throw Error(result.error.message);
        const figure = result.value;
        expect(figure.formulas[0]).toContain(rate);
        expect(figure.formulas[1]).toContain(accumulation);
        expect(figure.table.rows[0].slice(0, 3)).toEqual([0, start, 0]);
        expect(figure.table.rows.at(-1)!.slice(0, 3)).toEqual([60, end, amount]);
        expect(figure.title).toContain(
          flow === 'inbound'
            ? kind === 'rate'
              ? 'entrada'
              : 'recibidos'
            : kind === 'rate'
              ? 'salida'
              : 'enviados',
        );
        expect(figure.parameters.at(-1)?.value).toBe(`${amount} MB`);
        expect(figure.chart.areas).toHaveLength(kind === 'rate' ? 1 : 0);
      }
    },
  );

  it.each([10, 1, 0.01])(
    'muestra continuidad bilateral sin recortar la curva: distancia %s',
    (distance) => {
      const result = resolveFigure('limits-continuity-500', { distance });
      if (!result.ok) throw Error(result.error.message);
      const { chart, table } = result.value;
      expect(table.rows.map((row) => row[0])).toEqual([500 - distance, 500, 500 + distance]);
      expect(table.rows[1][1]).toBe(500);
      expect(table.rows[0][1]).toBeLessThan(500);
      expect(table.rows[2][1]).toBeGreaterThan(500);
      for (const point of chart.lines[0].points) {
        if (!point) continue;
        expect(point[1]).toBeGreaterThanOrEqual(chart.y.domain[0]);
        expect(point[1]).toBeLessThanOrEqual(chart.y.domain[1]);
      }
    },
  );

  it('aproxima la capacidad vigente por defecto sin evaluar la singularidad', () => {
    const result = capacityApproximations();
    if (!result.ok) throw Error(result.error.message);
    expect(result.value.map((point) => point.users)).toEqual([990, 995, 999, 999.5, 999.9, 999.99]);
    expect(result.value[0].responseMs).toBe(39700);
    expect(result.value.at(-1)?.responseMs).toBeCloseTo(39999700, 2);
  });
});
