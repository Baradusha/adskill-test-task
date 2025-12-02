import { useAppDispatch } from "@app/types/hooks";
import { changeOfferStatus } from "@entities/offer/model/offerSlice";
import type { OfferStatus } from "@entities/offer/types";

export const useChangeOfferStatus = () => {
  const dispatch = useAppDispatch();

  const changeStatus = (offerId: string, status: OfferStatus) => {
    dispatch(changeOfferStatus({ id: offerId, status }));
  };

  return { changeStatus };
};

