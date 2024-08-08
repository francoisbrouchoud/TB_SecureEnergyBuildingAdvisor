import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TrainingService } from '../../services/training.service';
import { AuthService } from '../../services/auth.service';
import { TrainingContent, TrainingPage } from '../../models/training-content.model';
import { DomSanitizer } from '@angular/platform-browser';
import DOMPurify from 'dompurify';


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
  isLoggedIn: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainingService: TrainingService,
    private authService: AuthService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    // Get the content id form the route
    this.contentId = parseInt(this.route.snapshot.paramMap.get('id') ?? '0', 10);
    this.isLoggedIn = this.authService.isLoggedIn();
    this.loadTrainingContent();
  }

  // load the training content by id
  loadTrainingContent(): void {
    this.trainingService.getTrainingContentById(this.contentId).subscribe(data => {
      this.trainingContent = data;
      try {
        // get data and sanitize html with DOMPurify
        this.pages = JSON.parse(data.pagesContent).pages.map((page: any) => ({
          content: this.sanitizer.bypassSecurityTrustHtml(DOMPurify.sanitize(page.content))
        }));
      } catch (error) {
        console.error('Erreur de chargement du contenu de formation', error);
      }
    });
  }

  // Go to next page
  nextPage(): void {
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex++;
     
    }
  }

  // Go to previous page
  prevPage(): void {
    if (this.pageIndex > 0) {
      this.pageIndex--;
    }
  }

  // Mark the training as completed
  completeTraining(): void {
    if (this.isLoggedIn) {
      this.trainingService.markTrainingAsCompleted(this.contentId).subscribe({
        next: () => console.log('Formation terminée'),
        error: (error) => console.error('Erreur de mise à jour de la progression', error)
      });
      this.router.navigate(['/training-theme', this.trainingContent?.path], { queryParams: { reload: true } });
    } else {
      this.router.navigate(['/training-theme', this.trainingContent?.path]);
    }
  }

  // Button click either to go next page or complete training
  handleButtonClick(): void {
    if (this.pageIndex === this.pages.length - 1) {
      this.completeTraining();
    } else {
      this.nextPage();
    }
  }
}
