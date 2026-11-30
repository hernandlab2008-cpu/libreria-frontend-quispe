import {Routes} from '@angular/router';
export const routes:Routes=[{path:'',loadComponent:()=>import('./libro-list').then(m=>m.LibroList)},{path:'nuevo',loadComponent:()=>import('./libro-form').then(m=>m.LibroForm)},{path:':id/editar',loadComponent:()=>import('./libro-form').then(m=>m.LibroForm)}];
