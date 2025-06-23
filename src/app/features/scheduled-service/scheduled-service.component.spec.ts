import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduledServiceComponent } from './scheduled-service.component';

describe('ScheduledServiceComponent', () => {
  let component: ScheduledServiceComponent;
  let fixture: ComponentFixture<ScheduledServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScheduledServiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScheduledServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
