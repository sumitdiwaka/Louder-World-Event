export interface VenueOption {
  venueName: string;
  location: string;
  estimatedCost: string;
  whyItFits: string;
}

export interface VenueProposal {
  indian: VenueOption;
  international: VenueOption;
}

export interface EventSearch {
  _id?: string;
  userQuery: string;
  proposal: VenueProposal;
  createdAt: Date;
}

export interface ApiResponse {
  success: boolean;
  data?: EventSearch;
  error?: string;
}

export interface HistoryResponse {
  success: boolean;
  data?: EventSearch[];
  error?: string;
}