import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { TrainingService } from '../services/training.services';
import { TrainingContent } from '../models/training-content.model';
import { TrainingProgress } from '../models/training-progess.model';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  selector: 'app-training-topic',
  standalone: true,
  imports: [NgFor, NgIf, TitleCasePipe, RouterModule, MatCardModule, MatButtonModule, MatToolbarModule, MatIconModule, MatTooltip],
  templateUrl: './training-topic.component.html',
  styleUrls: ['./training-topic.component.css']
})
export class TrainingTopicComponent implements OnInit {
  topic: string = '';
  topics: TrainingContent[] = [];
  progresses: TrainingProgress[] = [];

  constructor(
    private route: ActivatedRoute,
    private trainingService: TrainingService
  ) {}

  ngOnInit(): void {
    const topicParam = this.route.snapshot.paramMap.get('topic');
    this.topic = topicParam ? topicParam : '';

    if (this.topic) {
      this.loadTopics(this.topic);
    }

    this.loadAllProgresses();
  }

  loadTopics(topic: string) {
    this.trainingService.getTrainingContentsByTheme(topic).subscribe(
      (data: TrainingContent[]) => {
        this.topics = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des sujets:', error);
      }
    );
  }

  loadAllProgresses() {
    this.trainingService.getAllProgresses().subscribe(
      (data: TrainingProgress[]) => {
        this.progresses = data;
        console.warn('Progressions chargées:', this.progresses);
      },
      (error) => {
        console.error('Erreur lors du chargement des progressions:', error);
      }
    );
  }

  hasProgress(trainingContentId: number): boolean {
    return this.progresses.some(p => p.trainingContentId === trainingContentId);
  }

  getResumeLink(trainingContentId: number): string {
    const progress = this.progresses.find(p => p.trainingContentId === trainingContentId);
    const pageIndex = progress ? progress.currentPageIndex : 0;
    return `/training-theme/${this.topic}/${trainingContentId}/-1`;
  }
}
