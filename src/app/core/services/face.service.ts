import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FaceService {

  private baseUrl = environment.apiUrl + '/face';

  constructor(private http: HttpClient) {}

  verifyFace(userId: number, imageBase64: string): Observable<any> {

    const token = localStorage.getItem('token'); // ✅ get JWT from login

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const payload = {
      userId: userId,
      image: imageBase64
    };

    return this.http.post(
      `${this.baseUrl}/verify`,
      payload,
      { headers }   // ✅ IMPORTANT HERE
    );
  }
}