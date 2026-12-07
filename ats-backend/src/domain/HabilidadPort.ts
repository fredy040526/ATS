// domain/HabilidadPort.ts
import { Habilidad } from "./Habilidad";

export interface HabilidadPort {
  findAll(): Promise<Habilidad[]>;
  findById(id: number): Promise<Habilidad | null>;
  findByNombre(nombre: string): Promise<Habilidad | null>;
  findByCategoria(categoria: string): Promise<Habilidad[]>;
  create(data: Omit<Habilidad, "id">): Promise<Habilidad>;
  update(id: number, data: Partial<Habilidad>): Promise<Habilidad>;
  delete(id: number): Promise<void>;
}