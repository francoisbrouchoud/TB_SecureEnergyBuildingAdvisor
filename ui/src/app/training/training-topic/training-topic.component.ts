import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TrainingService } from '../../services/training.service';
import { TrainingContent } from '../../models/training-content.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-training-topic',
  standalone: true,
  imports: [
    NgFor, 
    NgIf, 
    TitleCasePipe, 
    RouterModule, 
    MatCardModule, 
    MatButtonModule, 
    MatToolbarModule, 
    MatIconModule, 
    MatTooltipModule
  ],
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
    // get topic from route
    const topicParam = this.route.snapshot.paramMap.get('topic');
    this.topic = topicParam ?? '';

    // check if user is logged in
    this.isLoggedIn = this.authService.isLoggedIn();

    if (this.isLoggedIn) {
      this.loadCompletedTrainings();
    }

    if (this.topic) {
      this.loadTopics(this.topic);
    }

    // reload after completion of training to display training as completed
    this.route.queryParams.subscribe(params => {
      if (params['reload']) {
        this.loadCompletedTrainings();
      }
    });
  }

  // get topics by the path
  loadTopics(topic: string) {
    this.trainingService.getTrainingContentsByPath(topic).subscribe({
      next: (data: TrainingContent[]) => {
        this.topics = data;
      },
      error: (error) => {
        console.error('Erreur au chargement des formations : ', error);
      }
    });
  }

  // get complteted trainings for the user
  loadCompletedTrainings() {
    this.trainingService.getCompletedTrainings().subscribe({
      next: (data: number[]) => {
        this.completedTrainingIds = data;
      },
      error: (error) => {
        console.error('Erreur au chargement des formations terminées : ', error);
      }
    });
  }

  // check if a training is completed
  isTrainingCompleted(trainingContentId: number): boolean {
    return this.completedTrainingIds.includes(trainingContentId);
  }
}
