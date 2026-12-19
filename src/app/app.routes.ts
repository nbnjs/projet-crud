import { Routes } from '@angular/router';
import { DiplayData } from './diplay-data/diplay-data';

export const routes: Routes = [
  { path: 'liste/:attribute', component: DiplayData }
];
