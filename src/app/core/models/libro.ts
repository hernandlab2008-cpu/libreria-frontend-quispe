export type Formato='TAPA_DURA'|'TAPA_BLANDA'|'BOLSILLO'|'ILUSTRADO';
export interface LibroRequest {codigo:string;titulo:string;formato:Formato;precio:number;stock:number;generoId:number;}
export interface Libro extends LibroRequest {id:number;activo:boolean;generoNombre:string;}
