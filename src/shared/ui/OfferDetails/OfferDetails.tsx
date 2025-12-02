import type { Offer } from "@entities/offer/types";
import { formatCurrency, formatDate } from "@shared/lib/utils";
import "./OfferDetails.css";

interface OfferDetailsProps {
  offer: Offer & {
    category?: string;
    object?: string;
    goal?: string;
    tracker?: string;
    geo?: string[];
  };
}

export const OfferDetails = ({ offer }: OfferDetailsProps) => {
  return (
    <div className="offer-details">
      <div className="offer-details__header">
        <h3 className="offer-details__title">Баланс</h3>
        <h3 className="offer-details__balance">
          {formatCurrency(offer.balance)}
        </h3>
      </div>
      <div className="offer-details__info">
        <div className="offer-details__row">
          <span className="offer-details__label">Дата запуска:</span>
          <span className="offer-details__value">
            {formatDate(offer.launchDate)}
          </span>
        </div>
        {offer.category && (
          <div className="offer-details__row">
            <span className="offer-details__label">Направление:</span>
            <span className="offer-details__value">{offer.category}</span>
          </div>
        )}
        {offer.object && (
          <div className="offer-details__row">
            <span className="offer-details__label">Объект:</span>
            <span className="offer-details__value">{offer.object}</span>
          </div>
        )}
        {offer.goal && (
          <div className="offer-details__row">
            <span className="offer-details__label">Цель:</span>
            <span className="offer-details__value">{offer.goal}</span>
          </div>
        )}
        {offer.tracker && (
          <div className="offer-details__row">
            <span className="offer-details__label">Трекер:</span>
            <span className="offer-details__value">{offer.tracker}</span>
          </div>
        )}
        {offer.geo && offer.geo.length > 0 && (
          <div className="offer-details__row">
            <span className="offer-details__label">Гео:</span>
            <span className="offer-details__value">{offer.geo.join(", ")}</span>
          </div>
        )}
      </div>
    </div>
  );
};
