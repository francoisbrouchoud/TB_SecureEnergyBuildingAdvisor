import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TrainingService } from '../services/training.services';
import { AuthService } from '../services/auth.service';
import { TrainingContent, TrainingPage } from '../models/training-content.model';
import { TrainingProgress } from '../models/training-progess.model';

@Component({
  selector: 'app-training-content',
  standalone: true,
  imports: [MatButtonModule, MatProgressBarModule, MatToolbarModule, CommonModule, MatIconModule],
  templateUrl: './training-content.component.html',
  styleUrls: ['./training-content.component.css']
})
export class TrainingContentComponent implements OnInit {
  contentId: number = 0;
  pageIndex: number = 0;
  pages: TrainingPage[] = [];
  trainingContent: TrainingContent | undefined;
  userId: string | null = null;
  progress: TrainingProgress | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainingService: TrainingService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.contentId = parseInt(this.route.snapshot.paramMap.get('id') ?? '0', 10);
    this.pageIndex = parseInt(this.route.snapshot.paramMap.get('page') ?? '0', 10);
    this.loadTrainingContent();
  }

  loadTrainingContent(): void {
    this.trainingService.getTrainingContentById(this.contentId).subscribe(data => {
      this.trainingContent = data;
      console.warn(this.pageIndex);
      try {
        this.pages = JSON.parse(data.pagesContent).pages;
        if(this.pageIndex == -1) {
          this.loadProgress();
        }
      } catch (error) {
        console.error('Erreur de chargement du contenu de formation', error);
      }
    });
  }


  createInitialProgress(): void {
    this.progress = {
      progressId: 0,
      userId: this.authService.getUserIdFromToken() ?? '', 
      trainingContentId: this.contentId,
      currentPageIndex: this.pageIndex
    };

    this.trainingService.updateProgress(this.progress).subscribe(
      () => console.log('Nouvelle progression créée'),
      error => console.error('Erreur de création de la nouvelle progression', error)
    );
  }

  loadProgress(): void {
    this.trainingService.getProgress(this.contentId).subscribe(
      progress => {
        this.progress = progress;
        if (progress) {
          this.pageIndex = progress.currentPageIndex;
        }
      },
      error => {
        console.warn('Erreur de chargement de la progression', error);
        this.createInitialProgress();
      }
    );
  }

  updateProgress(): void {
    if (this.authService.isLoggedIn() && this.progress) {
      this.progress.currentPageIndex = this.pageIndex;

      console.warn(this.progress);

      this.trainingService.updateProgress(this.progress).subscribe(
        () => console.warn('Progression mise à jour'),
        error => console.warn('Erreur de mise à jour de la progression', error)
      );
    }
  }

  nextPage(): void {
    console.warn(this.pageIndex);
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex++;
      console.warn("nextPage");
      this.updateProgress();
     
    }
  }

  prevPage(): void {
    if (this.pageIndex > 0) {
      this.pageIndex--;
      this.updateProgress();
    }
  }

  completeTraining(): void {
    this.router.navigate(['/training-theme/' + this.trainingContent?.path]);
  }

  handleButtonClick(): void {
    if (this.pageIndex === this.pages.length - 1) {
      this.completeTraining();
    } else {
      this.nextPage();
    }
  }
}
