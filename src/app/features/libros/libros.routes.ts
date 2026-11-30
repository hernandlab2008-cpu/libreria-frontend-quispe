import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: '', loadComponent: () => import('./libro-list').then(m => m.LibroList) }
];
