/** M11.1: marcadores coincidentes sin ruido visual y sin perder significado. */
import { describe, expect, it } from 'vitest';
import { resolveFigure } from '../../export/registry';
import { renderSvg } from '../../export/svg/renderSvg';
import type { MathResult } from '../../math';
import {
  buildResponseFigure,
  layoutLegend,
  layoutMarkers,
  responseCeiling,
} from './optimizationFigures';

function valueOf<T>(result: MathResult<T>): T {
  if (!result.ok) throw new Error(result.error.message);
  return result.value;
}

function layoutFor(threshold: number, load: number) {
  const figure = valueOf(buildResponseFigure(threshold, load));
  const ceiling = responseCeiling(figure, 'focus', 399700);
  return { figure, ceiling, layout: layoutMarkers(figure, ceiling) };
}
const roles = (points: { role: string }[]) => points.map((point) => point.role);
/** Marcadores dibujados en la gráfica, sin contar los de la leyenda. */
const drawn = (svg: string) =>
  [...svg.matchAll(/data-marker="(\w+)" data-role="(\w+)"/g)]
    .filter((match) => match[2] !== 'legend')
    .map((match) => match[1]);

describe('marcadores de la región factible', () => {
  it('reúne los coincidentes en n = 500 y lo explica', () => {
    const { figure, layout } = layoutFor(500, 500);
    expect(roles(layout.visible)).toEqual(['intersection', 'maximum']);
    expect(roles(layout.merged).sort()).toEqual(['current', 'next']);
    expect(layout.note).toContain(
      'En n = 500 coinciden la intersección continua, el máximo entero y la carga de análisis.',
    );
    expect(layout.note).toContain('m + 1 = 501');
    expect(layout.maximumLabel).toBe('Máximo entero m y carga de análisis');
    const legend = layoutLegend(figure, layout);
    expect(legend.map((item) => item.marker)).not.toContain('next');
    expect(legend.map((item) => item.marker)).not.toContain('current');
    // Los datos conservan las cuatro funciones.
    expect(roles(figure.points)).toEqual(['intersection', 'maximum', 'next', 'current']);
  });

  it.each(['optimization-response-region', 'optimization-scenario-500'])(
    'la figura %s dibuja sólo anillo y punto',
    (id) => {
      const figure = valueOf(resolveFigure(id));
      expect(drawn(renderSvg(figure)).sort()).toEqual(['circle', 'ring']);
      expect(figure.notes.join(' ')).toContain('En n = 500 coinciden');
      const marked = figure.table.rows.map((row) => String(row[4])).join(' ');
      for (const role of ['intersección continua', 'máximo entero', 'carga de análisis'])
        expect(marked).toContain(role);
      expect(marked).toContain('siguiente usuario');
    },
  );

  it('conserva la carga cuando se distingue', () => {
    const { layout } = layoutFor(300, 500);
    expect(roles(layout.visible)).toContain('current');
    expect(layout.maximumLabel).toBe('Máximo entero m');
    expect(drawn(renderSvg(valueOf(resolveFigure('optimization-scenario-300'))))).toContain(
      'diamond',
    );
  });

  it('explica una carga distinta que cae junto al máximo', () => {
    const { layout } = layoutFor(500, 495);
    expect(roles(layout.merged)).toContain('current');
    expect(layout.note).toContain('La carga de análisis n = 495 queda junto al máximo');
    expect(layout.maximumLabel).toBe('Máximo entero m');
  });

  it('sin solución sólo muestra la carga', () => {
    const { layout } = layoutFor(50, 500);
    expect(roles(layout.visible)).toEqual(['current']);
    expect(layout.note).toBeNull();
  });

  it.each([100, 300, 500, 1000, 19900, 399700])(
    'no deja encimados el usuario siguiente ni la carga con el máximo (L = %s)',
    (threshold) => {
      for (const load of [0, 333, 495, 500, 692, 999]) {
        const { ceiling, layout } = layoutFor(threshold, load);
        const maximum = layout.visible.find((point) => point.role === 'maximum')!;
        for (const point of layout.visible.filter((p) => ['next', 'current'].includes(p.role))) {
          const distance = Math.hypot(
            ((point.users - maximum.users) / 1000) * 1030,
            ((point.responseMs - maximum.responseMs) / ceiling) * 530,
          );
          expect(distance).toBeGreaterThanOrEqual(24);
        }
      }
    },
  );
});
