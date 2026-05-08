export interface Candidate {
  id: number;             // Unique candidate ID
  name: string;           // Candidate name
  party: string;          // Party name (BJP, Congress, etc.)
  partyLogo: string;      // Image URL or path of party logo
  voteCount?: number;     // Optional (used for results display)
}
export interface CandidateRequest {
  name: string;
  party: string;
  partyLogo: string;
}
export interface VoteRequest {
  candidateId: number;
  voterId: number;
}