import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Libro } from '../models/libro';

@Injectable({ providedIn: 'root' })
export class LibroService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/libros';

  listar(generoId?: number) {
    return this.http.get<Libro[]>(this.url, generoId === undefined ? {} : { params: { generoId } });
  }
}
