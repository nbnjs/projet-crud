import { Routes } from '@angular/router';
import { DiplayData } from './diplay-data/diplay-data';
import { MapComponent } from './map/map'

export const routes: Routes = [
  { path: 'liste/:attribute', component: DiplayData },
  { path: 'map', component: MapComponent}
];
