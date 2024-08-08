import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { TrainingService } from '../../services/training.service';
import { TrainingContent } from '../../models/training-content.model';
import { AuthService } from '../../services/auth.service';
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
  completedTrainingIds: number[] = [];
  isLoggedIn: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private trainingService: TrainingService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const topicParam = this.route.snapshot.paramMap.get('topic');
    this.topic = topicParam ? topicParam : '';

    this.isLoggedIn = this.authService.isLoggedIn();

    if (this.isLoggedIn) {
      this.loadCompletedTrainings();
    }

    if (this.topic) {
      this.loadTopics(this.topic);
    }

    this.route.queryParams.subscribe(params => {
      if (params['reload']) {
        this.loadCompletedTrainings();
        console.error('Reloaded completed trainings');
      }

    });
  }

  loadTopics(topic: string) {
    this.trainingService.getTrainingContentsByPath(topic).subscribe(
      (data: TrainingContent[]) => {
        this.topics = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des sujets:', error);
      }
    );
  }

  loadCompletedTrainings() {
    this.trainingService.getCompletedTrainings().subscribe(
      (data: number[]) => {
        this.completedTrainingIds = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des formations terminées:', error);
      }
    );
  }

  isTrainingCompleted(trainingContentId: number): boolean {
    return this.completedTrainingIds.includes(trainingContentId);
  }
}
