import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FaceComponent } from './features/face-recognition/face/face.component';
import { VotingComponent } from './features/voting/voting/voting.component';

import { CandidateListComponent } from './features/candidate/candidate-list/candidate-list.component';



const routes: Routes = [

  // Default route → Face Recognition login
  {
    path: '',
    component: FaceComponent
  },

  // Voting page
  {
    path: 'voting',
    component: VotingComponent
  },

  // Candidate list page
  {
    path: 'candidates',
    component: CandidateListComponent
  },

  // Redirect unknown routes
  {
    path: '**',
    redirectTo: ''
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }