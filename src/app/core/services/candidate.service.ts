import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Candidate } from '../models/candidate.model';

@Injectable({
  providedIn: 'root'
})
export class CandidateService {

  private baseUrl = environment.apiUrl + '/candidates';

  constructor(private http: HttpClient) {}

  /**
   * Get all candidates
   */
  getAllCandidates(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(`${this.baseUrl}/all`);
  }

  /**
   * Get candidate by ID
   */
  getCandidateById(id: number): Observable<Candidate> {
    return this.http.get<Candidate>(`${this.baseUrl}/${id}`);
  }

  /**
   * Add new candidate (Admin use)
   */
  addCandidate(candidate: Candidate): Observable<any> {
    return this.http.post(`${this.baseUrl}/add`, candidate);
  }

  /**
   * Update candidate details
   */
  updateCandidate(id: number, candidate: Candidate): Observable<any> {
    return this.http.put(`${this.baseUrl}/update/${id}`, candidate);
  }

  /**
   * Delete candidate (Admin use)
   */
  deleteCandidate(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`);
  }

  /**
   * Cast vote for a candidate
   */
  vote(candidateId: number, voterId: number): Observable<any> {
    const payload = {
      candidateId: candidateId,
      voterId: voterId
    };

    return this.http.post(`${environment.apiUrl}/vote`, payload);
  }
}