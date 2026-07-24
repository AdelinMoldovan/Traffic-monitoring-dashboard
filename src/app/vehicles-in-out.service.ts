import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class VehiclesInOutService {
  private videoUrl = 'http://127.0.0.1:8000/video';

  constructor(private http: HttpClient) { }

  getVideo(): Observable<Blob> {
    return this.http.get(this.videoUrl, { responseType: 'blob' });
  }
}
