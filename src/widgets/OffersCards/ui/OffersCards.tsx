import { useAppSelector } from "@app/types/hooks";
import {
  selectSortedOffers,
  selectOffersLoading,
  selectOffersError,
} from "@entities/offer/model/selectors";
import { Card } from "@shared/ui/Card";
import { Loading } from "@shared/ui/Loading";
import { Error } from "@shared/ui/Error";
import { OfferDetails } from "@shared/ui/OfferDetails";
import { PlatformStatsTable } from "@shared/ui/PlatformStatsTable";
import { SelectOfferCheckbox } from "@features/selectOffers";
import { useExpandOffer } from "@features/expandOffer";
import { OfferStatusButton } from "@features/changeOfferStatus";
import { formatCurrency, formatDate } from "@shared/lib/utils";
import "./OffersCards.css";

export const OffersCards = () => {
  const offers = useAppSelector(selectSortedOffers);
  const loading = useAppSelector(selectOffersLoading);
  const error = useAppSelector(selectOffersError);
  const { toggleExpand, isExpanded } = useExpandOffer();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error message={error} />;
  }

  return (
    <div className="offers-cards">
      {offers.map((offer) => (
        <Card
          key={offer.id}
          className={`offers-card ${
            isExpanded(offer.id) ? "offers-card--expanded" : ""
          }`}
        >
          <div className="offers-card__header">
            <SelectOfferCheckbox offerId={offer.id} />
            <h4 className="offers-card__title">{offer.name}</h4>
          </div>
          <div className="offers-card__content">
            <div className="offers-card__row">
              <span className="offers-card__label">Площадки:</span>
              <div className="offers-card__platforms">
                {offer.platforms.map((platform) => (
                  <span
                    key={platform.id}
                    className="offers-card__platform"
                    style={{ backgroundColor: platform.color }}
                    title={platform.name}
                  >
                    {platform.name.charAt(0)}
                  </span>
                ))}
              </div>
            </div>
            <div className="offers-card__row">
              <span className="offers-card__label">Дата запуска:</span>
              <span className="offers-card__value">
                {formatDate(offer.launchDate)}
              </span>
            </div>
            <div className="offers-card__row">
              <span className="offers-card__label">Баланс:</span>
              <span className="offers-card__value">
                {formatCurrency(offer.balance)}
              </span>
            </div>
            <div className="offers-card__row">
              <span className="offers-card__label">Расход:</span>
              <span className="offers-card__value">
                {formatCurrency(offer.spent)}
              </span>
            </div>
            <div className="offers-card__row">
              <span className="offers-card__label">Статус:</span>
              <OfferStatusButton
                offerId={offer.id}
                currentStatus={offer.status}
              />
            </div>
          </div>
          <button
            className="offers-card__expand"
            onClick={() => toggleExpand(offer.id)}
          >
            {isExpanded(offer.id) ? "Свернуть" : "Подробнее"}
          </button>
          {isExpanded(offer.id) && (
            <div className="offers-card__details">
              <OfferDetails offer={offer} />
              <PlatformStatsTable
                platforms={offer.platforms.map((p) => ({
                  id: p.id,
                  name: p.name,
                  color: p.color,
                  balance: 0,
                  accounts: 0,
                  avgCpc: 0,
                  avgCpa: 0,
                }))}
              />
            </div>
          )}
        </Card>
      ))}
    </div>
  );
};
