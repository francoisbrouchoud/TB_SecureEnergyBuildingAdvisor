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

@Component({
  selector: 'app-training-topic',
  standalone: true,
  imports: [NgFor, NgIf, TitleCasePipe, RouterModule, MatCardModule, MatButtonModule, MatToolbarModule, MatIconModule],
  templateUrl: './training-topic.component.html',
  styleUrls: ['./training-topic.component.css']
})
export class TrainingTopicComponent implements OnInit {
  topic: string = '';
  topics: TrainingContent[] = [];
  userId: number = 5; // fixed for dev
  trainingProgresses: { [key: number]: TrainingProgress } = {};

  constructor(private route: ActivatedRoute, private trainingService: TrainingService) { }

  ngOnInit(): void {
    const topicParam = this.route.snapshot.paramMap.get('topic');
    this.topic = topicParam ? topicParam : '';

    if (this.topic) {
      this.loadTopics(this.topic);
    }
  }

  loadTopics(topic: string) {
    this.trainingService.getTrainingContentsByTheme(topic).subscribe(
      (data: TrainingContent[]) => {
        this.topics = data;
        this.loadUserProgress();
      },
      (error) => {
        console.error('Erreur lors du chargement des sujets:', error);
      }
    );
  }

  loadUserProgress() {
    this.topics.forEach((topicItem) => {
      this.trainingService.getUserTrainingProgress(this.userId, topicItem.trainingContentId).subscribe(
        (progress: TrainingProgress) => {
          this.trainingProgresses[topicItem.trainingContentId] = progress;
        },
        (error) => {
          console.warn('Pas de progression trouvée pour le contenu:', topicItem.trainingContentId);
        }
      );
    });
  }

  getProgressPage(topicItem: TrainingContent): number | null {
    const progress = this.trainingProgresses[topicItem.trainingContentId];
    return progress ? progress.page : null;
  }
}
