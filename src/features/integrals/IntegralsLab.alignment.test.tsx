import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../app/App';
import { preloadRoutes } from '../../app/routes';

beforeAll(preloadRoutes);

function renderLab(hash = '#/integrales') {
  window.location.hash = hash;
  return render(<App />);
}

const slider = (name: 'inferior (a)' | 'superior (b)') =>
  screen.getByRole('slider', { name: `Límite ${name}` });
const field = (symbol: 'a' | 'b') =>
  screen.getByRole('textbox', { name: `Valor exacto de ${symbol} (s)` });
const change = (element: HTMLElement, value: string) =>
  fireEvent.change(element, { target: { value } });
const commit = (symbol: 'a' | 'b', value: string) => {
  change(field(symbol), value);
  fireEvent.keyDown(field(symbol), { key: 'Enter' });
};
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const figure = () => document.querySelector('figure') as HTMLElement;

function expectMetrics(inbound: string, outbound: string, total: string, duration: string) {
  const region = screen.getByRole('region', { name: 'Indicadores del intervalo' });
  expect([...region.querySelectorAll('strong')].map((node) => node.textContent)).toEqual([
    inbound,
    outbound,
    total,
    duration,
  ]);
}

describe('laboratorio de integrales con flujos académicos', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  it('inicia en [0,60] con entrada, salida, total y duración', () => {
    renderLab();
    expect(slider('inferior (a)')).toHaveValue('0');
    expect(slider('superior (b)')).toHaveValue('60');
    expectMetrics('96 MB', '420 MB', '516 MB', '60 s');
    expect(figure()).toHaveAttribute('data-interval', '0,60');
  });

  it.each([
    ['0', '30', '39 MB', '165 MB', '204 MB', '30 s'],
    ['10', '20', '13 MB', '55 MB', '68 MB', '10 s'],
    ['5', '15', '12 MB', '50 MB', '62 MB', '10 s'],
    ['10', '60', '85 MB', '375 MB', '460 MB', '50 s'],
  ])('calcula correctamente el intervalo [%s,%s]', (a, b, inbound, outbound, total, duration) => {
    renderLab();
    change(slider('inferior (a)'), a);
    change(slider('superior (b)'), b);
    expectMetrics(inbound, outbound, total, duration);
    expect(figure()).toHaveAttribute('data-interval', `${a},${b}`);
  });

  it('permite decimales, intervalos nulos e impide invertir los límites', () => {
    renderLab();
    commit('a', '10,5');
    commit('b', '20.5');
    expectMetrics('13,1 MB', '55,5 MB', '68,6 MB', '10 s');
    commit('a', '15');
    commit('b', '15');
    expectMetrics('0 MB', '0 MB', '0 MB', '0 s');
    change(slider('inferior (a)'), '25');
    expect(slider('inferior (a)')).toHaveValue('15');
  });

  it.each(['', 'abc', 'Infinity', 'NaN', '1,234', '61', '-1', '9'.repeat(400)])(
    'rechaza una entrada inválida para b: %s',
    (value) => {
      renderLab();
      commit('a', '10');
      commit('b', value);
      expect(screen.getByRole('alert')).toBeInTheDocument();
      expect(slider('superior (b)')).toHaveValue('60');
      expectMetrics('85 MB', '375 MB', '460 MB', '50 s');
    },
  );

  it('reinicia el intervalo local sin modificar el Dashboard', () => {
    renderLab('#/');
    change(screen.getByRole('slider', { name: 'Duración de transferencia' }), '30');
    fireEvent.click(screen.getByRole('link', { name: 'Integrales' }));
    expectMetrics('39 MB', '165 MB', '204 MB', '30 s');
    change(slider('inferior (a)'), '10');
    click('Reiniciar intervalo');
    expect(slider('inferior (a)')).toHaveValue('0');
    expect(slider('superior (b)')).toHaveValue('30');
    fireEvent.click(screen.getByRole('link', { name: 'Ir al Dashboard' }));
    expect(screen.getByRole('slider', { name: 'Duración de transferencia' })).toHaveValue('30');
  });

  it('cambia flujo y representación conservando el intervalo y la exportación', () => {
    renderLab();
    change(slider('inferior (a)'), '10');
    change(slider('superior (b)'), '20');
    click('Entrada');
    expect(screen.getByRole('heading', { name: /Tasa de entrada/ })).toBeInTheDocument();
    expect(figure()).toHaveAttribute('data-interval', '10,20');
    click('Datos acumulados');
    expect(screen.getByRole('heading', { name: /Datos acumulados recibidos/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Exportar gráfica principal' })).toBeInTheDocument();
  });

  it('expone tabla, fórmulas, navegación y valores finitos', () => {
    renderLab();
    expect(
      screen.getByRole('math', { name: 'función de tasa de transferencia' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('row', { name: /^60 / })).toBeInTheDocument();
    click('Fijar a en 10 s (límite inferior)');
    click('Fijar b en 20 s (límite superior)');
    expectMetrics('13 MB', '55 MB', '68 MB', '10 s');
    const navigation = within(screen.getByRole('navigation', { name: 'Otros módulos' }));
    fireEvent.click(navigation.getByRole('link', { name: 'Repasar Derivadas' }));
    expect(screen.getByRole('heading', { name: 'Laboratorio de derivadas' })).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(/NaN|Infinity/);
  });
});
