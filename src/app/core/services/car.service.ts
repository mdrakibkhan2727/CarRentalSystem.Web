import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private apiUrl = `${environment.apiUrl}/cars`; // Assuming /api/cars

  constructor(private http: HttpClient) { }

  getAvailableCars(startDate: Date, endDate: Date, carType?: string, carModel?: string): Observable<Car[]> {
    let params = new HttpParams()
      .set('startDate', startDate.toISOString())
      .set('endDate', endDate.toISOString());

    if (carType) {
      params = params.set('type', carType);
    }
    if (carModel) {
      params = params.set('model', carModel);
    }

    return this.http.get<Car[]>(`${this.apiUrl}/available`, { params });
  }

  getCarById(id: string): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${id}`);
  }

  // Add other methods like getAllCars if needed
  getAllCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.apiUrl);
  }
}
