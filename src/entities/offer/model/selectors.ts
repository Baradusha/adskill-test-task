import type { RootState } from "@app/store";
import type { Offer } from "@entities/offer/types";

export const selectAllOffers = (state: RootState): Offer[] => state.offers.offers;
export const selectSelectedOffers = (state: RootState): string[] => state.offers.selectedOffers;
export const selectExpandedOffer = (state: RootState): string | null => state.offers.expandedOffer;
export const selectSortField = (state: RootState): keyof Offer | null => state.offers.sortField;
export const selectSortDirection = (state: RootState): 'asc' | 'desc' | null => state.offers.sortDirection;
export const selectOffersLoading = (state: RootState): boolean => state.offers.loading;
export const selectOffersError = (state: RootState): string | null => state.offers.error;

export const selectOfferById = (state: RootState, id: string): Offer | undefined => {
  return state.offers.offers.find((offer) => offer.id === id);
};

export const selectSortedOffers = (state: RootState): Offer[] => {
  const offers = [...state.offers.offers];
  const { sortField, sortDirection } = state.offers;

  if (!sortField || !sortDirection) {
    return offers;
  }

  return offers.sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (aValue === undefined || bValue === undefined) {
      return 0;
    }

    let comparison = 0;
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      comparison = aValue.localeCompare(bValue, 'ru');
    } else if (typeof aValue === 'number' && typeof bValue === 'number') {
      comparison = aValue - bValue;
    }

    return sortDirection === 'asc' ? comparison : -comparison;
  });
};

