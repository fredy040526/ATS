// domain/Empresa.ts
export interface Empresa {
  id: number;
  nombre: string;
  nit?: string;
  sector?: string;
  ciudad?: string;
  fechaCreacion: Date;
}