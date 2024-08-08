import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdviceDisplayComponent } from './advice-display.component';

describe('AdviceDisplayComponent', () => {
  let component: AdviceDisplayComponent;
  let fixture: ComponentFixture<AdviceDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdviceDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdviceDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
