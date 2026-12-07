import { Vacante } from "../domain/Vacante";
import { VacantePort } from "../domain/VacantePort";
import { ApplicationError } from "./ApplicationError";

export class VacanteApplication {
  constructor(private readonly port: VacantePort) {}

  async listVacantes(empresaId: number): Promise<Vacante[]> {
    return this.port.findByEmpresa(empresaId);
  }

  async listVacantesAbiertas(): Promise<Vacante[]> {
    return this.port.findByEstado("abierta");
  }

  async createVacante(vacante: Omit<Vacante, "id" | "fechaPublicacion">): Promise<Vacante> {
    return this.port.create(vacante);
  }

  async updateVacante(id: number, empresaId: number, cambios: Partial<Vacante>): Promise<Vacante> {
    const vacante = await this.port.findByIdAndEmpresa(id, empresaId);
    if (!vacante) {
      throw new ApplicationError("VACANTE_NOT_FOUND", "Vacante no encontrada");
    }

    return this.port.update(id, cambios);
  }

  async deleteVacante(id: number, empresaId: number): Promise<void> {
    const vacante = await this.port.findByIdAndEmpresa(id, empresaId);
    if (!vacante) {
      throw new ApplicationError("VACANTE_NOT_FOUND", "Vacante no encontrada");
    }

    await this.port.delete(id);
  }
}
