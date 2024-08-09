import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TrainingService } from '../../services/training.service';
import { MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-edit-training-content',
  templateUrl: './edit-training-content.component.html',
  styleUrls: ['./edit-training-content.component.css'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule]
})
export class EditTrainingContentComponent implements OnInit {
  trainingContentForm!: FormGroup;
  trainingId!: number;

  constructor(
    private fb: FormBuilder,
    private trainingService: TrainingService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.trainingId = +this.route.snapshot.paramMap.get('id')!;
    this.initializeForm();

    if (this.trainingId) {
      this.trainingService.getTrainingContentById(this.trainingId).subscribe(trainingContent => {
        this.trainingContentForm.patchValue(trainingContent);
      });
    }
  }

  initializeForm() {
    this.trainingContentForm = this.fb.group({
      trainingContentId: [null],
      title: ['', Validators.required],
      pagesContent: ['', Validators.required],
      path: ['', Validators.required],
      theme: ['', Validators.required],
      imagePath: ['', Validators.required],
      description: ['', Validators.required],
      imageSource: ['', Validators.required]
    });
  }

  // Update training content
  onSubmit() {
    if (this.trainingContentForm.valid) {
      this.trainingService.updateTrainingContent(this.trainingContentForm.value).subscribe(() => {
        this.snackBar.open('Formation mise à jour avec succès.', 'Fermer', {
          duration: 5000,
          horizontalPosition: 'center',
        });
        this.router.navigate(['/admin']);
      });
    }
  }
}