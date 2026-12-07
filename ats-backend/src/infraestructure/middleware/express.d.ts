import { UsuarioRol } from "../../domain/Usuario";

declare global {
    namespace Express {
        interface Request {
            auth?: {
                id: number;
                empresaId: number;
                rol: UsuarioRol;
            };
        }
    }
}

export {};