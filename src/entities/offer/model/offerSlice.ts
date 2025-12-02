import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Offer, OfferStatus } from "@entities/offer/types";

interface OffersState {
  offers: Offer[];
  selectedOffers: string[];
  expandedOffer: string | null;
  sortField: keyof Offer | null;
  sortDirection: 'asc' | 'desc' | null;
  loading: boolean;
  error: string | null;
}

const initialState: OffersState = {
  offers: [],
  selectedOffers: [],
  expandedOffer: null,
  sortField: null,
  sortDirection: null,
  loading: false,
  error: null,
};

const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    setOffers: (state, action: PayloadAction<Offer[]>) => {
      state.offers = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    toggleOfferSelection: (state, action: PayloadAction<string>) => {
      const index = state.selectedOffers.indexOf(action.payload);
      if (index === -1) {
        state.selectedOffers.push(action.payload);
      } else {
        state.selectedOffers.splice(index, 1);
      }
    },
    selectAllOffers: (state) => {
      if (state.selectedOffers.length === state.offers.length) {
        state.selectedOffers = [];
      } else {
        state.selectedOffers = state.offers.map((offer) => offer.id);
      }
    },
    setExpandedOffer: (state, action: PayloadAction<string | null>) => {
      state.expandedOffer = action.payload;
    },
    setSortField: (state, action: PayloadAction<keyof Offer | null>) => {
      if (state.sortField === action.payload) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortField = action.payload;
        state.sortDirection = 'asc';
      }
    },
    clearSort: (state) => {
      state.sortField = null;
      state.sortDirection = null;
    },
    changeOfferStatus: (state, action: PayloadAction<{ id: string; status: OfferStatus }>) => {
      const offer = state.offers.find((o) => o.id === action.payload.id);
      if (offer) {
        offer.status = action.payload.status;
      }
    },
  },
});

export const {
  setOffers,
  setLoading,
  setError,
  toggleOfferSelection,
  selectAllOffers,
  setExpandedOffer,
  setSortField,
  clearSort,
  changeOfferStatus,
} = offersSlice.actions;

export default offersSlice.reducer;

