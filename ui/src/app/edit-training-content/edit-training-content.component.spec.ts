import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTrainingContentComponent } from './edit-training-content.component';

describe('EditTrainingContentComponent', () => {
  let component: EditTrainingContentComponent;
  let fixture: ComponentFixture<EditTrainingContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTrainingContentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTrainingContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
