import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UsuarioApplication } from "../../application/UsuarioApplication";
import { envs } from "../config/environment-vars";
import { ApiError } from "../middleware/ApiError";
import { toPublicUsuario } from "../utils/usuario.utils";
import { AppDataSource } from "../config/data-base";
import { Empresa } from "../entities/Empresas";
import { Usuario as UsuarioEntity } from "../entities/Usuarios";
import { UsuarioAdapter } from "../adapter/UsuarioAdapter";

// Empresa asignada a los registros públicos (no hay FK, pero créala luego en la tabla empresas)
const DEFAULT_EMPRESA_ID = 1;

export class AuthController {
    constructor(private readonly usuarioApplication: UsuarioApplication) {}

    register = async (req: Request, res: Response): Promise<void> => {
        const { nombres, apellidos, email, password, rol, accessCode, empresaId, empresa } = req.body;

        const expectedCode =
            rol === "administrador" ? envs.ROLE_CODE_ADMIN :
            rol === "reclutador" ? envs.ROLE_CODE_RECLUTADOR :
            null;

        if (expectedCode && accessCode !== expectedCode) {
            throw new ApiError(
                403,
                "La clave de activación no corresponde al perfil seleccionado",
                "INVALID_ACCESS_CODE",
            );
        }

        const usuario = rol === "administrador"
            ? await AppDataSource.transaction(async (manager) => {
                const empresaRepository = manager.getRepository(Empresa);
                if (empresa.nit) {
                    const existingCompany = await empresaRepository.existsBy({ nit: empresa.nit });
                    if (existingCompany) {
                        throw new ApiError(409, "Ya existe una empresa con ese NIT", "COMPANY_NIT_ALREADY_EXISTS");
                    }
                }

                const nuevaEmpresa = await empresaRepository.save(empresaRepository.create({
                    nombre: empresa.nombre,
                    nit: empresa.nit || undefined,
                    sector: empresa.sector || undefined,
                    ciudad: empresa.ciudad || undefined,
                }));
                const transactionUsuarioApplication = new UsuarioApplication(
                    new UsuarioAdapter(manager.getRepository(UsuarioEntity)),
                );
                return transactionUsuarioApplication.createUsuario({
                    empresaId: nuevaEmpresa.id,
                    nombres,
                    apellidos,
                    email,
                    password,
                    rol,
                    activo: true,
                });
            })
            : await this.createUsuarioForExistingCompany({
                empresaId: rol === "reclutador" ? empresaId as number : DEFAULT_EMPRESA_ID,
                nombres,
                apellidos,
                email,
                password,
                rol,
                activo: true,
            });

        res.status(201).json({ user: toPublicUsuario(usuario) });
    };

    private async createUsuarioForExistingCompany(
        usuario: Parameters<UsuarioApplication["createUsuario"]>[0],
    ) {
        const empresaExists = await AppDataSource.getRepository(Empresa).existsBy({ id: usuario.empresaId });
        if (!empresaExists) {
            throw new ApiError(404, "La empresa indicada no existe", "COMPANY_NOT_FOUND");
        }
        return this.usuarioApplication.createUsuario(usuario);
    }

    login = async (req: Request, res: Response): Promise<void> => {
        const usuario = await this.usuarioApplication.authenticate(req.body.email, req.body.password);

        if (!usuario) {
            throw new ApiError(401, "Correo o contraseña incorrectos", "INVALID_CREDENTIALS");
        }

        const accessToken = jwt.sign(
            { empresaId: usuario.empresaId, rol: usuario.rol },
            envs.JWT_SECRET,
            {
                subject: String(usuario.id),
                issuer: "ats-backend",
                audience: "ats-frontend",
                expiresIn: "1h",
            },
        );

        res.json({
            accessToken,
            tokenType: "Bearer",
            expiresIn: 3600,
            user: toPublicUsuario(usuario),
        });
    };
}