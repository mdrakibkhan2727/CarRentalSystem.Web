import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup,Validators  } from '@angular/forms';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { RentalService } from '../../core/services/rental.service';
import { Rental } from '../../core/models/rental';
import { QueryRentalsObject } from '../../core/helpers/query-rentals-object';
@Component({
  selector: 'app-rental-registration',
  imports: [HeaderComponent, FooterComponent, CommonModule, ReactiveFormsModule, SidebarComponent],
  templateUrl: './rental-registration.component.html',
  styleUrl: './rental-registration.component.css'
})
export class RentalRegistrationComponent {
  private fb = inject(FormBuilder);
  private rentalService = inject(RentalService);

  queryRentalsObject: QueryRentalsObject = new QueryRentalsObject('', 'FullName', true, 1, 10);
  totalRentals: number = 0; // Track total contacts for pagination


  ngOnInit(): void {
    this.loadRentals();
  }

  rentalRegistrations: Rental[] = [];
  loading = false;
  error: string | null = null;
  carTypes = ['SUV', 'Sedan', 'Hatchback', 'Convertible'];
  carModels = ['Toyota Corolla', 'Honda Civic', 'Ford Focus', 'Mazda 3'];

  rentalForm: FormGroup = this.fb.group({
      fullName: ['', [Validators.required]],
      address: ['', ],
      phone:['', [Validators.required]],
      carType: ['', [Validators.required]],
      carModel: ['', [Validators.required]],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]]
  });

  loadRentals(): void {
    this.rentalService.getRentals(this.queryRentalsObject).subscribe({
      next: (response) => {
        this.rentalRegistrations = response;
        this.totalRentals = response.count;
      },
      error: (err) => {
        console.error('Error fetching contacts:', err);

      }
    });
  }


  onSubmit(): void {
    if (this.rentalForm.invalid) return;

    this.loading = true;
    this.error = null;
    const data = this.rentalForm.value;

    this.rentalService.createRental(data).subscribe({
      next: (rental) => {
        this.rentalRegistrations = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to fetch available cars';
        console.error(err);
        this.loading = false;
      },
    });
  }
}
