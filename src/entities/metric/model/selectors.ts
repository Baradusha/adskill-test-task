import type { RootState } from "@app/store";
import type { Metrics } from "@entities/metric/types";

export const selectMetrics = (state: RootState): Metrics | null => state.metrics.metrics;
export const selectMetricsLoading = (state: RootState): boolean => state.metrics.loading;
export const selectMetricsError = (state: RootState): string | null => state.metrics.error;

