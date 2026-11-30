/** M11.2: notación de la fórmula general y título del panel de Derivadas. */
import { fireEvent, render, screen, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { HashRouter } from 'react-router';
import { expect, it } from 'vitest';
import { mathModelConfig } from '../config/model';
import { formatters } from '../math';
import { SimulationProvider } from '../state/simulation';
import { DerivativesLab } from './derivatives/DerivativesLab';
import { OptimizationLab } from './optimization/OptimizationLab';

const open = (page: ReactNode) =>
  render(
    <HashRouter>
      <SimulationProvider>{page}</SimulationProvider>
    </HashRouter>,
  );

/** El texto del DOM se compara con espacios normalizados (es-CR agrupa con U+00A0). */
const plain = (text: string) => text.replace(/\s/g, ' ');

it('define C, k y B junto a la fórmula general con los valores del modelo', () => {
  open(<OptimizationLab />);
  const symbols = screen.getByLabelText('Variables de la fórmula general');
  const { referenceCapacityUsers, growthCoefficientMs, baseResponseMs } = mathModelConfig.response;
  expect(symbols).toHaveTextContent(`C = ${plain(formatters.users(referenceCapacityUsers))}`);
  expect(symbols).toHaveTextContent('capacidad de referencia');
  expect(symbols).toHaveTextContent(`k = ${plain(formatters.milliseconds(growthCoefficientMs))}`);
  expect(symbols).toHaveTextContent('coeficiente del modelo de respuesta');
  expect(symbols).toHaveTextContent(`B = ${plain(formatters.milliseconds(baseResponseMs))}`);
  expect(symbols).toHaveTextContent('tiempo base');
  expect([referenceCapacityUsers, growthCoefficientMs, baseResponseMs]).toEqual([1000, 400, 100]);
});

it('titula el panel lateral según la representación elegida', () => {
  open(<DerivativesLab />);
  const panel = () => within(document.querySelector<HTMLElement>('.tangent-card')!);
  for (const [button, name, subtitle] of [
    ['Función y tangente', 'Recta tangente', 'Aproximación local'],
    ['R′(n)', 'Primera derivada', 'Tasa de cambio'],
    ['R″(n)', 'Segunda derivada', 'Cambio de la tasa'],
    ['Función y tangente', 'Recta tangente', 'Aproximación local'],
  ]) {
    fireEvent.click(screen.getByRole('radio', { name: button }));
    expect(panel().getByText(name, { selector: '.eyebrow' })).toBeInTheDocument();
    expect(panel().getByRole('heading', { name: subtitle })).toBeInTheDocument();
  }
});
