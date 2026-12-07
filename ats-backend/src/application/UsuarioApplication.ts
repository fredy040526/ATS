import { Usuario } from "../domain/Usuario";
import { UsuarioPort } from "../domain/UsuarioPort";
import { ApplicationError } from "./ApplicationError";
import bcrypt from "bcryptjs";

export class UsuarioApplication {
    constructor(private readonly port: UsuarioPort) {}

    async listUsuarios(): Promise<Usuario[]> {
        return this.port.findAll();
    }

    async findUsuario(id: number): Promise<Usuario> {
        const usuario = await this.port.findById(id);
        if (!usuario) {
            throw new ApplicationError("USER_NOT_FOUND", "Usuario no encontrado");
        }

        return usuario;
    }

    async listUsuariosPorEmpresa(empresaId: number): Promise<Usuario[]> {
        return this.port.findByEmpresa(empresaId);
    }

    async createUsuario(usuario: Omit<Usuario, "id" | "fechaCreacion">): Promise<Usuario> {
        const existingUser = await this.port.findByEmail(usuario.email);
        if (existingUser) {
            throw new ApplicationError("EMAIL_ALREADY_EXISTS", "Ya existe un usuario con ese email");
        }

        return this.port.create({
            ...usuario,
            password: await bcrypt.hash(usuario.password, 12),
        });
    }

    async updateUsuario(id: number, cambios: Partial<Usuario>): Promise<Usuario> {
        const existingUser = await this.findUsuario(id);
        if (cambios.email && cambios.email !== existingUser.email) {
            const userWithEmail = await this.port.findByEmail(cambios.email);
            if (userWithEmail) {
                throw new ApplicationError("EMAIL_ALREADY_EXISTS", "Ya existe un usuario con ese email");
            }
        }

        const cambiosContrasena = cambios.password
            ? { ...cambios, password: await bcrypt.hash(cambios.password, 12) }
            : cambios;

        return this.port.update(id, cambiosContrasena);
    }

    async deleteUsuario(id: number): Promise<void> {
        await this.findUsuario(id);
        await this.port.delete(id);
    }

    async authenticate(email: string, password: string): Promise<Usuario | null> {
        const usuario = await this.port.findByEmail(email);
        if (!usuario || !usuario.activo) {
            return null;
        }

        const validPassword = await bcrypt.compare(password, usuario.password).catch(() => false);
        return validPassword ? usuario : null;
    }
}
