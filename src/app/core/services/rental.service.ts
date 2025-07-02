import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Rental, UpdateRentalDto } from '../models/rental';
import { environment } from '../../../environments/environment';
import { QueryRentalsObject } from '../helpers/query-rentals-object';

@Injectable({
  providedIn: 'root'
})
export class RentalService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

  createRental(_data: Rental): Observable<Rental> {
    return this.http.post<Rental>(this.apiUrl + '/rentals/registerRental', _data);
  }

  getRentals(queryRentalsObject: QueryRentalsObject): Observable<any> {

      const params = new HttpParams()
    .set('searchTerm', queryRentalsObject.SearchTerm || '')
    .set('sortBy', queryRentalsObject.SortBy || '')
    .set('isDescending', queryRentalsObject.IsDescending.toString())
    .set('pageNumber', queryRentalsObject.PageNumber.toString())
    .set('pageSize', queryRentalsObject.PageSize.toString());

    return this.http
              .get<Rental[]>(this.apiUrl + '/rentals/get-all-registerRental',{ params })
              .pipe(map((response) => response))
  }

  getRentalById(id: string): Observable<Rental> {
    return this.http.get<Rental>(`${this.apiUrl}/${id}`);
  }

  updateRental(id: number, _data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/rentals/registerRental/${id}`, _data);
  }

  deleteRental(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/rentals/delete-registerRental/${id}`);
  }

}
