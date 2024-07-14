import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TrainingService } from '../services/training.services';
import { User } from '../models/user.model';
import { TrainingContent, TrainingPage } from '../models/training-content.model';
import { TrainingProgress } from '../models/training-progess.model';

@Component({
  selector: 'app-training-content',
  standalone: true,
  imports: [MatButtonModule, MatProgressBarModule, MatToolbarModule, CommonModule, MatIconModule, RouterLink],
  templateUrl: './training-content.component.html',
  styleUrls: ['./training-content.component.css']
})
export class TrainingContentComponent implements OnInit {
  contentId: number = 0;
  pageIndex: number = 1;
  pages: TrainingPage[] = [];
  user: User | undefined;
  trainingProgress: TrainingProgress | undefined;
  trainingContent: TrainingContent | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainingService: TrainingService
  ) { }

  ngOnInit(): void {
    // fixed for dev
    const userId = 5; 
    this.contentId = parseInt(this.route.snapshot.paramMap.get('id') ?? '0', 10);
    this.pageIndex = parseInt(this.route.snapshot.paramMap.get('page') ?? '1', 10);
   
    this.trainingService.getUser(userId).subscribe(user => {
      console.warn('User loaded:', user);
      this.user = user;
      this.initializeContentAndProgress();
    });

    
  }

  initializeContentAndProgress() {
    if (this.user && this.contentId) {
      this.trainingService.getTrainingContentById(this.contentId).subscribe(data => {
        this.trainingContent = data;
        try {
          this.pages = JSON.parse(data.pagesContent).pages;
        } catch (error) {
          console.error('Erreur de chargement du contenu de formation', error);
        }

        console.warn('Training content:', this.trainingContent.trainingContentId, 'user:', this.user?.userId);
        if(this.pageIndex !== 0){
          this.trainingService.getUserTrainingProgress(this.user!.userId, this.trainingContent.trainingContentId).subscribe({
            next: (progress) => {
              console.warn("ma progression" + progress.page);
              if (progress) {
                this.trainingProgress = progress;
                this.pageIndex = progress.page;
              } else {
                console.error("Progression introuvable");
              }
            }
          }); 
        }
        
      });
     
    }
  }

  initializeProgress() {
    this.trainingProgress = {
      trainingProgressId: 0,
      page: this.pageIndex,
      progression: 0,
      userId: this.user!.userId,
      trainingContentId: this.trainingContent!.trainingContentId
    };
    
    // Appel au service pour sauvegarder la nouvelle progression
    this.trainingService.createTrainingProgress(this.trainingProgress).subscribe({
      next: (response) => {
        this.trainingProgress!.trainingProgressId = response.trainingProgressId;
        console.warn(response.trainingProgressId)
        console.warn(this.trainingProgress?.trainingProgressId);
      },
      error: (err) => {
        console.error("Erreur à la création de la progression : ", err);
      }
    });
  }

  nextPage() {
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex++;
      this.updateProgress()
    }
  }

  prevPage() {
    if (this.pageIndex > 0) {
      this.pageIndex--;
      this.updateProgress();
    }
  }

  completeTraining() {
    this.router.navigate(['/']);
  }

  handleButtonClick() {
    if (this.pageIndex === this.pages.length - 1) {
      this.completeTraining();
    } else {
      this.nextPage();
    }
  }

  getProgress() {
    return ((this.pageIndex + 1) / this.pages.length) * 100;
  }

  updateProgress() {
    if (this.trainingProgress) {
      const progress: TrainingProgress = {
        trainingProgressId: this.trainingProgress.trainingProgressId,
        progression: 0, //TODO: update progression
        page: this.pageIndex,
        userId: this.trainingProgress.userId,
        trainingContentId: this.trainingProgress.trainingContentId
      };

      this.trainingService.updateTrainingProgress(progress).subscribe(() => {
        console.warn("mise à jour de la progression");
      }, error => {
        console.error("Err:", error);
      });
      
    }
    else {
      console.warn("initialisation de la progression");
      this.initializeProgress();
    }
  }
}
