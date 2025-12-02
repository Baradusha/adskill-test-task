import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Metrics } from "@entities/metric/types";

interface MetricsState {
  metrics: Metrics | null;
  loading: boolean;
  error: string | null;
}

const initialState: MetricsState = {
  metrics: null,
  loading: false,
  error: null,
};

const metricsSlice = createSlice({
  name: 'metrics',
  initialState,
  reducers: {
    setMetrics: (state, action: PayloadAction<Metrics>) => {
      state.metrics = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setMetrics, setLoading, setError } = metricsSlice.actions;

export default metricsSlice.reducer;

