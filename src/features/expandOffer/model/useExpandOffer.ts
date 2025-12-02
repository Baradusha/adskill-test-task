import { useAppDispatch, useAppSelector } from "@app/types/hooks";
import { selectExpandedOffer } from "@entities/offer/model/selectors";
import { setExpandedOffer } from "@entities/offer/model/offerSlice";

export const useExpandOffer = () => {
  const dispatch = useAppDispatch();
  const expandedOffer = useAppSelector(selectExpandedOffer);

  const toggleExpand = (offerId: string) => {
    if (expandedOffer === offerId) {
      dispatch(setExpandedOffer(null));
    } else {
      dispatch(setExpandedOffer(offerId));
    }
  };

  const isExpanded = (offerId: string) => expandedOffer === offerId;

  return { toggleExpand, isExpanded, expandedOffer };
};
