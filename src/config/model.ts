export const mathModelConfig = Object.freeze({
  id: 'serverlab-group4-response-transfer-v2',
  version: 'group4-alignment-2026-11',
  status: 'provisional' as const,
  assumptions:
    'Modelo hipotético educativo; no representa mediciones de un servidor real ni una capacidad operativa garantizada.',
  response: Object.freeze({
    referenceCapacityUsers: 1000,
    baseResponseMs: 100,
    growthCoefficientMs: 400,
  }),
  transfer: Object.freeze({
    maximumTimeSeconds: 60,
    inbound: Object.freeze({ initialRateMBps: 1, rateIncreaseMBpsPerSecond: 0.02 }),
    outbound: Object.freeze({ initialRateMBps: 4, rateIncreaseMBpsPerSecond: 0.1 }),
  }),
  controls: Object.freeze({
    responseThresholdsMs: Object.freeze([300, 500, 1000] as const),
    initialConcurrentUsers: 500,
    initialThresholdMs: 500,
    initialTransferTimeSeconds: 60,
    initialIntegrationStartSeconds: 0,
    initialIntegrationEndSeconds: 60,
  }),
  units: Object.freeze({
    responseTime: 'ms',
    concurrentUsers: 'usuarios',
    transferRate: 'MB/s',
    transferredData: 'MB',
    time: 's',
    firstDerivative: 'ms/usuario',
    secondDerivative: 'ms/usuario²',
  }),
});

export type MathModelConfig = typeof mathModelConfig;

/** Backward-compatible metadata for the M01 application shell. */
export const modelMetadata = Object.freeze({
  version: mathModelConfig.version,
  status: 'hipotético' as const,
  source: 'docs/MATHEMATICAL-MODEL.md',
});
