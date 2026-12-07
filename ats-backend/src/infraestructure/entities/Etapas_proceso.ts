import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Vacante } from "./Vacantes";

@Entity('etapas_proceso')
export class EtapaProceso {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Vacante, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "vacante_id" })
    vacante!: Vacante;

    @Column({ type: "int" })
    vacante_id!: number;

    @Column({ type: "varchar", length: 100 })
    nombre_etapa!: string;

    @Column({ type: "int" })
    orden!: number;
}