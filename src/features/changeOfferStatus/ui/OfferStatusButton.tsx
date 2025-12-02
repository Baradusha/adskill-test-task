import { useState, useRef, useEffect } from "react";
import { useChangeOfferStatus } from "../model/useChangeOfferStatus";
import type { OfferStatus } from "@entities/offer/types";
import { Badge } from "@shared/ui/Badge";
import moreIcon from "@assets/More.svg";
import "./OfferStatusButton.css";

interface OfferStatusButtonProps {
  offerId: string;
  currentStatus: OfferStatus;
}

const statusOptions: { value: OfferStatus; label: string }[] = [
  { value: "active", label: "Активный" },
  { value: "paused", label: "Приостановлен" },
  { value: "stopped", label: "Остановлен" },
];

const getStatusBadge = (status: OfferStatus) => {
  const statusMap = {
    active: { label: "Активный", variant: "success" as const },
    stopped: { label: "Остановлен", variant: "error" as const },
    paused: { label: "Приостановлен", variant: "warning" as const },
  };

  const statusInfo = statusMap[status];
  return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
};

export const OfferStatusButton = ({
  offerId,
  currentStatus,
}: OfferStatusButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { changeStatus } = useChangeOfferStatus();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // Предотвращаем раскрытие строки при клике
    setIsOpen(!isOpen);
  };

  const handleStatusSelect = (
    e: React.MouseEvent<HTMLButtonElement>,
    status: OfferStatus
  ) => {
    e.stopPropagation();
    if (status !== currentStatus) {
      changeStatus(offerId, status);
    }
    setIsOpen(false);
  };

  return (
    <div className="offer-status-container" ref={dropdownRef}>
      {getStatusBadge(currentStatus)}
      <div className="offer-status-dropdown">
        <button
          className="offer-status-button"
          onClick={handleButtonClick}
          type="button"
          aria-label="Изменить статус оффера"
          aria-expanded={isOpen}
        >
          <img src={moreIcon} alt="" className="offer-status-button__icon" />
        </button>
        {isOpen && (
          <div className="offer-status-dropdown__menu">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                className={`offer-status-dropdown__item ${
                  option.value === currentStatus &&
                  "offer-status-dropdown__item--active"
                }`}
                onClick={(e) => handleStatusSelect(e, option.value)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
