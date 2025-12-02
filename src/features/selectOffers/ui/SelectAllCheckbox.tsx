import { type ReactNode, useRef, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@app/types/hooks";
import {
  selectAllOffers,
  selectSelectedOffers,
} from "@entities/offer/model/selectors";
import { selectAllOffers as selectAllAction } from "@entities/offer/model/offerSlice";
import { Checkbox } from "@shared/ui/Checkbox";
import "./SelectAllCheckbox.css";

interface SelectAllCheckboxProps {
  children?: ReactNode;
}

export const SelectAllCheckbox = ({ children }: SelectAllCheckboxProps) => {
  const dispatch = useAppDispatch();
  const offers = useAppSelector(selectAllOffers);
  const selectedOffers = useAppSelector(selectSelectedOffers);
  const checkboxRef = useRef<HTMLInputElement>(null);

  const isAllSelected =
    offers.length > 0 && selectedOffers.length === offers.length;
  const isIndeterminate =
    selectedOffers.length > 0 && selectedOffers.length < offers.length;

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  const handleChange = () => {
    dispatch(selectAllAction());
  };

  return (
    <div className="select-all-checkbox">
      <Checkbox
        ref={checkboxRef}
        checked={isAllSelected}
        onChange={handleChange}
      />
      {children}
    </div>
  );
};
