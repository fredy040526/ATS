import { Usuario } from "./Usuario";

export interface UsuarioPort {
  findAll(): Promise<Usuario[]>;
  findById(id: number): Promise<Usuario | null>;
  findByEmail(email: string): Promise<Usuario | null>;
  findByEmpresa(empresaId: number): Promise<Usuario[]>;
  create(data: Omit<Usuario, "id" | "fechaCreacion">): Promise<Usuario>;
  update(id: number, data: Partial<Usuario>): Promise<Usuario>;
  delete(id: number): Promise<void>;
}