import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BuildingService {

  apiUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Save building data to backend
  saveBuildingData(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}BuildingDataSave/saveBuildingData`, data);
  }

  // Get building data from backend
  getBuildingData(): Observable<any> {
    return this.http.get(`${this.apiUrl}BuildingDataSave/getBuildingData`);
  }
}
