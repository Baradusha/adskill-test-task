import { useEffect } from "react";
import { useAppDispatch } from "@app/types/hooks";
import {
  setOffers,
  setLoading as setOffersLoading,
  setError as setOffersError,
} from "@entities/offer/model/offerSlice";
import {
  setMetrics,
  setLoading as setMetricsLoading,
  setError as setMetricsError,
} from "@entities/metric/model/metricsSlice";
import type { Offer } from "@entities/offer/types";
import type { Metrics } from "@entities/metric/types";
import { fetchMockData } from "@shared/api/mockData";
import { OffersTable } from "@widgets/OffersTable";
import { OffersCards } from "@widgets/OffersCards";
import "./Dashboard.css";

export const Dashboard = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const loadData = async () => {
      dispatch(setOffersLoading(true));
      dispatch(setMetricsLoading(true));
      try {
        const data = await fetchMockData();
        dispatch(setOffers(data.offers as Offer[]));
        dispatch(setMetrics(data.currentMetrics as Metrics));
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Ошибка загрузки данных";
        dispatch(setOffersError(errorMessage));
        dispatch(setMetricsError(errorMessage));
      }
    };

    loadData();
  }, [dispatch]);

  return (
    <div className="dashboard">
      <div className="dashboard__offers">
        <h2 className="dashboard__section-title">Офферы</h2>
        <OffersTable />
        <OffersCards />
      </div>
    </div>
  );
};
