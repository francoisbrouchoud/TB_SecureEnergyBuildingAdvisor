import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeatingDataComponent } from './heating-data.component';

describe('HeatingDataComponent', () => {
  let component: HeatingDataComponent;
  let fixture: ComponentFixture<HeatingDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeatingDataComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeatingDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
