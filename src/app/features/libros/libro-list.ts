import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LibroService } from '../../core/services/libro.service';
import { GeneroService } from '../../core/services/genero.service';
import { Libro } from '../../core/models/libro';
import { Genero } from '../../core/models/genero';

@Component({ standalone: true, imports: [RouterLink], templateUrl: './libro-list.html' })
export class LibroList implements OnInit {
  private service = inject(LibroService);
  private generosService = inject(GeneroService);
  libros = signal<Libro[]>([]);
  generos = signal<Genero[]>([]);
  error = signal('');
  errorGeneros = signal('');
  ocupado = signal(false);

  ngOnInit() {
    this.generosService.listar().subscribe({
      next: generos => this.generos.set(generos),
      error: () => this.errorGeneros.set('No se pudieron cargar los géneros')
    });
    this.listar('');
  }

  listar(valor: string) {
    this.error.set('');
    this.ocupado.set(true);
    this.service.listar(valor === '' ? undefined : Number(valor)).subscribe({
      next: libros => { this.libros.set(libros); this.ocupado.set(false); },
      error: e => {
        this.libros.set([]);
        this.error.set(e.error?.mensaje || 'No se pudieron cargar los libros');
        this.ocupado.set(false);
      }
    });
  }
}
