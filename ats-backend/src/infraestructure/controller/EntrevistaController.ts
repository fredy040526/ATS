import { Request, Response } from "express";
import { AppDataSource } from "../config/data-base";
import { Entrevista } from "../entities/Entrevista";
import { Postulacion } from "../entities/Postulaciones";
import { Usuario } from "../entities/Usuarios";
import { ApiError } from "../middleware/ApiError";

type EntrevistaInput = {
  postulacionId?: number;
  tipo?: string;
  modalidad?: string;
  fechaHora?: string;
  resultado?: string | null;
  notas?: string | null;
};

export class EntrevistaController {
  listar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const entrevistas = await AppDataSource.getRepository(Entrevista)
      .createQueryBuilder("entrevista")
      .innerJoinAndSelect("entrevista.postulacion", "postulacion")
      .innerJoinAndSelect("postulacion.hojaDeVida", "hojaDeVida")
      .innerJoinAndSelect("postulacion.vacante", "vacante")
      .leftJoinAndSelect("entrevista.entrevistador", "entrevistador")
      .where("vacante.empresa_id = :empresaId", { empresaId: auth.empresaId })
      .orderBy("entrevista.fecha_hora", "ASC")
      .getMany();

    res.json(entrevistas.map((entrevista) => this.toResponse(entrevista)));
  };

  obtener = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const entrevista = await this.findForCompany(Number(req.params.id), auth.empresaId);
    res.json(this.toResponse(entrevista));
  };

  crear = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const input = req.body as EntrevistaInput;
    const postulacion = await this.findApplicationForCompany(input.postulacionId!, auth.empresaId);
    const entrevistador = await AppDataSource.getRepository(Usuario).findOneBy({
      id: auth.id,
      empresa_id: auth.empresaId,
    });
    if (!entrevistador) {
      throw new ApiError(404, "No se encontró el entrevistador en esta empresa", "INTERVIEWER_NOT_FOUND");
    }

    const repository = AppDataSource.getRepository(Entrevista);
    const entrevista = repository.create({
      postulacion_id: postulacion.id,
      entrevistador_id: entrevistador.id,
      tipo: input.tipo ?? "entrevista",
      modalidad: input.modalidad ?? "presencial",
      fecha_hora: new Date(input.fechaHora!),
      resultado: input.resultado ?? "pendiente",
      notas: input.notas ?? undefined,
    });
    const saved: Entrevista = await repository.save(entrevista);
    res.status(201).json(this.toResponse(await this.findForCompany(saved.id, auth.empresaId)));
  };

  actualizar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const entrevista = await this.findForCompany(Number(req.params.id), auth.empresaId);
    const input = req.body as EntrevistaInput;

    if (input.postulacionId !== undefined) {
      await this.findApplicationForCompany(input.postulacionId, auth.empresaId);
      entrevista.postulacion_id = input.postulacionId;
    }
    if (input.tipo !== undefined) entrevista.tipo = input.tipo;
    if (input.modalidad !== undefined) entrevista.modalidad = input.modalidad;
    if (input.fechaHora !== undefined) entrevista.fecha_hora = new Date(input.fechaHora);
    if (input.resultado !== undefined) entrevista.resultado = input.resultado ?? undefined;
    if (input.notas !== undefined) entrevista.notas = input.notas ?? undefined;

    await AppDataSource.getRepository(Entrevista).save(entrevista);
    res.json(this.toResponse(await this.findForCompany(entrevista.id, auth.empresaId)));
  };

  eliminar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const entrevista = await this.findForCompany(Number(req.params.id), auth.empresaId);
    await AppDataSource.getRepository(Entrevista).remove(entrevista);
    res.status(204).end();
  };

  private async findForCompany(id: number, empresaId: number): Promise<Entrevista> {
    const entrevista = await AppDataSource.getRepository(Entrevista)
      .createQueryBuilder("entrevista")
      .innerJoinAndSelect("entrevista.postulacion", "postulacion")
      .innerJoinAndSelect("postulacion.hojaDeVida", "hojaDeVida")
      .innerJoinAndSelect("postulacion.vacante", "vacante")
      .leftJoinAndSelect("entrevista.entrevistador", "entrevistador")
      .where("entrevista.id = :id", { id })
      .andWhere("vacante.empresa_id = :empresaId", { empresaId })
      .getOne();

    if (!entrevista) {
      throw new ApiError(404, "Entrevista no encontrada", "INTERVIEW_NOT_FOUND");
    }
    return entrevista;
  }

  private async findApplicationForCompany(id: number, empresaId: number): Promise<Postulacion> {
    const postulacion = await AppDataSource.getRepository(Postulacion)
      .createQueryBuilder("postulacion")
      .innerJoinAndSelect("postulacion.vacante", "vacante")
      .where("postulacion.id = :id", { id })
      .andWhere("vacante.empresa_id = :empresaId", { empresaId })
      .getOne();

    if (!postulacion) {
      throw new ApiError(404, "Postulación no encontrada en esta empresa", "APPLICATION_NOT_FOUND");
    }
    return postulacion;
  }

  private toResponse(entrevista: Entrevista) {
    return {
      id: entrevista.id,
      postulacionId: entrevista.postulacion_id,
      candidateName: `${entrevista.postulacion.hojaDeVida.nombres} ${entrevista.postulacion.hojaDeVida.apellidos}`.trim(),
      candidateEmail: entrevista.postulacion.hojaDeVida.email,
      jobTitle: entrevista.postulacion.vacante.titulo,
      interviewerName: entrevista.entrevistador
        ? `${entrevista.entrevistador.nombres} ${entrevista.entrevistador.apellidos}`.trim()
        : null,
      tipo: entrevista.tipo ?? "",
      modalidad: entrevista.modalidad ?? "",
      fechaHora: entrevista.fecha_hora,
      resultado: entrevista.resultado ?? "pendiente",
      notas: entrevista.notas ?? "",
    };
  }

  private requireAuth(req: Request): NonNullable<Request["auth"]> {
    if (!req.auth) {
      throw new ApiError(401, "Se requiere autenticación", "AUTHENTICATION_REQUIRED");
    }
    return req.auth;
  }
}
