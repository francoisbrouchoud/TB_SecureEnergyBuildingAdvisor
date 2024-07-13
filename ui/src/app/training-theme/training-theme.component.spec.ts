import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingThemeComponent } from './training-theme.component';

describe('TrainingThemeComponent', () => {
  let component: TrainingThemeComponent;
  let fixture: ComponentFixture<TrainingThemeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainingThemeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TrainingThemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
