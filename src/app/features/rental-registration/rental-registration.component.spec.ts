import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalRegistrationComponent } from './rental-registration.component';

describe('RentalRegistrationComponent', () => {
  let component: RentalRegistrationComponent;
  let fixture: ComponentFixture<RentalRegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentalRegistrationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RentalRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
