// domain/HojaDeVida.ts — modelo puro, sin TypeORM
export interface HojaDeVida {
  id: number;
  nombres: string;
  apellidos: string;
  email: string;
  telefono?: string;
  ciudad?: string;
  pais?: string;
  linkedinUrl?: string;
  fechaRegistro: Date;
}