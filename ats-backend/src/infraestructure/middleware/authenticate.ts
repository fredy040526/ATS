import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { USUARIO_ROLES, UsuarioRol } from "../../domain/Usuario";
import { envs } from "../config/environment-vars";
import { ApiError } from "./ApiError";

declare global {
    namespace Express {
        interface Request {
            auth?: { id: number; empresaId: number; rol: UsuarioRol };
        }
    }
}

export const authenticate = (req: Request, _res: Response, next: NextFunction): void => {
    const authorization = req.header("authorization");
    const match = authorization?.match(/^Bearer\s+(.+)$/i);

    if (!match) {
        next(new ApiError(401, "Se requiere un token Bearer", "AUTHENTICATION_REQUIRED"));
        return;
    }

    try {
        const payload = jwt.verify(match[1], envs.JWT_SECRET, {
            issuer: "ats-backend",
            audience: "ats-frontend",
        });

        if (typeof payload === "string" || typeof payload.sub !== "string") {
            throw new Error("Invalid token payload");
        }

        const id = Number(payload.sub);
        const empresaId = payload.empresaId;
        const rol = payload.rol;

        if (
            !Number.isInteger(id) || id <= 0 ||
            typeof empresaId !== "number" || !Number.isInteger(empresaId) ||
            typeof rol !== "string" || !USUARIO_ROLES.includes(rol as UsuarioRol)
        ) {
            throw new Error("Invalid token claims");
        }

        req.auth = { id, empresaId, rol: rol as UsuarioRol };
        next();
    } catch {
        next(new ApiError(401, "El token no es válido o ha expirado", "INVALID_TOKEN"));
    }
};

export const authorizeRoles = (...roles: UsuarioRol[]) => (
    req: Request,
    _res: Response,
    next: NextFunction,
): void => {
    if (!req.auth || !roles.includes(req.auth.rol)) {
        next(new ApiError(403, "No tienes permisos para realizar esta operación", "FORBIDDEN"));
        return;
    }

    next();
};