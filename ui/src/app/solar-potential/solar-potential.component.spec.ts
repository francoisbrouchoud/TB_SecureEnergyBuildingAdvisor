import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolarPotentialComponent } from './solar-potential.component';

describe('SolarPotentialComponent', () => {
  let component: SolarPotentialComponent;
  let fixture: ComponentFixture<SolarPotentialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolarPotentialComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolarPotentialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
