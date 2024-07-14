import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { TrainingContent } from '../models/training-content.model';
import { User } from '../models/user.model';
import { TrainingProgress } from '../models/training-progess.model';

@Injectable({
  providedIn: 'root'
})
export class TrainingService {
  private apiUrl = 'http://localhost:5152/api';

  constructor(private http: HttpClient) { }

  getTrainingContents(): Observable<TrainingContent[]> {
    return this.http.get<TrainingContent[]>(`${this.apiUrl}/TrainingContents`);
  }

  getTrainingContent(content: string): Observable<TrainingContent> {
    return this.http.get<TrainingContent>(`${this.apiUrl}/TrainingContents/bytitle/${content}`);
  }

  getTrainingContentById(id: number): Observable<TrainingContent> {
    return this.http.get<TrainingContent>(`${this.apiUrl}/TrainingContents/${id}`);
  }

  getTrainingContentsByTheme(theme: string): Observable<TrainingContent[]> {
    return this.http.get<TrainingContent[]>(`${this.apiUrl}/TrainingContents/theme/${theme}`);
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/Users`);
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/Users/${id}`);
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/Users`, user);
  }

  getUserTrainingProgress(userId: number, contentId: number): Observable<TrainingProgress> {
    return this.http.get<TrainingProgress>(`${this.apiUrl}/TrainingProgresses/user/${userId}/content/${contentId}`);
  }

  createTrainingProgress(progress: TrainingProgress): Observable<TrainingProgress> {
    return this.http.post<TrainingProgress>(`${this.apiUrl}/TrainingProgresses`, progress).pipe(
      map(response => {
        return response;
      }),
      catchError(error => {
        console.error('Erreur à la création du trainingprogress:', error);
        return throwError(error);
      })
    );
  }

  updateTrainingProgress(progress: TrainingProgress): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/TrainingProgresses/${progress.trainingProgressId}`, progress);
  }
}
