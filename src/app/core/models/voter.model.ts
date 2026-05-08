export interface Voter {
  id: number;              // Unique voter ID
  name: string;            // Voter name
  email: string;           // Email (optional but common)
  faceId: string;          // Face recognition identifier
  hasVoted: boolean;      // Voting status
}

export interface VoterRequest {
  name: string;
  email: string;
  faceId?: string;
}

export interface VoterResponse {
  voterId: number;
  verified: boolean;
  message: string;
}