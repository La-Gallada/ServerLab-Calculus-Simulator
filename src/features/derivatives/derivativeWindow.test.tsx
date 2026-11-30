/** M11.1: la recta tangente debe distinguirse y coincidir entre laboratorio y figura. */
import { fireEvent, render, screen } from '@testing-library/react';
import { HashRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { toCsv } from '../../export/csv';
import { academicRecord } from '../../export/metadata';
import { resolveFigure } from '../../export/registry';
import { renderSvg } from '../../export/svg/renderSvg';
import { responseTime, tangentLine, type MathResult } from '../../math';
import { SimulationProvider } from '../../state/simulation';
import { DerivativesLab } from './DerivativesLab';
import { tangentEquation, tangentWindow, valueAxis, windowTicks } from './derivativeWindow';

function valueOf<T>(result: MathResult<T>): T {
  if (!result.ok) throw new Error(result.error.message);
  return result.value;
}
const everyUser = Array.from({ length: 1000 }, (_, n) => n);

describe('ventana de la recta tangente', () => {
  it.each([
    [0, 0, 300],
    [250, 25, 475],
    [500, 350, 650],
    [900, 870, 930],
    [990, 987, 993],
    [999, 998.7, 999],
  ])('se adapta en n = %s', (users, start, end) => {
    expect(tangentWindow(users)).toEqual({ start, end });
  });

  it('contiene el punto, respeta el dominio y separa los trazos en las 1 000 cargas', () => {
    for (const n of everyUser) {
      const { start, end } = tangentWindow(n);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeLessThanOrEqual(999);
      expect(start).toBeLessThanOrEqual(n);
      expect(end).toBeGreaterThanOrEqual(n);
      expect(end).toBeGreaterThan(start);
      const line = valueOf(tangentLine(n));
      const edges = [start, end].map((x) => ({
        curve: valueOf(responseTime(x)),
        tangent: line.evaluate(x),
      }));
      const axis = valueAxis(edges.flatMap((edge) => [edge.curve, edge.tangent]));
      const height = axis.domain[1] - axis.domain[0];
      const separation = Math.max(...edges.map((edge) => edge.curve - edge.tangent));
      // Al menos un 4 % de la altura: unos 20 px en la figura exportada.
      expect(separation / height, `n = ${n}`).toBeGreaterThan(0.04);
    }
  });

  it('usa marcas redondas dentro de los ejes', () => {
    expect(windowTicks(350, 650)).toEqual([350, 400, 450, 500, 550, 600, 650]);
    expect(valueAxis([260, 842.857]).domain).toEqual([200, 900]);
    for (const n of everyUser) {
      const { start, end } = tangentWindow(n);
      const ticks = windowTicks(start, end);
      expect(ticks.length).toBeGreaterThanOrEqual(2);
      expect(ticks.length).toBeLessThanOrEqual(12);
      for (const tick of ticks) {
        expect(tick).toBeGreaterThanOrEqual(start - 1e-9);
        expect(tick).toBeLessThanOrEqual(end + 1e-9);
      }
    }
  });

  it('escribe la ecuación punto-pendiente', () => {
    expect(tangentEquation(500, 500, 1.6).text).toBe('y = 500 + 1,6(n − 500)');
    expect(tangentEquation(500, 500, 1.6).tex).toBe('y = 500 + 1{,}6(n - 500)');
    expect(tangentEquation(0, 100, 0.4).text).toBe('y = 100 + 0,4n');
    const rounded = tangentEquation(250, 700 / 3, 32 / 45);
    expect(rounded.text.startsWith('y ≈ 233,333 + 0,711')).toBe(true);
    // KaTeX no admite los espacios de agrupación de es-CR.
    expect(tangentEquation(999, 399700, 400000).tex).not.toMatch(/[^\x20-\x7e]/);
  });
});

describe('figura exportable de la tangente', () => {
  it('muestra para n = 500 la vista de 350 a 650 con ambos trazos completos', () => {
    const figure = valueOf(resolveFigure('derivatives-tangent'));
    expect(figure.chart.x.domain).toEqual([350, 650]);
    expect(figure.chart.y.domain).toEqual([200, 900]);
    expect(figure.notes.join(' ')).toContain('y = 500 + 1,6(n − 500)');
    expect(figure.chart.markers).toEqual([{ x: 500, y: 500, shape: 'ring', role: 'tangent' }]);
    const [curve, tangent] = figure.chart.lines;
    for (const line of [curve, tangent]) {
      expect(line.points[0]?.[0]).toBe(350);
      expect(line.points.at(-1)?.[0]).toBe(650);
    }
    expect(tangent.points[0]?.[1]).toBeCloseTo(260, 10);
    expect(curve.points[0]?.[1]).toBeCloseTo(valueOf(responseTime(350)), 10);
    const svg = renderSvg(figure);
    expect(svg).toMatch(/data-series="tangent"[^>]*stroke-dasharray/);
    expect(svg).not.toMatch(/data-series="primary"[^>]*stroke-dasharray/);
    expect(svg).toContain('data-marker="ring"');
    expect(academicRecord(figure)).toContain('Ventana: 350 a 650 usuarios');
    const csv = valueOf(toCsv(figure.table));
    expect(csv).toContain('\r\n350,');
    expect(csv).toContain('\r\n500,500,500,sí');
  });

  it.each([0, 65, 500, 900, 999])('coincide con la ventana compartida en n = %s', (users) => {
    const figure = valueOf(resolveFigure('derivatives-tangent', { users }));
    const { start, end } = tangentWindow(users);
    // Sólo en n = 0 el eje deja un margen a la izquierda del punto.
    expect(figure.chart.x.domain).toEqual([users === 0 ? -12 : start, end]);
    if (users === 0) expect(figure.chart.y.domain[0]).toBeLessThan(100);
    expect(figure.chart.x.ticks[0]).toBeGreaterThanOrEqual(start);
    expect(figure.chart.lines[0].points[0]?.[0]).toBe(start);
    const [low, high] = figure.chart.y.domain;
    for (const line of figure.chart.lines)
      for (const point of line.points) {
        expect(point![1]).toBeGreaterThanOrEqual(low);
        expect(point![1]).toBeLessThanOrEqual(high);
      }
  });

  it('rotula la vista habitual con su alcance real', () => {
    const figure = valueOf(resolveFigure('dashboard-response-time'));
    const options = figure.parameters.map((p) => p.value).join(' ');
    expect(options).toContain('0 a 800');
    expect(options).not.toMatch(/0 a 80(?!\d)/);
  });
});

describe('laboratorio', () => {
  it('muestra la ecuación, el punto y la ventana, y los actualiza', () => {
    render(
      <HashRouter>
        <SimulationProvider>
          <DerivativesLab />
        </SimulationProvider>
      </HashRouter>,
    );
    const note = () => document.querySelector('.chart-note')!;
    expect(note()).toHaveTextContent('y = 500 + 1,6(n − 500)');
    expect(note()).toHaveTextContent('Punto de tangencia (500; 500 ms)');
    expect(note()).toHaveTextContent('de 350 a 650 usuarios');
    fireEvent.change(screen.getByRole('slider', { name: 'Usuarios del punto de análisis' }), {
      target: { value: '900' },
    });
    expect(note()).toHaveTextContent('de 870 a 930 usuarios');
    expect(document.querySelector('.katex-error')).toBeNull();
  });
});
