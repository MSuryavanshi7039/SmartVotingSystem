import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { VotingComponent } from './voting/voting.component';

const routes: Routes = [
  {
    path: '',
    component: VotingComponent
  }
];

@NgModule({
  declarations: [VotingComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
})
export class VotingModule {}
