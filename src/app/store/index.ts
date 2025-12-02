import { configureStore } from "@reduxjs/toolkit";
import offersReducer from "@entities/offer/model/offerSlice";
import metricsReducer from "@entities/metric/model/metricsSlice";

export const store = configureStore({
  reducer: {
    offers: offersReducer,
    metrics: metricsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
