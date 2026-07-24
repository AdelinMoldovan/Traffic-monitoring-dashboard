import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class AverageSpeedService {

  private apiUrl = 'http://127.0.0.1:8000/average-speed'; 

  constructor(private http: HttpClient) { }

  getAverageSpeed(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
