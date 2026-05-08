import { Component, OnInit } from '@angular/core';
import { Candidate } from '../../../core/models/candidate.model';
import { CandidateService } from '../../../core/services/candidate.service';


@Component({
  selector: 'app-voting',
  standalone: false,
  templateUrl: './voting.html',
  styleUrl: './voting.component.css',
})
export class VotingComponent {



  candidates: Candidate[] = [];
  voterId: number = 0;

  loading = false;
  message = '';
  hasVoted = false;

  constructor(private candidateService: CandidateService) {}

  ngOnInit(): void {
    this.voterId = Number(localStorage.getItem('voterId'));

    if (!this.voterId) {
      this.message = 'Voter not found. Please verify face first.';
      return;
    }

    this.loadCandidates();
  }

  /**
   * Load all candidates
   */
  loadCandidates(): void {
    this.loading = true;

    this.candidateService.getAllCandidates()
      .subscribe({
        next: (res) => {
          this.candidates = res;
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
   * Vote for candidate
   */
  vote(candidateId: number): void {

    if (this.hasVoted) {
      this.message = 'You have already voted!';
      return;
    }

    this.candidateService.vote(candidateId, this.voterId)
      .subscribe({
        next: () => {
          this.message = 'Vote submitted successfully!';
          this.hasVoted = true;

          // Optional refresh
          this.loadCandidates();
        },
        error: (err) => {
          this.message = 'Error submitting vote';
          console.error(err);
        }
      });
  }


}
