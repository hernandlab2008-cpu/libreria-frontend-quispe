import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Layout} from './layout/layout';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,Layout],template:'<app-layout></app-layout><main><router-outlet></router-outlet></main>'})
export class App {}
