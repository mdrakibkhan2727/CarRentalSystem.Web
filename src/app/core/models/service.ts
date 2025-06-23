export interface Service {
  id: string; // Guid
  carId: string; // Guid
  scheduledDate: Date; // Or string
  durationDays: number;
  isCompleted: boolean;
}
