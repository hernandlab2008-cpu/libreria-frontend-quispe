import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Libro, LibroRequest } from '../models/libro';

@Injectable({ providedIn: 'root' })
export class LibroService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/libros';

  listar(generoId?: number) {
    return this.http.get<Libro[]>(this.url, generoId === undefined ? {} : { params: { generoId } });
  }
  obtener(id: number) {
    return this.http.get<Libro>(`${this.url}/${id}`);
  }
  registrar(libro: LibroRequest) {
    return this.http.post<Libro>(this.url, libro);
  }
  editar(id: number, libro: LibroRequest) {
    return this.http.put<Libro>(`${this.url}/${id}`, libro);
  }
}
