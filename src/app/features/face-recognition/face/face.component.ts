import { Component } from '@angular/core';
import { FaceService } from '../../../core/services/face.service';

@Component({
  selector: 'app-face',
  standalone: false,
  templateUrl: './face.component.html',
  styleUrls: ['./face.component.css']
})
export class FaceComponent {

  imageBase64: string | null = null;
  loading = false;
  message = '';

  constructor(private faceService: FaceService) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.imageBase64 = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  verifyFace() {
  if (!this.imageBase64) return;

  this.loading = true;
  this.message = '';

  const userId = 1; // ⚠️ replace with actual logged-in user ID

this.faceService.verifyFace(userId, this.imageBase64).subscribe({
    next: (res: any) => {
      this.message = res.message || 'Successfully Verified';
      this.loading = false;
    },
    error: (err: any) => {
      console.error(err);
      this.message = 'Face verification failed';
      this.loading = false;
    }
  });
}

  reset() {
    this.imageBase64 = null;
    this.message = '';
    this.loading = false;
  }
}