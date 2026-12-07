// domain/PostulacionPort.ts
import { Postulacion } from "./Postulacion";

export interface PostulacionPort {
  findAll(): Promise<Postulacion[]>;
  findById(id: number): Promise<Postulacion | null>;
  findByHojaDeVida(hojaDeVidaId: number): Promise<Postulacion[]>;
  findByVacante(vacanteId: number): Promise<Postulacion[]>;
  findByEstado(estado: string): Promise<Postulacion[]>;
  findByHojaDeVidaYVacante(hojaDeVidaId: number, vacanteId: number): Promise<Postulacion | null>;
  create(data: Omit<Postulacion, "id" | "fechaPostulacion">): Promise<Postulacion>;
  update(id: number, data: Partial<Postulacion>): Promise<Postulacion>;
  cambiarEstado(id: number, estado: string): Promise<Postulacion>;
  delete(id: number): Promise<void>;
}