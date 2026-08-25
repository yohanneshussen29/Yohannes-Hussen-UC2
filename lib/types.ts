export type RequestStatus = "pending" | "approved" | "rejected";

export interface StoredDocument {
  id: string;
  name: string;
  /** Static asset path (e.g. under /public) for seed documents that bypass IndexedDB. */
  url?: string;
}

export interface LawyerRequest {
  id: string;
  lawyerName: string;
  lawyerEmail: string;
  firmName: string;
  specialty: string;
  requestMessage: string;
  documents: StoredDocument[];
  status: RequestStatus;
  createdAt: string;
}

export type SortOption = "Relevance" | "Newest" | "Top Rated";
