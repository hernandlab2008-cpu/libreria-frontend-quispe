import {inject,Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {Genero} from '../models/genero';
@Injectable({providedIn:'root'}) 
export class GeneroService {private http=inject(HttpClient);
    listar(){return this.http.get<Genero[]>(environment.apiUrl+'/generos');}}
