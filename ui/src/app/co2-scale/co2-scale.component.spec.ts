import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CO2ScaleComponent } from './co2-scale.component';

describe('CO2ScaleComponent', () => {
  let component: CO2ScaleComponent;
  let fixture: ComponentFixture<CO2ScaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CO2ScaleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CO2ScaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
