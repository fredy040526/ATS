import { Request, Response } from "express";
import { Vacante } from "../../domain/Vacante";
import { VacanteApplication } from "../../application/VacanteApplication";
import { ApiError } from "../middleware/ApiError";

export class VacanteController {
  constructor(private readonly vacanteApplication: VacanteApplication) {}

  listar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    res.json(await this.vacanteApplication.listVacantes(auth.empresaId));
  };

  listarAbiertas = async (_req: Request, res: Response): Promise<void> => {
    const vacantes = await this.vacanteApplication.listVacantesAbiertas();
    res.json(vacantes.map((vacante) => ({
      id: vacante.id,
      titulo: vacante.titulo,
      departamento: vacante.departamento,
      ubicacion: vacante.ubicacion,
      tipoJornada: vacante.tipoJornada,
      estado: vacante.estado,
    })));
  };

  crear = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const vacante = await this.vacanteApplication.createVacante({
      ...req.body,
      empresaId: auth.empresaId,
      creadoPor: auth.id,
      estado: req.body.estado ?? "abierta",
    });
    res.status(201).json(vacante);
  };

  actualizar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const vacante = await this.vacanteApplication.updateVacante(
      Number(req.params.id),
      auth.empresaId,
      req.body as Partial<Vacante>,
    );
    res.json(vacante);
  };

  eliminar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    await this.vacanteApplication.deleteVacante(Number(req.params.id), auth.empresaId);
    res.status(204).end();
  };

  private requireAuth(req: Request): NonNullable<Request["auth"]> {
    if (!req.auth) {
      throw new ApiError(401, "Se requiere autenticación", "AUTHENTICATION_REQUIRED");
    }
    return req.auth;
  }
}
