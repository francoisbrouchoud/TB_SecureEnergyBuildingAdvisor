import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { TrainingContent } from '../models/training-content.model';
import { User } from '../models/user.model';
import { TrainingProgress } from '../models/training-progess.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TrainingService {
  apiUrl: string = environment.apiUrl;
  private progressCache: { [key: number]: TrainingProgress } = {};

  constructor(private http: HttpClient) { }

  getTrainingContents(): Observable<TrainingContent[]> {
    return this.http.get<TrainingContent[]>(`${this.apiUrl}TrainingContents`);
  }

  getTrainingContent(content: string): Observable<TrainingContent> {
    return this.http.get<TrainingContent>(`${this.apiUrl}TrainingContents/bytitle/${content}`);
  }

  getTrainingContentById(id: number): Observable<TrainingContent> {
    return this.http.get<TrainingContent>(`${this.apiUrl}TrainingContents/${id}`);
  }

  getTrainingContentsByPath(path: string): Observable<TrainingContent[]> {
    return this.http.get<TrainingContent[]>(`${this.apiUrl}TrainingContents/path/${path}`);
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}Users`);
  }

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}Users/${id}`);
  }

  getProgress(trainingContentId: number): Observable<TrainingProgress> {
    return this.http.get<TrainingProgress>(`${this.apiUrl}TrainingProgress/${trainingContentId}`);
  }

  getAllProgresses(): Observable<TrainingProgress[]> {
    return this.http.get<TrainingProgress[]>(`${this.apiUrl}TrainingProgress/all`);
  }

  updateProgress(progress: TrainingProgress): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}TrainingProgress`, progress);
  }

  updateTrainingContent(trainingContent: TrainingContent): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}TrainingContents/${trainingContent.trainingContentId}`, trainingContent);
  }
}


  /*

  getUserTrainingProgress(userId: string, contentId: number): Observable<TrainingProgress> {
    return this.http.get<TrainingProgress>(`${this.apiUrl}TrainingProgresses/user/${userId}/content/${contentId}`);
  }

  createTrainingProgress(progress: TrainingProgress): Observable<TrainingProgress> {
    return this.http.post<TrainingProgress>(`${this.apiUrl}TrainingProgresses`, progress).pipe(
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
    return this.http.put<void>(`${this.apiUrl}TrainingProgresses/${progress.trainingProgressId}`, progress);
  }*/

