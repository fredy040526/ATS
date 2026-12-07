// routes/usuario.routes.ts
import { Router } from "express";
import { UsuarioController } from "../controller/UsuarioController";
import { UsuarioAdapter } from "../adapter/UsuarioAdapter";
import { AppDataSource } from "../config/data-base";
import { Usuario as UsuarioEntity } from "../entities/Usuarios";
import { UsuarioApplication } from "../../application/UsuarioApplication";
import { validateBody, validateParams } from "../middleware/validate";
import Joi from "joi";
import { USUARIO_ROLES } from "../../domain/Usuario";
import { authenticate, authorizeRoles } from "../middleware/authenticate";

const router = Router();
const usuarioRepository = AppDataSource.getRepository(UsuarioEntity);
const usuarioAdapter = new UsuarioAdapter(usuarioRepository);
const usuarioApplication = new UsuarioApplication(usuarioAdapter);
const usuarioController = new UsuarioController(usuarioApplication);

const idParamsSchema = Joi.object({
	id: Joi.number().integer().positive().required(),
});

const empresaIdParamsSchema = Joi.object({
	empresaId: Joi.number().integer().positive().required(),
});

const usuarioFields = {
	empresaId: Joi.number().integer().positive(),
	nombres: Joi.string().trim().min(1).max(100),
	apellidos: Joi.string().trim().min(1).max(100),
	email: Joi.string().trim().lowercase().email().max(150),
	password: Joi.string().min(8).max(128),
	rol: Joi.string().valid(...USUARIO_ROLES),
	activo: Joi.boolean(),
};

const crearUsuarioSchema = Joi.object({
	...usuarioFields,
	empresaId: usuarioFields.empresaId.required(),
	nombres: usuarioFields.nombres.required(),
	apellidos: usuarioFields.apellidos.required(),
	email: usuarioFields.email.required(),
	password: usuarioFields.password.required(),
	rol: usuarioFields.rol.required(),
	activo: usuarioFields.activo.default(true),
}).required();

const actualizarUsuarioSchema = Joi.object(usuarioFields).min(1).required();

router.use("/usuarios", authenticate, authorizeRoles("administrador"));
router.use("/empresas", authenticate, authorizeRoles("administrador"));

router.get("/usuarios", usuarioController.listar);
router.get("/usuarios/:id", validateParams(idParamsSchema), usuarioController.obtenerPorId);
router.get("/empresas/:empresaId/usuarios", validateParams(empresaIdParamsSchema), usuarioController.listarPorEmpresa);
router.post("/usuarios", validateBody(crearUsuarioSchema), usuarioController.crear);
router.put("/usuarios/:id", validateParams(idParamsSchema), validateBody(actualizarUsuarioSchema), usuarioController.actualizar);
router.delete("/usuarios/:id", validateParams(idParamsSchema), usuarioController.eliminar);

export default router;
