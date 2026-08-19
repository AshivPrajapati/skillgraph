import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecommendationService {

  private apiUrl = 'https://skillgraph-backend-77uu.onrender.com/api/recommendations';

  constructor(private http: HttpClient) {}

  getRecommendations(candidateName: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/${candidateName}`
    );
  }

  getRelatedRecommendations(candidateName: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/${candidateName}/related`
    );
  }
}