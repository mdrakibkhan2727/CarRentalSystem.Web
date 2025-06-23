import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = `${environment.apiUrl}/customers`; // Assuming /api/customers

  constructor(private http: HttpClient) { }

  createCustomer(customer: Omit<Customer, 'id'>): Observable<Customer> {
    return this.http.post<Customer>(this.apiUrl, customer);
  }

  getCustomerByIdString(customerIdString: string): Observable<Customer> {
    return this.http.get<Customer>(`${this.apiUrl}/byidstring/${customerIdString}`);
  }

  // Add other methods if needed
}
