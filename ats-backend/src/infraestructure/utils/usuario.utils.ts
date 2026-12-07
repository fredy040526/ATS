import { Usuario } from "../../domain/Usuario";

export type UsuarioPublico = Omit<Usuario, "password">;

export const toPublicUsuario = ({ password: _password, ...usuario }: Usuario): UsuarioPublico => usuario;