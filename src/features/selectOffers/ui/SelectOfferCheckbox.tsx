import { type ReactNode } from "react";
import { useAppDispatch, useAppSelector } from "@app/types/hooks";
import { selectSelectedOffers } from "@entities/offer/model/selectors";
import { toggleOfferSelection } from "@entities/offer/model/offerSlice";
import { Checkbox } from "@shared/ui/Checkbox";
import "./SelectOfferCheckbox.css";

interface SelectOfferCheckboxProps {
  offerId: string;
  children?: ReactNode;
}

export const SelectOfferCheckbox = ({
  offerId,
  children,
}: SelectOfferCheckboxProps) => {
  const dispatch = useAppDispatch();
  const selectedOffers = useAppSelector(selectSelectedOffers);

  const isSelected = selectedOffers.includes(offerId);

  const handleToggle = (id: string) => {
    dispatch(toggleOfferSelection(id));
  };

  return (
    <div className="select-offer-checkbox">
      <Checkbox
        id={offerId}
        checked={isSelected}
        onToggle={handleToggle}
      >
        {children}
      </Checkbox>
    </div>
  );
};
