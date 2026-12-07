// domain/VacantePort.ts
import { Vacante } from "./Vacante";

export interface VacantePort {
  findAll(): Promise<Vacante[]>;
  findById(id: number): Promise<Vacante | null>;
  findByEmpresa(empresaId: number): Promise<Vacante[]>;
  findByEstado(estado: string): Promise<Vacante[]>;
  findByIdAndEmpresa(id: number, empresaId: number): Promise<Vacante | null>;
  create(data: Omit<Vacante, "id" | "fechaPublicacion">): Promise<Vacante>;
  update(id: number, data: Partial<Vacante>): Promise<Vacante>;
  delete(id: number): Promise<void>;
}