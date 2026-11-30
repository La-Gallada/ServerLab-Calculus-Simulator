/**
 * Ventana de la gráfica de función y recta tangente, compartida por el
 * laboratorio y la figura exportable. No contiene fórmulas del modelo.
 */
import { capacityUsers, lastOperationalUser } from '../../config/domain';

/** Semiancho de la ventana como fracción de la distancia a la capacidad. */
const reach = 0.3;

export function tangentWindow(users: number) {
  // Cerca de la capacidad la curva cambia más rápido, así que la ventana se estrecha.
  const half = Number(((capacityUsers - users) * reach).toPrecision(3));
  const clean = (value: number) => Number(value.toFixed(6));
  return {
    start: clean(Math.max(0, users - half)),
    end: clean(Math.min(lastOperationalUser, users + half)),
  };
}

/** Marcas redondas (1, 2 o 5 por una potencia de diez) dentro de un intervalo. */
export function niceStep(span: number, intervals = 6) {
  const raw = span / intervals;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  return ([1, 2, 5, 10].find((factor) => factor * magnitude >= raw) ?? 10) * magnitude;
}

const decimals = (step: number) => Math.max(0, -Math.floor(Math.log10(step)));
const multiples = (first: number, last: number, step: number) =>
  Array.from({ length: Math.round((last - first) / step) + 1 }, (_, index) =>
    Number((first + step * index).toFixed(decimals(step))),
  );

/** Marcas del eje horizontal: los extremos de la ventana no se alteran. */
export function windowTicks(start: number, end: number) {
  const step = niceStep(end - start);
  const first = Math.ceil(start / step - 1e-9) * step;
  const last = Math.floor(end / step + 1e-9) * step;
  return multiples(first, last, step);
}

/** Eje vertical que contiene a la curva y a la tangente sin partir desde cero. */
export function valueAxis(values: number[]) {
  const low = Math.min(...values);
  const high = Math.max(...values);
  const step = niceStep(high - low || 1);
  const bottom = Math.floor(low / step) * step;
  const top = Math.ceil(high / step) * step;
  const ticks = multiples(bottom, top, step);
  return { domain: [ticks[0], ticks[ticks.length - 1]] as [number, number], ticks };
}

/**
 * Ejes comunes del laboratorio y de la figura. `values` reúne las ordenadas de
 * ambos trazos. En n = 0 se deja un margen para que el anillo no tape rótulos.
 */
export function tangentFrame(users: number, values: number[]) {
  const { start, end } = tangentWindow(users);
  const y = valueAxis(values);
  const margin = users === start ? 0.04 : 0;
  return {
    x: {
      domain: [start - (end - start) * margin, end] as [number, number],
      ticks: windowTicks(start, end),
    },
    y: {
      domain: [y.domain[0] - (y.domain[1] - y.domain[0]) * margin, y.domain[1]] as [number, number],
      ticks: y.ticks,
    },
  };
}

/** Ecuación en notación punto-pendiente; usa «≈» sólo si algún valor se redondeó. */
export function tangentEquation(users: number, responseMs: number, slope: number) {
  const exact = (value: number) => Math.abs(value - Number(value.toFixed(3))) < 1e-9;
  const number = (value: number) =>
    new Intl.NumberFormat('es-CR', { maximumFractionDigits: 3 }).format(value);
  const relation = exact(responseMs) && exact(slope) ? '=' : '≈';
  const offset = users === 0 ? 'n' : `(n − ${number(users)})`;
  const text = `y ${relation} ${number(responseMs)} + ${number(slope)}${offset}`;
  const tex = text
    .replace('≈', '\\approx')
    .replace('−', '-')
    .replace(/(\d),(\d)/g, '$1{,}$2')
    .replace(/(\d)\s(?=\d)/g, '$1\\,');
  return { text, tex };
}
