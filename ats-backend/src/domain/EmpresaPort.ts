// domain/EmpresaPort.ts
import { Empresa } from "./Empresa";

export interface EmpresaPort {
  findAll(): Promise<Empresa[]>;
  findById(id: number): Promise<Empresa | null>;
  findByNit(nit: string): Promise<Empresa | null>;
  findBySector(sector: string): Promise<Empresa[]>;
  create(data: Omit<Empresa, "id" | "fechaCreacion">): Promise<Empresa>;
  update(id: number, data: Partial<Empresa>): Promise<Empresa>;
  delete(id: number): Promise<void>;
}