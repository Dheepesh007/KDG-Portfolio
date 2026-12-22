import { Routes } from '@angular/router';
import { Home } from './home/home';

// All portfolio sections have shareable anchors on a single page.
export const routes: Routes = [
  { path: '', component: Home },
  { path: '**', redirectTo: '' }
];
