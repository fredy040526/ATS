import { Request, Response } from "express";
import { AppDataSource } from "../config/data-base";
import { HojaDeVida } from "../entities/Hojas_de_vida";
import { Postulacion } from "../entities/Postulaciones";
import { Usuario } from "../entities/Usuarios";
import { Vacante } from "../entities/Vacantes";
import { ApiError } from "../middleware/ApiError";

const APPLICATION_STATUSES = ["nuevo", "en_revision", "entrevista", "ofrecido", "contratado", "rechazado"] as const;

export class CandidatoController {
  misPostulaciones = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const usuario = await AppDataSource.getRepository(Usuario).findOneBy({ id: auth.id, rol: "postulante" });
    if (!usuario) {
      throw new ApiError(404, "No se encontró el perfil del postulante", "APPLICANT_NOT_FOUND");
    }

    const applications = await AppDataSource.getRepository(Postulacion)
      .createQueryBuilder("postulacion")
      .innerJoinAndSelect("postulacion.hojaDeVida", "hojaDeVida")
      .innerJoinAndSelect("postulacion.vacante", "vacante")
      .where("hojaDeVida.email = :email", { email: usuario.email })
      .orderBy("postulacion.fecha_postulacion", "DESC")
      .getMany();

    res.json(applications.map((application) => ({
      jobId: application.vacante_id,
      title: application.vacante.titulo,
      appliedAt: application.fecha_postulacion,
      status: application.estado === "recibida" ? "Recibida" : application.estado,
    })));
  };

  listar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const applications = await AppDataSource.getRepository(Postulacion)
      .createQueryBuilder("postulacion")
      .innerJoinAndSelect("postulacion.hojaDeVida", "hojaDeVida")
      .innerJoinAndSelect("postulacion.vacante", "vacante")
      .where("vacante.empresa_id = :empresaId", { empresaId: auth.empresaId })
      .orderBy("postulacion.fecha_postulacion", "DESC")
      .getMany();

    res.json(applications.map((application) => ({
      id: application.id,
      name: `${application.hojaDeVida.nombres} ${application.hojaDeVida.apellidos}`.trim(),
      email: application.hojaDeVida.email,
      jobTitle: application.vacante.titulo,
      appliedDate: application.fecha_postulacion,
      status: application.estado === "recibida" ? "nuevo" : application.estado,
    })));
  };

  postular = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const result = await AppDataSource.transaction(async (manager) => {
      const usuario = await manager.getRepository(Usuario).findOneBy({ id: auth.id, rol: "postulante" });
      if (!usuario) {
        throw new ApiError(404, "No se encontró el perfil del postulante", "APPLICANT_NOT_FOUND");
      }

      const vacante = await manager.getRepository(Vacante).findOneBy({
        id: req.body.vacanteId,
        estado: "abierta",
      });
      if (!vacante) {
        throw new ApiError(404, "La vacante no existe o ya no está abierta", "OPEN_JOB_NOT_FOUND");
      }

      const hojasDeVida = manager.getRepository(HojaDeVida);
      let hojaDeVida = await hojasDeVida.findOneBy({ email: usuario.email });
      if (!hojaDeVida) {
        hojaDeVida = await hojasDeVida.save(hojasDeVida.create({
          nombres: usuario.nombres,
          apellidos: usuario.apellidos,
          email: usuario.email,
        }));
      }

      const postulaciones = manager.getRepository(Postulacion);
      const existing = await postulaciones.findOneBy({
        hoja_de_vida_id: hojaDeVida.id,
        vacante_id: vacante.id,
      });
      if (existing) {
        throw new ApiError(409, "Ya enviaste tu postulación a esta vacante", "APPLICATION_ALREADY_EXISTS");
      }

      return postulaciones.save(postulaciones.create({
        hoja_de_vida_id: hojaDeVida.id,
        vacante_id: vacante.id,
        estado: "recibida",
      }));
    });

    res.status(201).json({ id: result.id, vacanteId: result.vacante_id, estado: result.estado });
  };

  actualizarEstado = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const postulacion = await AppDataSource.getRepository(Postulacion)
      .createQueryBuilder("postulacion")
      .innerJoin("postulacion.vacante", "vacante")
      .where("postulacion.id = :id", { id: Number(req.params.id) })
      .andWhere("vacante.empresa_id = :empresaId", { empresaId: auth.empresaId })
      .getOne();

    if (!postulacion) {
      throw new ApiError(404, "Postulación no encontrada", "APPLICATION_NOT_FOUND");
    }

    postulacion.estado = req.body.estado;
    await AppDataSource.getRepository(Postulacion).save(postulacion);
    res.json({ id: postulacion.id, estado: postulacion.estado });
  };

  eliminar = async (req: Request, res: Response): Promise<void> => {
    const auth = this.requireAuth(req);
    const postulacion = await AppDataSource.getRepository(Postulacion)
      .createQueryBuilder("postulacion")
      .innerJoin("postulacion.vacante", "vacante")
      .where("postulacion.id = :id", { id: Number(req.params.id) })
      .andWhere("vacante.empresa_id = :empresaId", { empresaId: auth.empresaId })
      .getOne();

    if (!postulacion) {
      throw new ApiError(404, "Postulación no encontrada", "APPLICATION_NOT_FOUND");
    }

    await AppDataSource.getRepository(Postulacion).remove(postulacion);
    res.status(204).end();
  };

  private requireAuth(req: Request): NonNullable<Request["auth"]> {
    if (!req.auth) {
      throw new ApiError(401, "Se requiere autenticación", "AUTHENTICATION_REQUIRED");
    }
    return req.auth;
  }

  static readonly statuses = APPLICATION_STATUSES;
}
