import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Voter } from '../models/voter.model';

@Injectable({
  providedIn: 'root'
})
export class VoterService {

  private baseUrl = environment.apiUrl + '/voters';

  constructor(private http: HttpClient) {}

  /**
   * Get all voters (Admin use)
   */
  getAllVoters(): Observable<Voter[]> {
    return this.http.get<Voter[]>(`${this.baseUrl}/all`);
  }

  /**
   * Get voter by ID
   */
  getVoterById(id: number): Observable<Voter> {
    return this.http.get<Voter>(`${this.baseUrl}/${id}`);
  }

  /**
   * Register new voter (Admin use)
   */
  registerVoter(voter: Voter): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, voter);
  }

  /**
   * Update voter details
   */
  updateVoter(id: number, voter: Voter): Observable<any> {
    return this.http.put(`${this.baseUrl}/update/${id}`, voter);
  }

  /**
   * Delete voter (Admin use)
   */
  deleteVoter(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`);
  }

  /**
   * Mark voter as verified after face recognition
   */
  verifyVoterByFace(voterId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/verify/${voterId}`, {});
  }

  /**
   * Check if voter already voted
   */
  hasVoted(voterId: number): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/hasVoted/${voterId}`);
  }

  /**
   * Save logged-in voter locally
   */
  setCurrentVoter(voter: Voter) {
    localStorage.setItem('voter', JSON.stringify(voter));
  }

  /**
   * Get current voter from local storage
   */
  getCurrentVoter(): Voter | null {
    const data = localStorage.getItem('voter');
    return data ? JSON.parse(data) : null;
  }

  /**
   * Logout voter
   */
  logout() {
    localStorage.removeItem('voter');
    localStorage.removeItem('voterId');
  }
}