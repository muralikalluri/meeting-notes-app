import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActionItem } from '../models/action-item';

@Injectable({
  providedIn: 'root',
})
export class Extraction {
  private apiUrl = '/api/extract';

  constructor(private http: HttpClient) { }

  extract(text: string): Observable<ActionItem[]> {
    return this.http.post<ActionItem[]>(this.apiUrl, { text });
  }
}
