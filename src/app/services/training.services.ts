import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TrainingContent } from '../models/training-conent.model';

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
    console.warn(content);
    console.log(`${this.apiUrl}/TrainingContents/bytitle/${content}`);
    return this.http.get<TrainingContent>(`${this.apiUrl}/TrainingContents/bytitle/${content}`);
  }
}

