import {Component,inject,OnInit,signal} from '@angular/core';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';
import {Router,ActivatedRoute,RouterLink} from '@angular/router';
import {LibroService} from '../../core/services/libro.service';
import {GeneroService} from '../../core/services/genero.service';
import {Genero} from '../../core/models/genero';
import {Formato,LibroRequest} from '../../core/models/libro';
@Component({standalone:true,imports:[ReactiveFormsModule,RouterLink],templateUrl:'./libro-form.html'})
export class LibroForm implements OnInit {
 private fb=inject(FormBuilder);private service=inject(LibroService);private cs=inject(GeneroService);private router=inject(Router);private route=inject(ActivatedRoute);
 generos=signal<Genero[]>([]);error=signal('');campos=signal<Record<string,string>>({});enviando=signal(false);listo=signal(false);
 id=this.route.snapshot.paramMap.get('id');
 form=this.fb.nonNullable.group({codigo:['',[Validators.required,Validators.maxLength(15),Validators.pattern(/.*\S.*/)]],titulo:['',[Validators.required,Validators.maxLength(100),Validators.pattern(/.*\S.*/)]],formato:['BOLSILLO' as Formato,Validators.required],precio:[0,[Validators.required,Validators.min(0.01),Validators.max(99999999.99),Validators.pattern(/^\d+(\.\d{1,2})?$/)]],stock:[0,[Validators.required,Validators.min(0),Validators.max(9999999999),Validators.pattern(/^\d+$/)]],generoId:[0,[Validators.required,Validators.min(1)]]});
 ngOnInit(){this.cs.listar().subscribe({next:c=>{this.generos.set(c);if(this.id===null){this.listo.set(true);return;}this.service.obtener(Number(this.id)).subscribe({next:p=>{this.form.patchValue(p);this.listo.set(true);},error:e=>this.error.set(e.error?.mensaje||'No se pudo cargar el libro')});},error:()=>this.error.set('No se pudieron cargar los géneros')});}
 guardar(){if(this.form.invalid||this.enviando()||!this.listo()){this.form.markAllAsTouched();return;}this.error.set('');this.campos.set({});this.enviando.set(true);const r:LibroRequest=this.form.getRawValue();(this.id===null?this.service.registrar(r):this.service.editar(Number(this.id),r)).subscribe({next:()=>{this.enviando.set(false);this.router.navigate(['/libros']);},error:e=>{this.enviando.set(false);this.error.set(e.error?.mensaje||'No se pudo guardar');this.campos.set(e.error?.campos||{});}});}
}
