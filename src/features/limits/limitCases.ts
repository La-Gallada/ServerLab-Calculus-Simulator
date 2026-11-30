import { mathModelConfig } from '../../config/model';

export type LimitCase = 'zero' | 'capacity' | 'continuity';

export const limitDistances = [10, 5, 1, 0.5, 0.1, 0.01] as const;

/** Ventana y resolución de la curva continua de cada caso; nunca alcanza n = C. */
export function limitWindow(caseId: LimitCase) {
  const capacity = mathModelConfig.response.referenceCapacityUsers;
  if (caseId === 'zero') return { start: 0, end: Math.min(15, capacity * 0.1), steps: 100 };
  if (caseId === 'continuity') return { start: capacity * 0.48, end: capacity * 0.52, steps: 121 };
  return { start: capacity - Math.min(20, capacity * 0.1), end: capacity - 0.01, steps: 160 };
}
