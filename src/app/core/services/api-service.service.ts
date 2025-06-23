import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly BASE_URL = 'https://api.car-rental.com';

  constructor(private http: HttpClient) {}

  // Car methods
  getAvailableCars(startDate: string, endDate: string): Observable<any> {
    return this.http.get(`${this.BASE_URL}/cars/available`, {
      params: { startDate, endDate }
    });
  }

  // Rental methods
  createRental(rentalData: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/rentals`, rentalData);
  }

  getRentals(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/rentals`);
  }

  updateRental(id: string, updateData: any): Observable<any> {
    return this.http.patch(`${this.BASE_URL}/rentals/${id}`, updateData);
  }

  cancelRental(id: string): Observable<any> {
    return this.http.delete(`${this.BASE_URL}/rentals/${id}`);
  }

  // Statistics methods
  getMostRentedCar(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/statistics/most-rented`);
  }

  getUtilizationPercentage(startDate: string, endDate: string): Observable<any> {
    return this.http.get(`${this.BASE_URL}/statistics/utilization`, {
      params: { startDate, endDate }
    });
  }

  // Service methods
  getCarsNeedingService(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/service/upcoming`);
  }
}
