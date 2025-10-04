export interface HistoricalEvent {
  event: string;
  date: string; // ISO string
  location: string;
  summary?: string;
  referenceUrl?: string;
}

export interface EducationalContent {
  historicalEvents: HistoricalEvent[];
}
