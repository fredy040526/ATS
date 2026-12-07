import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { UsuarioRol } from "../../domain/Usuario";

@Entity('usuarios')
export class Usuario {
    @PrimaryGeneratedColumn()
    id!: number; 

    @Column({ type: "int" })
    empresa_id!: number;

    @Column({ type: "varchar", length: 100 })
    nombres!: string;

    @Column({ type: "varchar", length: 100 })
    apellidos!: string;

    @Column({ type: "varchar", length: 150, unique: true })
    email!: string;

    @Column({ type: "varchar", length: 255 })
    password!: string;

    @Column({ type: "varchar", length: 30 })
    rol!: UsuarioRol;

    @Column({ type: "boolean", default: true })
    activo!: boolean;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha_creacion!: Date;
}