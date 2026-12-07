// domain/CvArchivoPort.ts
import { CvArchivo } from "./CvArchivo";

export interface CvArchivoPort {
  findAll(): Promise<CvArchivo[]>;
  findById(id: number): Promise<CvArchivo | null>;
  findByHojaDeVida(hojaDeVidaId: number): Promise<CvArchivo[]>;
  findUltimaVersion(hojaDeVidaId: number): Promise<CvArchivo | null>;
  create(data: Omit<CvArchivo, "id" | "fechaCarga">): Promise<CvArchivo>;
  update(id: number, data: Partial<CvArchivo>): Promise<CvArchivo>;
  delete(id: number): Promise<void>;
}