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
    this.contentId = parseInt(this.route.snapshot.paramMap.get('id') ?? '0', 10);
    this.pageIndex = parseInt(this.route.snapshot.paramMap.get('page') ?? '0', 10);
    this.isLoggedIn = this.authService.isLoggedIn();
    this.loadTrainingContent();
  }

  loadTrainingContent(): void {
    this.trainingService.getTrainingContentById(this.contentId).subscribe(data => {
      this.trainingContent = data;
      try {
        this.pages = JSON.parse(data.pagesContent).pages.map((page: any) => ({
          content: this.sanitizer.bypassSecurityTrustHtml(DOMPurify.sanitize(page.content))
        }));
      } catch (error) {
        console.error('Erreur de chargement du contenu de formation', error);
      }
    });
  }


  nextPage(): void {
    console.warn(this.pageIndex);
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex++;
     
    }
  }

  prevPage(): void {
    if (this.pageIndex > 0) {
      this.pageIndex--;
    }
  }

  completeTraining(): void {
    console.error('form' + this.isLoggedIn);
    if (this.isLoggedIn) {
     console.error('form' + this.isLoggedIn);
      this.trainingService.markTrainingAsCompleted(this.contentId).subscribe(
        () => console.log('Formation terminée'),
        error => console.error('Erreur de mise à jour de la progression', error)
      );
    }
    this.router.navigate(['/training-theme', this.trainingContent?.path], { queryParams: { reload: true } });
    
  }

  handleButtonClick(): void {
    if (this.pageIndex === this.pages.length - 1) {
      this.completeTraining();
    } else {
      this.nextPage();
    }
  }
}
