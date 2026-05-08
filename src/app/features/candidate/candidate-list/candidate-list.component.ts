import { Component, OnInit } from '@angular/core';
import { Candidate } from '../../../core/models/candidate.model';
import { CandidateService } from '../../../core/services/candidate.service';



@Component({
  selector: 'app-candidate-list',
  standalone: false,
  templateUrl: './candidate-list.component.html',
  styleUrl: './candidate-list.component.css',
})
export class CandidateListComponent {

  candidates: Candidate[] = [];
  loading: boolean = false;
  message: string = '';

  voterId: number | null = null;

  constructor(private candidateService: CandidateService) {}

  ngOnInit(): void {
    this.voterId = Number(localStorage.getItem('voterId'));
    this.loadCandidates();
  }

  /**
   * Load all candidates from backend
   */
  loadCandidates() {
    this.loading = true;

    this.candidateService.getAllCandidates()
      .subscribe({
        next: (data) => {
          this.candidates = data;
          this.loading = false;
        },
        error: (err) => {
          this.loading = false;
          this.message = 'Failed to load candidates';
          console.error(err);
        }
      });
  }

  /**
   * Vote for selected candidate
   */
  vote(candidateId: number) {

    if (!this.voterId) {
      this.message = 'Voter not found. Please login via face recognition.';
      return;
    }

    this.candidateService.vote(candidateId, this.voterId)
      .subscribe({
        next: (res) => {
          this.message = 'Vote submitted successfully!';

          // Optional: refresh list after vote
          this.loadCandidates();
        },
        error: (err) => {
          this.message = 'Error while submitting vote';
          console.error(err);
        }
      });
  }
}
