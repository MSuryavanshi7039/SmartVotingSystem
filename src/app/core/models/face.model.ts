export interface FaceRequest {
  image: string;        // Base64 encoded image from webcam or file upload
  voterId?: number;     // Optional (useful for registration or mapping)
}
export interface FaceResponse {
  voterId: number;      // matched voter ID from backend
  verified: boolean;    // true if face matched successfully
  message: string;      // success / failure message
}
export interface FaceData {
  id?: number;
  voterId: number;
  faceEncoding?: string;  // optional encoded face data (if backend stores features)
  createdAt?: Date;
}