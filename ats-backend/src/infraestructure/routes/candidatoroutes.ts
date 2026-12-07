import { Router } from "express";
import Joi from "joi";
import { CandidatoController } from "../controller/CandidatoController";
import { authenticate, authorizeRoles } from "../middleware/authenticate";
import { validateBody, validateParams } from "../middleware/validate";

const router = Router();
const candidatoController = new CandidatoController();

const idParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

const crearPostulacionSchema = Joi.object({
  vacanteId: Joi.number().integer().positive().required(),
}).required();

const actualizarEstadoSchema = Joi.object({
  estado: Joi.string().valid(...CandidatoController.statuses).required(),
}).required();

router.post(
  "/postulaciones",
  authenticate,
  authorizeRoles("postulante"),
  validateBody(crearPostulacionSchema),
  candidatoController.postular,
);
router.get(
  "/postulaciones/mias",
  authenticate,
  authorizeRoles("postulante"),
  candidatoController.misPostulaciones,
);

router.use("/candidatos", authenticate, authorizeRoles("administrador", "reclutador"));
router.get("/candidatos", candidatoController.listar);
router.patch(
  "/candidatos/:id",
  validateParams(idParamsSchema),
  validateBody(actualizarEstadoSchema),
  candidatoController.actualizarEstado,
);
router.delete("/candidatos/:id", validateParams(idParamsSchema), candidatoController.eliminar);

export default router;
