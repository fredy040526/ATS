import { Router } from "express";
import Joi from "joi";
import { EntrevistaController } from "../controller/EntrevistaController";
import { authenticate, authorizeRoles } from "../middleware/authenticate";
import { validateBody, validateParams } from "../middleware/validate";

const router = Router();
const entrevistaController = new EntrevistaController();
const idParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

const fields = {
  postulacionId: Joi.number().integer().positive(),
  tipo: Joi.string().trim().max(30).allow(""),
  modalidad: Joi.string().trim().max(20).allow(""),
  fechaHora: Joi.date().iso(),
  resultado: Joi.string().trim().max(20).allow("", null),
  notas: Joi.string().allow("", null),
};

const createSchema = Joi.object({
  ...fields,
  postulacionId: fields.postulacionId.required(),
  fechaHora: fields.fechaHora.required(),
  tipo: fields.tipo.default("entrevista"),
  modalidad: fields.modalidad.default("presencial"),
  resultado: fields.resultado.default("pendiente"),
}).required();

const updateSchema = Joi.object(fields).min(1).required();

router.use(authenticate, authorizeRoles("administrador", "reclutador"));
router.get("/", entrevistaController.listar);
router.get("/:id", validateParams(idParamsSchema), entrevistaController.obtener);
router.post("/", validateBody(createSchema), entrevistaController.crear);
router.patch("/:id", validateParams(idParamsSchema), validateBody(updateSchema), entrevistaController.actualizar);
router.delete("/:id", validateParams(idParamsSchema), entrevistaController.eliminar);

export default router;
