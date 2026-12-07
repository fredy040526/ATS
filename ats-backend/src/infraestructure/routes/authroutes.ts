import { Router } from "express";
import Joi from "joi";
import { UsuarioApplication } from "../../application/UsuarioApplication";
import { UsuarioAdapter } from "../adapter/UsuarioAdapter";
import { AppDataSource } from "../config/data-base";
import { AuthController } from "../controller/AuthController";
import { Usuario as UsuarioEntity } from "../entities/Usuarios";
import { validateBody } from "../middleware/validate";
import { USUARIO_ROLES } from "../../domain/Usuario";

const router = Router();
const usuarioRepository = AppDataSource.getRepository(UsuarioEntity);
const usuarioApplication = new UsuarioApplication(new UsuarioAdapter(usuarioRepository));
const authController = new AuthController(usuarioApplication);

const loginSchema = Joi.object({
    email: Joi.string().trim().lowercase().email().max(150).required(),
    password: Joi.string().min(1).max(128).required(),
}).required();

const registerSchema = Joi.object({
    nombres: Joi.string().trim().min(1).max(100).required(),
    apellidos: Joi.string().trim().min(1).max(100).required(),
    email: Joi.string().trim().lowercase().email().max(150).required(),
    password: Joi.string().min(8).max(128).required(),
    rol: Joi.string().valid(...USUARIO_ROLES).required(),
    empresaId: Joi.when("rol", {
        is: "reclutador",
        then: Joi.number().integer().positive().required(),
        otherwise: Joi.forbidden(),
    }),
    empresa: Joi.when("rol", {
        is: "administrador",
        then: Joi.object({
            nombre: Joi.string().trim().min(1).max(150).required(),
            nit: Joi.string().trim().max(30).allow("").optional(),
            sector: Joi.string().trim().max(100).allow("").optional(),
            ciudad: Joi.string().trim().max(100).allow("").optional(),
        }).required(),
        otherwise: Joi.forbidden(),
    }),
    accessCode: Joi.string().max(128).allow("").default(""),
}).required();

router.post("/register", validateBody(registerSchema), authController.register);
router.post("/login", validateBody(loginSchema), authController.login);

export default router;