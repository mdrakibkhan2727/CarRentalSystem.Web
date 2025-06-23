export interface Rental {
  id: string; // Guid
  customerId: string; // Guid
  carId: string; // Guid
  startDate: Date; // Or string
  endDate: Date; // Or string
}

// For request body
export interface CreateRentalDto {
  customerId: string;
  carId: string;
  startDate: Date;
  endDate: Date;
}

export interface UpdateRentalDto {
  startDate?: Date;
  endDate?: Date;
  carId?: string;
}
