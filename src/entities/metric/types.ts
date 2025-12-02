export type MetricChangeType = 'increase' | 'decrease';

export interface Metric {
  value: number;
  change: number;
  changeType: MetricChangeType;
  previousValue: number;
}

export interface Metrics {
  expenses: Metric;
  clicks: Metric;
  cpc: Metric;
  cpa: Metric;
}

