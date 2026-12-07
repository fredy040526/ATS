// domain/Usuario.ts
export const USUARIO_ROLES = ["postulante", "administrador", "reclutador"] as const;
export type UsuarioRol = (typeof USUARIO_ROLES)[number];
export interface Usuario {
  id: number;
  empresaId: number;
  nombres: string;
  apellidos: string;
  email: string;
  password: string;
  rol: UsuarioRol;
  activo: boolean;
  fechaCreacion: Date;
}