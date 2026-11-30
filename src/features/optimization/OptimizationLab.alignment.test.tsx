import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../app/App';
import { preloadRoutes } from '../../app/routes';

beforeAll(preloadRoutes);
const renderLab = (hash = '#/optimizacion') => {
  window.location.hash = hash;
  return render(<App />);
};
const slider = (name: string) => screen.getByRole('slider', { name });
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const metrics = () =>
  [
    ...screen.getByRole('region', { name: 'Indicadores principales' }).querySelectorAll('strong'),
  ].map((x) => x.textContent);

describe('laboratorio de optimización con 1000 usuarios', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });
  it('inicia en 500 usuarios y 500 ms', () => {
    renderLab();
    expect(metrics()).toEqual(['500 ms', '500 usuarios', '500 usuarios', '500 ms']);
    expect(slider('Umbral de respuesta')).toHaveValue('500');
    expect(slider('Usuarios de análisis')).toHaveValue('500');
  });
  it.each([
    [100, '0 usuarios'],
    [200, '200 usuarios'],
    [300, '333 usuarios'],
    [500, '500 usuarios'],
    [1000, '692 usuarios'],
  ])('actualiza el máximo con L=%s', (threshold, maximum) => {
    renderLab();
    fireEvent.change(slider('Umbral de respuesta'), { target: { value: String(threshold) } });
    expect(metrics()[1]).toBe(maximum);
  });
  it('muestra un umbral infactible sin convertirlo en cero', () => {
    renderLab();
    fireEvent.change(slider('Umbral de respuesta'), { target: { value: '99' } });
    expect(metrics()[1]).toBe('Sin solución');
    expect(screen.getByText('No hay solución factible')).toBeInTheDocument();
  });
  it('actualiza carga, margen y estado sin evaluar n=1000', () => {
    renderLab();
    fireEvent.change(slider('Usuarios de análisis'), { target: { value: '999' } });
    expect(metrics()[2]).toBe('999 usuarios');
    expect(document.body).not.toHaveTextContent(/NaN|Infinity/);
    expect(slider('Usuarios de análisis')).toHaveAttribute('max', '999');
  });
  it('ofrece gráficas, procedimiento y exportaciones', () => {
    renderLab();
    expect(document.querySelector('[data-figure-id="optimization-response-region"]')).toBeTruthy();
    expect(
      document.querySelector('[data-figure-id="optimization-integer-verification"]'),
    ).toBeTruthy();
    expect(
      document.querySelector('[data-figure-id="optimization-threshold-capacity"]'),
    ).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /Exportar/ }).length).toBeGreaterThan(0);
    expect(screen.getByRole('math', { name: 'cota general' })).toBeInTheDocument();
  });
  it('restablece el estado local y no modifica el Dashboard', () => {
    renderLab('#/');
    fireEvent.click(screen.getByRole('link', { name: 'Optimización' }));
    fireEvent.change(slider('Usuarios de análisis'), { target: { value: '900' } });
    fireEvent.change(slider('Umbral de respuesta'), { target: { value: '1000' } });
    click('Reiniciar laboratorio');
    expect(metrics()).toEqual(['500 ms', '500 usuarios', '500 usuarios', '500 ms']);
    fireEvent.click(screen.getByRole('link', { name: 'Ir al Dashboard' }));
    expect(slider('Usuarios concurrentes')).toHaveValue('500');
  });
  it('mantiene nombres accesibles y navegación hacia Integrales', () => {
    renderLab();
    for (const control of [...screen.getAllByRole('button'), ...screen.getAllByRole('link')])
      expect(control).toHaveAccessibleName();
    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Otros módulos' })).getByRole('link', {
        name: /Integrales/,
      }),
    );
    expect(screen.getByRole('heading', { name: 'Laboratorio de integrales' })).toBeInTheDocument();
  });
});
