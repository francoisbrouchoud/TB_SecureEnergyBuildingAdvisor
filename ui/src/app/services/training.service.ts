import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TrainingContent } from '../models/training-content.model';
import { TrainingProgress } from '../models/training-progess.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TrainingService {
  apiUrl: string = environment.apiUrl;
  private progressCache: { [key: number]: TrainingProgress } = {};

  constructor(private http: HttpClient) { }

  // Get all trainings
  getTrainingContents(): Observable<TrainingContent[]> {
    return this.http.get<TrainingContent[]>(`${this.apiUrl}TrainingContents`);
  }

  // Get training by title
  getTrainingContent(content: string): Observable<TrainingContent> {
    return this.http.get<TrainingContent>(`${this.apiUrl}TrainingContents/bytitle/${content}`);
  }

  // Get training by id
  getTrainingContentById(id: number): Observable<TrainingContent> {
    return this.http.get<TrainingContent>(`${this.apiUrl}TrainingContents/${id}`);
  }
  // Get trainings by path
  getTrainingContentsByPath(path: string): Observable<TrainingContent[]> {
    return this.http.get<TrainingContent[]>(`${this.apiUrl}TrainingContents/path/${path}`);
  }

  // Get complted trainings
  getCompletedTrainings(): Observable<number[]> {
    return this.http.get<number[]>(`${this.apiUrl}TrainingProgress/completed`);
  }

  // Mark a training as completed
  markTrainingAsCompleted(trainingContentId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}TrainingProgress/${trainingContentId}`, {});
  }

  // Update training content
  updateTrainingContent(trainingContent: TrainingContent): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}TrainingContents/${trainingContent.trainingContentId}`, trainingContent);
  }
}

