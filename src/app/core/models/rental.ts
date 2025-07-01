export interface Rental {
  id:number;
  fullName: string;
  address: string;
  phone: string;
  carType: string;
  carModel: string;
  startDate: Date;
  endDate: Date;
}

// For request body
export interface CreateRentalDto {
  id:string;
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
