import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rental, CreateRentalDto, UpdateRentalDto } from '../models/rental';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RentalService {
  private apiUrl = `${environment.apiUrl}/rentals`; // Assuming /api/rentals

  constructor(private http: HttpClient) { }

  createRental(rentalDto: CreateRentalDto): Observable<Rental> {
    return this.http.post<Rental>(this.apiUrl, rentalDto);
  }

  getRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(this.apiUrl);
  }

  getRentalById(id: string): Observable<Rental> {
    return this.http.get<Rental>(`${this.apiUrl}/${id}`);
  }

  updateRental(id: string, rentalDto: UpdateRentalDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, rentalDto);
  }

  cancelRental(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
