// domain/HojaDeVidaPort.ts — contrato del repositorio
import { HojaDeVida } from "./HojaDeVida";

export interface HojaDeVidaPort {
  findAll(): Promise<HojaDeVida[]>;
  findById(id: number): Promise<HojaDeVida | null>;
  findByEmail(email: string): Promise<HojaDeVida | null>;
  create(data: Omit<HojaDeVida, "id" | "fechaRegistro">): Promise<HojaDeVida>;
  update(id: number, data: Partial<HojaDeVida>): Promise<HojaDeVida>;
  delete(id: number): Promise<void>;
}