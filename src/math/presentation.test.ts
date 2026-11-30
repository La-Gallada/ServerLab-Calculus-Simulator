/**
 * Valores citados en docs/PRESENTATION-GUIDE.md. Si el modelo cambia, esta prueba
 * falla para recordar que el guion y las figuras deben actualizarse.
 */
import { describe, expect, it } from 'vitest';
import {
  discreteResponseIncrement,
  firstDerivative,
  optimizeResponseThreshold,
  responseTime,
  transferredData,
  type MathResult,
} from '.';

function valueOf(result: MathResult<number>): number {
  if (!result.ok) throw new Error(result.error.message);
  return result.value;
}

describe('valores del guion de exposición', () => {
  it.each([
    [499, 498.4031936],
    [500, 500],
    [501, 501.6032064],
    [990, 39700],
    [999, 399700],
    [900, 3700],
    [999.9, 3999700],
  ])('R(%s)', (n, expected) => expect(valueOf(responseTime(n))).toBeCloseTo(expected, 5));

  it('valor muy cercano a la capacidad', () => {
    // La resta 1000 − 999,99 introduce error de coma flotante.
    expect(valueOf(responseTime(999.99))).toBeCloseTo(39999700, 3);
  });

  it('pendientes e incremento discreto', () => {
    expect(valueOf(firstDerivative(500))).toBeCloseTo(1.6, 10);
    expect(valueOf(firstDerivative(900))).toBeCloseTo(40, 10);
    expect(valueOf(discreteResponseIncrement(500))).toBeCloseTo(1.6032064, 6);
    expect(valueOf(firstDerivative(990))).toBeCloseTo(4000, 10);
  });

  it('integrales', () => {
    expect(valueOf(transferredData(0, 60))).toBeCloseTo(516, 10);
    expect(valueOf(transferredData(10, 20))).toBeCloseTo(68, 10);
    expect(valueOf(transferredData(20, 30))).toBeCloseTo(80, 10);
  });

  it.each([
    [300, 333],
    [500, 500],
    [1000, 692],
  ])('máximo para %s ms', (threshold, maximum) =>
    expect(optimizeResponseThreshold(threshold)).toMatchObject({
      maximumIntegerUsers: maximum,
    }),
  );
});
