import { Routes } from '@angular/router';
import { DiplayData } from './diplay-data/diplay-data';
import { MapComponent } from './map/map';
import { LoginComponent } from './logincomponent/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  { path: 'liste/:attribute', component: DiplayData, canActivate: [authGuard] },

  { path: 'map', component: MapComponent, canActivate: [authGuard] },

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: '**', redirectTo: 'login' }
];