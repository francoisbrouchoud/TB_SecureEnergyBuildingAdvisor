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
  topic: string = 'electricite';
  content: string = '';
  pageIndex: number = 0;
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
    const userId = 1; 

    this.trainingService.getUser(userId).subscribe(user => {
      console.log('User loaded:', user);
      this.user = user;
      this.initializeContentAndProgress();
    });


    this.topic = this.route.snapshot.paramMap.get('topic') as string;
    this.content = this.route.snapshot.paramMap.get('content') ?? '';
  }

  initializeContentAndProgress() {
    if (this.user && this.content) {
      this.trainingService.getTrainingContent(this.content).subscribe(data => {
        console.log('Training content loaded:', data);
        this.trainingContent = data;
        try {
          const parsedData = typeof data.pagesContent === 'string' ? JSON.parse(data.pagesContent) : data.pagesContent;
          this.pages = parsedData.pages;
        } catch (error) {
          console.error('Error parsing pages content:', error);
        }

        this.trainingService.getUserTrainingProgress(this.user!.userId, this.trainingContent.trainingContentId).subscribe(progress => {
          console.log('Training progress loaded:', progress);
          if (progress) {
            this.trainingProgress = progress;
            this.pageIndex = progress.page;
          } else {
            this.trainingProgress = {
              trainingProgressId: 0,
              page: 0,
              progression: 0,
              userId: this.user!.userId,
              trainingContentId: 1
            };
          }
        });
      });
    }
  }

  nextPage() {
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex++;
      this.updateProgress();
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
        page: this.pageIndex,
        progression: this.getProgress(),
        userId: this.trainingProgress.userId,
        trainingContentId: this.trainingProgress.trainingContentId
      };

      if (progress.trainingProgressId === 0) {
        this.trainingService.createTrainingProgress(progress).subscribe(() => {
          console.log("nouvelle progression créée");
        }, error => {
          console.error("err:", error);
        });
      } else {
        this.trainingService.updateTrainingProgress(progress).subscribe(() => {
          console.log("mise à jour de la progression");
        }, error => {
          console.error("Err:", error);
        });
      }
    }
  }
}
