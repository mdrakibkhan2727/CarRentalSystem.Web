export interface Car {
  id: string; // Guid
  type: string;
  model: string;
  lastServiceDate: Date; // Or string if API returns ISO date string
}
