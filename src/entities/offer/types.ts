export type OfferStatus = 'active' | 'stopped' | 'paused';

export interface Platform {
  id: string;
  name: string;
  color: string;
}

export interface Offer {
  id: string;
  name: string;
  status: OfferStatus;
  launchDate: string;
  balance: number;
  spent: number;
  platforms: Platform[];
}

export interface OfferDetails extends Offer {
  category?: string;
  object?: string;
  goal?: string;
  tracker?: string;
  geo?: string[];
}

