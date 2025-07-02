import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormsModule, FormGroup,Validators  } from '@angular/forms';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { RentalService } from '../../core/services/rental.service';
import { Rental } from '../../core/models/rental';
import { QueryRentalsObject } from '../../core/helpers/query-rentals-object';
@Component({
  selector: 'app-rental-registration',
  imports: [HeaderComponent, FooterComponent, CommonModule, ReactiveFormsModule,FormsModule, SidebarComponent],
  templateUrl: './rental-registration.component.html',
  styleUrl: './rental-registration.component.css'
})
export class RentalRegistrationComponent {
  private fb = inject(FormBuilder);
  private rentalService = inject(RentalService);

  queryRentalsObject: QueryRentalsObject = new QueryRentalsObject('', 'FullName', true, 1, 10);
  totalRentals: number = 1;
  totalPages: number = 1;
  currentPage: number = 1;

  rentalRegistrations: Rental[] = [];
  loading = false;
  error: string | null = null;
  carTypes = ['SUV', 'Sedan', 'Hatchback', 'Convertible'];
  carModels = ['Toyota Corolla', 'Honda Civic', 'Ford Focus', 'Mazda 3'];
  selectedRental: Rental | null = null;

  ngOnInit(): void {
    this.loadRentals();
  }

  rentalForm: FormGroup = this.fb.group({
      fullName: ['', [Validators.required]],
      address: ['', ],
      phone:['', [Validators.required]],
      carType: ['', [Validators.required]],
      carModel: ['', [Validators.required]],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]]
  });

  onSearch(): void {
    this.queryRentalsObject.PageNumber = 1;
    this.loadRentals();
  }

  getPaginationPages(): number[] {
    const total = this.totalPages;
    const current = this.queryRentalsObject.PageNumber;
    const delta = 2;

    const range: number[] = [];
    const rangeWithDots: number[] = [];
    let lastPage: number | undefined;

    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
        range.push(i);
      }
    }

    for (let page of range) {
      if (lastPage !== undefined) {
        if (page - lastPage === 2) {
          rangeWithDots.push(lastPage + 1);
        } else if (page - lastPage > 2) {
          rangeWithDots.push(-1);
        }
      }
      rangeWithDots.push(page);
      lastPage = page;
    }

    // console.log('Pagination pages generated:', rangeWithDots);
    return rangeWithDots;
  }


  loadRentals(): void {
    this.rentalService.getRentals(this.queryRentalsObject).subscribe({
      next: (response) => {
        this.rentalRegistrations = response;
        this.totalRentals = response.count;
        this.totalPages = Math.ceil(this.totalRentals / this.queryRentalsObject.PageSize);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching contacts:', err);
        this.loading = false;
      }
    });
  }

  deleteRental(rental: Rental): void {
  if (!confirm(`Are you sure you want to delete rental for ${rental.fullName}?`)) {
    return;
  }

  this.loading = true;
  this.rentalService.deleteRental(rental.id).subscribe({
    next: () => {
      this.loadRentals(); // refresh list after deletion
      this.loading = false;
    },
    error: (err) => {
      console.error('Failed to delete rental:', err);
      this.error = 'Failed to delete rental';
      this.loading = false;
    }
  });
}

  editRental(rental: Rental): void {
    this.selectedRental = rental;
    this.rentalForm.patchValue({
      fullName: rental.fullName,
      address: rental.address,
      phone: rental.phone,
      carType: rental.carType,
      carModel: rental.carModel,
      startDate: rental.startDate,
      endDate: rental.endDate
    });
  }

  resetForm(): void {
    this.rentalForm.reset();
    this.selectedRental = null;
  }

  onSubmit(): void {
    if (this.rentalForm.invalid) return;

    this.loading = true;
    this.error = null;
    const data = this.rentalForm.value;

    if (this.selectedRental) {
      // Edit mode
      this.rentalService.updateRental(this.selectedRental.id, data).subscribe({
        next: () => {
          this.loadRentals();
          this.loading = false;
          this.resetForm();
        },
        error: (err) => {
          this.error = 'Failed to update rental';
          console.error(err);
          this.loading = false;
        }
      });
    } else {
      // Add mode
      this.rentalService.createRental(data).subscribe({
        next: () => {
          this.loadRentals();
          this.loading = false;
          this.resetForm();
        },
        error: (err) => {
          this.error = 'Failed to create rental';
          console.error(err);
          this.loading = false;
        }
      });
    }
  }

    // Pagination: go to the selected page
  onPageChange(page: number): void {
    if (page > 0 ) {
      this.queryRentalsObject.PageNumber = page;
      this.loadRentals();
    }

  }

  // Pagination: change page size
  onPageSizeChange(pageSize: number): void {
    this.queryRentalsObject.PageSize = +pageSize;
    this.queryRentalsObject.PageNumber = 1;
    this.loadRentals();
  }
}
