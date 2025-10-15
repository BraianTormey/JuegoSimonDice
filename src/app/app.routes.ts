import { Routes } from '@angular/router';
import { MenuComponent } from './components/menu/menu';
import { SimonClassicComponent } from './components/simon-classic/simon-classic';

export const routes: Routes = [
  { path: '', component: MenuComponent },
  { path: 'classic', component: SimonClassicComponent },
  { path: '**', redirectTo: '' }
];
