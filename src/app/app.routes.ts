import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ServiciosPageComponent } from './pages/servicios-page/servicios-page';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'servicios', component: ServiciosPageComponent },
  { path: '**', redirectTo: '' }
];