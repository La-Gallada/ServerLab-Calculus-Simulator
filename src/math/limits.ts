import { mathModelConfig, type MathModelConfig } from '../config/model';
import type { LimitResult, MathResult, ResponsePoint } from './types';
import { responseTime } from './response';
import { success } from './validation';
export function limitAtZeroFromRight(config: MathModelConfig = mathModelConfig): LimitResult {
  return { kind: 'finite', value: config.response.baseResponseMs, unit: 'ms' };
}
export function limitAtCapacityFromLeft(): LimitResult {
  return { kind: 'positive-infinity', unit: 'ms' };
}
export function verticalAsymptote(config: MathModelConfig = mathModelConfig): number {
  return config.response.referenceCapacityUsers;
}
export function capacityApproximations(
  users: readonly number[] | undefined = undefined,
  config: MathModelConfig = mathModelConfig,
): MathResult<ResponsePoint[]> {
  const points: ResponsePoint[] = [];
  const samples =
    users ??
    [10, 5, 1, 0.5, 0.1, 0.01].map((distance) => config.response.referenceCapacityUsers - distance);
  for (const value of samples) {
    const result = responseTime(value, config);
    if (!result.ok) return result;
    points.push({ users: value, responseMs: result.value });
  }
  return success(points);
}
