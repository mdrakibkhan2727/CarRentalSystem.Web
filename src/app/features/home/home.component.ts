import { Component,inject  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { HeaderComponent } from "../../shared/components/header/header.component";
import { FooterComponent } from "../../shared/components/footer/footer.component";
import { SidebarComponent } from "../../shared/components/sidebar/sidebar.component";
import { Car } from '../../core/models/car';
import { CarService } from '../../core/services/car.service';

@Component({
  selector: 'app-home',
  imports: [HeaderComponent, FooterComponent, CommonModule, ReactiveFormsModule, SidebarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  private fb = inject(FormBuilder);
  private carService = inject(CarService);

 carModels = ['Toyota Corolla', 'Honda Civic', 'Ford Focus', 'Mazda 3'];


  filterForm: FormGroup = this.fb.group({
    startDate: [''],
    endDate: [''],
    carType: [''],
    model: [''],
  });

  AvaiableCars: Car[] = [];
  loading = false;
  error: string | null = null;

  onSubmit(): void {
    if (this.filterForm.invalid) return;

    this.loading = true;
    this.error = null;
    const filters = this.filterForm.value;

    this.carService.getAvailableCars(filters).subscribe({
      next: (cars) => {
        this.AvaiableCars = cars;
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


