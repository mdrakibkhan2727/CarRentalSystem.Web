import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Service } from '../models/service';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private apiUrl = `${environment.apiUrl}/services`; // Assuming /api/services

  constructor(private http: HttpClient) { }

  getScheduledServicesInNextWeeks(weeks: number): Observable<Service[]> {
    let params = new HttpParams().set('weeks', weeks.toString());
    return this.http.get<Service[]>(`${this.apiUrl}/scheduled-in-next`, { params });
  }

  // Add other service methods if needed (e.g., mark as completed)
}
