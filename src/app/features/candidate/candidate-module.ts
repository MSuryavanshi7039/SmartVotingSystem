import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CandidateListComponent } from './candidate-list/candidate-list.component';

const routes: Routes = [
  {
    path: '',
    component: CandidateListComponent
  }
];

@NgModule({
  declarations: [CandidateListComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
})
export class CandidateModule {}
