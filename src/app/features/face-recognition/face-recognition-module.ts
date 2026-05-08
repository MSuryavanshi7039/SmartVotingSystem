import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FaceComponent } from './face/face.component';

const routes: Routes = [
  {
    path: '',
    component: FaceComponent
  }
];

@NgModule({
  declarations: [FaceComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
})
export class FaceRecognitionModule {}
