import {Routes} from '@angular/router';
export const routes:Routes=[{path:'',pathMatch:'full',redirectTo:'libros'},{path:'libros',loadChildren:()=>import('./features/libros/libros.routes').then(m=>m.routes)},{path:'**',redirectTo:'libros'}];
