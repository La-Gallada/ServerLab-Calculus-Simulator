import { mathModelConfig, type MathModelConfig } from '../config/model';
import type { IntegrationAreaPoint, MathResult, TransferFlow, TransferPoint } from './types';
import { failure, success, validateResolution, validateTime } from './validation';

type FlowParameters = { initialRateMBps: number; rateIncreaseMBpsPerSecond: number };

export function flowParameters(
  flow: TransferFlow,
  config: MathModelConfig = mathModelConfig,
): FlowParameters {
  if (flow === 'inbound') return config.transfer.inbound;
  if (flow === 'outbound') return config.transfer.outbound;
  return {
    initialRateMBps:
      config.transfer.inbound.initialRateMBps + config.transfer.outbound.initialRateMBps,
    rateIncreaseMBpsPerSecond:
      config.transfer.inbound.rateIncreaseMBpsPerSecond +
      config.transfer.outbound.rateIncreaseMBpsPerSecond,
  };
}
export function transferRate(
  seconds: number,
  config: MathModelConfig = mathModelConfig,
  flow: TransferFlow = 'total',
): MathResult<number> {
  const valid = validateTime(seconds, config);
  if (!valid.ok) return valid;
  const parameters = flowParameters(flow, config);
  return success(parameters.initialRateMBps + parameters.rateIncreaseMBpsPerSecond * seconds);
}
export function accumulatedData(
  seconds: number,
  config: MathModelConfig = mathModelConfig,
  flow: TransferFlow = 'total',
): MathResult<number> {
  const valid = validateTime(seconds, config);
  if (!valid.ok) return valid;
  const parameters = flowParameters(flow, config);
  return success(
    parameters.initialRateMBps * seconds +
      (parameters.rateIncreaseMBpsPerSecond * seconds ** 2) / 2,
  );
}
export function transferredData(
  startSeconds: number,
  endSeconds: number,
  config: MathModelConfig = mathModelConfig,
  flow: TransferFlow = 'total',
): MathResult<number> {
  const start = validateTime(startSeconds, config);
  const end = validateTime(endSeconds, config);
  if (!start.ok) return start;
  if (!end.ok) return end;
  if (endSeconds < startSeconds)
    return failure(
      'inverted-interval',
      'El límite final no puede ser menor que el límite inicial.',
    );
  const from = accumulatedData(startSeconds, config, flow);
  const to = accumulatedData(endSeconds, config, flow);
  if (!from.ok) return from;
  if (!to.ok) return to;
  return success(to.value - from.value);
}
export function areaCurve(
  startSeconds: number,
  endSeconds: number,
  steps = 61,
  config: MathModelConfig = mathModelConfig,
  flow: TransferFlow = 'total',
): MathResult<IntegrationAreaPoint[]> {
  const interval = transferredData(startSeconds, endSeconds, config, flow);
  const resolution = validateResolution(steps);
  const baseline = accumulatedData(startSeconds, config, flow);
  if (!interval.ok) return interval;
  if (!resolution.ok) return resolution;
  if (!baseline.ok) return baseline;
  if (startSeconds === endSeconds) {
    const rate = transferRate(startSeconds, config, flow);
    if (!rate.ok) return rate;
    return success([
      {
        seconds: startSeconds,
        rateMBps: rate.value,
        accumulatedMB: baseline.value,
        baselineMB: baseline.value,
      },
    ]);
  }
  const increment = (endSeconds - startSeconds) / (steps - 1);
  const points: IntegrationAreaPoint[] = [];
  for (let index = 0; index < steps; index += 1) {
    const seconds = index === steps - 1 ? endSeconds : startSeconds + increment * index;
    const rate = transferRate(seconds, config, flow);
    const total = accumulatedData(seconds, config, flow);
    if (!rate.ok) return rate;
    if (!total.ok) return total;
    points.push({
      seconds,
      rateMBps: rate.value,
      accumulatedMB: total.value,
      baselineMB: baseline.value,
    });
  }
  return success(points);
}
export function transferCurve(
  startSeconds: number = 0,
  endSeconds: number = mathModelConfig.transfer.maximumTimeSeconds,
  steps = 61,
  config: MathModelConfig = mathModelConfig,
  flow: TransferFlow = 'total',
): MathResult<TransferPoint[]> {
  const area = areaCurve(startSeconds, endSeconds, steps, config, flow);
  return area.ok
    ? success(
        area.value.map((point) => ({
          seconds: point.seconds,
          rateMBps: point.rateMBps,
          accumulatedMB: point.accumulatedMB,
        })),
      )
    : area;
}
