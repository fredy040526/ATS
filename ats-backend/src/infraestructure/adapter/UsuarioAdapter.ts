import { Repository } from "typeorm";
import { UsuarioPort } from "../../domain/UsuarioPort";
import { Usuario as UsuarioDomain } from "../../domain/Usuario";
import { Usuario as UsuarioEntity } from "../entities/Usuarios";

export class UsuarioAdapter implements UsuarioPort {
    private usuarioRepository: Repository<UsuarioEntity>;

    constructor(usuarioRepository: Repository<UsuarioEntity>) {
        this.usuarioRepository = usuarioRepository;
    }

    private toDomain(entity: UsuarioEntity): UsuarioDomain {
        return {
            id: entity.id,
            empresaId: entity.empresa_id,
            nombres: entity.nombres,
            apellidos: entity.apellidos,
            email: entity.email,
            password: entity.password,
            rol: entity.rol,
            activo: Boolean(entity.activo),
            fechaCreacion: entity.fecha_creacion,
        };
    }

    private toEntity(usuario: Omit<UsuarioDomain, "id" | "fechaCreacion">): UsuarioEntity {
        const usuarioEntity = new UsuarioEntity();

        usuarioEntity.empresa_id = usuario.empresaId;
        usuarioEntity.nombres = usuario.nombres;
        usuarioEntity.apellidos = usuario.apellidos;
        usuarioEntity.email = usuario.email;
        usuarioEntity.password = usuario.password;
        usuarioEntity.rol = usuario.rol;
        usuarioEntity.activo = usuario.activo;

        return usuarioEntity;
    }

    async findAll(): Promise<UsuarioDomain[]> {
        const entities = await this.usuarioRepository.find();
        return entities.map((e) => this.toDomain(e));
    }

    async findById(id: number): Promise<UsuarioDomain | null> {
        const entity = await this.usuarioRepository.findOneBy({ id });
        return entity ? this.toDomain(entity) : null;
    }

    async findByEmail(email: string): Promise<UsuarioDomain | null> {
        const entity = await this.usuarioRepository.findOneBy({ email });
        return entity ? this.toDomain(entity) : null;
    }

    async findByEmpresa(empresaId: number): Promise<UsuarioDomain[]> {
        const entities = await this.usuarioRepository.find({
            where: { empresa_id: empresaId },
        });
        return entities.map((e) => this.toDomain(e));
    }

    async create(data: Omit<UsuarioDomain, "id" | "fechaCreacion">): Promise<UsuarioDomain> {
        try {
            const newUsuario = this.toEntity(data);
            const savedUsuario = await this.usuarioRepository.save(newUsuario);
            return this.toDomain(savedUsuario);
        } catch (error) {
            console.error("Error creating user:", error);
            throw new Error("Error creando usuario");
        }
    }

    async update(id: number, data: Partial<UsuarioDomain>): Promise<UsuarioDomain> {
        const entity = await this.usuarioRepository.findOneBy({ id });
        if (!entity) {
            throw new Error("Usuario no encontrado");
        }

        if (data.empresaId !== undefined) entity.empresa_id = data.empresaId;
        if (data.nombres !== undefined) entity.nombres = data.nombres;
        if (data.apellidos !== undefined) entity.apellidos = data.apellidos;
        if (data.email !== undefined) entity.email = data.email;
        if (data.password !== undefined) entity.password = data.password;
        if (data.rol !== undefined) entity.rol = data.rol;
        if (data.activo !== undefined) entity.activo = data.activo;

        const actualizado = await this.usuarioRepository.save(entity);
        return this.toDomain(actualizado);
    }

    async delete(id: number): Promise<void> {
        await this.usuarioRepository.delete(id);
    }
}