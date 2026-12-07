import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Postulacion } from "./Postulaciones";
import { Usuario } from "./Usuarios"; // Asumiendo que el entrevistador es un usuario del sistema

@Entity('entrevistas')
export class Entrevista {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Postulacion, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "postulacion_id" })
    postulacion!: Postulacion;

    @Column({ type: "int" })
    postulacion_id!: number;

    @ManyToOne(() => Usuario, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: "entrevistador_id" })
    entrevistador?: Usuario;

    @Column({ type: "int", nullable: true })
    entrevistador_id?: number;

    @Column({ type: "varchar", length: 30, nullable: true })
    tipo?: string;

    @Column({ type: "varchar", length: 20, nullable: true })
    modalidad?: string;

    @Column({ type: "timestamp" })
    fecha_hora!: Date;

    @Column({ type: "varchar", length: 20, nullable: true })
    resultado?: string;

    @Column({ type: "text", nullable: true })
    notas?: string;
}