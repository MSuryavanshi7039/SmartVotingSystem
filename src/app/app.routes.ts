import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/face-recognition/face-recognition-module').then(m => m.FaceRecognitionModule)
  },
  {
    path: 'candidates',
    loadChildren: () => import('./features/candidate/candidate-module').then(m => m.CandidateModule)
  },
  {
    path: 'voting',
    loadChildren: () => import('./features/voting/voting-module').then(m => m.VotingModule)
  }
];
