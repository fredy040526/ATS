import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Index } from "typeorm";
import { Empresa } from "./Empresas";
import { Usuario } from "./Usuarios";

@Entity('vacantes')
@Index("vacantes_estado_index", ["estado"])
export class Vacante {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Empresa, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: "empresa_id" })
    empresa!: Empresa;

    @Column({ type: "int" })
    empresa_id!: number;

    @ManyToOne(() => Usuario, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: "creado_por" })
    creadoPor?: Usuario;

    @Column({ type: "int", nullable: true })
    creado_por?: number;

    @Column({ type: "varchar", length: 150 })
    titulo!: string;

    @Column({ type: "varchar", length: 100, nullable: true })
    departamento?: string;

    @Column({ type: "text", nullable: true })
    descripcion?: string;

    @Column({ type: "text", nullable: true })
    requisitos?: string;

    @Column({ type: "varchar", length: 150, nullable: true })
    ubicacion?: string;

    @Column({ type: "varchar", length: 100, nullable: true })
    tipo_jornada?: string;

    @Column({ type: "varchar", length: 20, nullable: true })
    modalidad?: string;

    @Column({ type: "decimal", precision: 12, scale: 2, nullable: true })
    salario_min?: number;

    @Column({ type: "decimal", precision: 12, scale: 2, nullable: true })
    salario_max?: number;

    @Column({ type: "varchar", length: 20, default: 'abierta' })
    estado!: string;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha_publicacion!: Date;

    @Column({ type: "timestamp", nullable: true })
    fecha_cierre?: Date;
}