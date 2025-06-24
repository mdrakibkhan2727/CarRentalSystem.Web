import { Injectable,Inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car';
import { environment } from '../../../environments/environment';
import { SERVER_URL } from '../../app.config';
@Injectable({
  providedIn: 'root'
})
export class CarService {
  private apiUrl = `${environment.apiUrl}/cars`;

  constructor(
    private http: HttpClient,
    @Inject(SERVER_URL) private baseUrl: string
  ) { }
  getAvailableCars(filters: {
    startDate: string;
    endDate: string;
    carType?: string;
    model?: string;
  }): Observable<Car[]> {
    let params = new HttpParams()
      .set('startDate', filters.startDate)
      .set('endDate', filters.endDate);

    if (filters.carType) {
      params = params.set('carType', filters.carType);
    }
    if (filters.model) {
      params = params.set('model', filters.model);
    }

    return this.http.get<Car[]>(`${this.baseUrl}/available-cars`, { params });
  }


  // getCarById(id: string): Observable<Car> {
  //   return this.http.get<Car>(`${this.apiUrl}/${id}`);
  // }

  // // Add other methods like getAllCars if needed
  // getAllCars(): Observable<Car[]> {
  //   return this.http.get<Car[]>(this.apiUrl);
  // }
}
