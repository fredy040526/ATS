import { Router } from "express";
import Joi from "joi";
import { VacanteApplication } from "../../application/VacanteApplication";
import { VacanteAdapter } from "../adapter/VacanteAdapter";
import { AppDataSource } from "../config/data-base";
import { Vacante as VacanteEntity } from "../entities/Vacantes";
import { authenticate, authorizeRoles } from "../middleware/authenticate";
import { validateBody, validateParams } from "../middleware/validate";
import { VacanteController } from "../controller/VacanteController";

const router = Router();
const vacanteRepository = AppDataSource.getRepository(VacanteEntity);
const vacanteApplication = new VacanteApplication(new VacanteAdapter(vacanteRepository));
const vacanteController = new VacanteController(vacanteApplication);

const idParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

const estados = ["abierta", "cerrada", "pausada"] as const;
const camposVacante = {
  titulo: Joi.string().trim().min(1).max(150),
  departamento: Joi.string().trim().min(1).max(100),
  ubicacion: Joi.string().trim().min(1).max(150),
  tipoJornada: Joi.string().trim().min(1).max(100),
  estado: Joi.string().valid(...estados),
};

const crearVacanteSchema = Joi.object({
  ...camposVacante,
  titulo: camposVacante.titulo.required(),
  departamento: camposVacante.departamento.required(),
  ubicacion: camposVacante.ubicacion.required(),
  tipoJornada: camposVacante.tipoJornada.required(),
  estado: camposVacante.estado.default("abierta"),
}).required();

const actualizarVacanteSchema = Joi.object(camposVacante).min(1).required();

router.get("/publicas", vacanteController.listarAbiertas);
router.use(authenticate, authorizeRoles("administrador", "reclutador"));
router.get("/", vacanteController.listar);
router.post("/", validateBody(crearVacanteSchema), vacanteController.crear);
router.patch("/:id", validateParams(idParamsSchema), validateBody(actualizarVacanteSchema), vacanteController.actualizar);
router.delete("/:id", validateParams(idParamsSchema), vacanteController.eliminar);

export default router;
