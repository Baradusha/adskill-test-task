import { useAppDispatch, useAppSelector } from "@app/types/hooks";
import {
  selectSortedOffers,
  selectOffersLoading,
  selectOffersError,
  selectSortField,
  selectSortDirection,
} from "@entities/offer/model/selectors";
import { setSortField } from "@entities/offer/model/offerSlice";
import type { Offer } from "@entities/offer/types";
import { Table } from "@shared/ui/Table";
import { Loading } from "@shared/ui/Loading";
import { Error } from "@shared/ui/Error";
import { OfferDetails } from "@shared/ui/OfferDetails";
import { PlatformStatsTable } from "@shared/ui/PlatformStatsTable";
import { SortButton } from "@shared/ui/SortButton";
import { SelectAllCheckbox, SelectOfferCheckbox } from "@features/selectOffers";
import { useExpandOffer } from "@features/expandOffer";
import { OfferStatusButton } from "@features/changeOfferStatus";
import { formatCurrency, formatDate } from "@shared/lib/utils";
import "./OffersTable.css";
import { PlatformBadge } from "@/shared/ui/PlatformBadge";

export const OffersTable = () => {
  const dispatch = useAppDispatch();
  const offers = useAppSelector(selectSortedOffers);
  const loading = useAppSelector(selectOffersLoading);
  const error = useAppSelector(selectOffersError);
  const sortField = useAppSelector(selectSortField);
  const sortDirection = useAppSelector(selectSortDirection);
  const { toggleExpand, isExpanded } = useExpandOffer();

  const handleSort = (field: string) => {
    dispatch(setSortField(field as keyof Offer));
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error message={error} />;
  }

  return (
    <Table>
      <thead>
        <tr>
          <SortButton
            field="name"
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
          >
            <SelectAllCheckbox>Название офера</SelectAllCheckbox>
          </SortButton>
          <th>Площадки</th>
          <SortButton
            field="launchDate"
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
          >
            Дата запуска
          </SortButton>
          <SortButton
            field="balance"
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
          >
            Баланс
          </SortButton>
          <SortButton
            field="spent"
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
          >
            Расход
          </SortButton>
          <SortButton
            field="status"
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
          >
            Статус
          </SortButton>
        </tr>
      </thead>
      <tbody>
        {offers.map((offer) => (
          <>
            <tr
              key={offer.id}
              className={isExpanded(offer.id) ? "selected" : ""}
              onClick={() => toggleExpand(offer.id)}
            >
              <td>
                <SelectOfferCheckbox offerId={offer.id}>
                  {offer.name}
                </SelectOfferCheckbox>
              </td>
              <td>
                <div className="offers-table__platforms">
                  {offer.platforms.map((platform) => (
                    <PlatformBadge key={platform.id} platformId={platform.id} />
                  ))}
                </div>
              </td>
              <td>{formatDate(offer.launchDate)}</td>
              <td>{formatCurrency(offer.balance)}</td>
              <td>{formatCurrency(offer.spent)}</td>
              <td>
                <OfferStatusButton
                  offerId={offer.id}
                  currentStatus={offer.status}
                />
              </td>
            </tr>
            {isExpanded(offer.id) && (
              <tr
                key={`${offer.id}-details`}
                className="offers-table__details-row"
              >
                <td colSpan={8}>
                  <div className="offers-table__details-container">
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
                </td>
              </tr>
            )}
          </>
        ))}
      </tbody>
    </Table>
  );
};
