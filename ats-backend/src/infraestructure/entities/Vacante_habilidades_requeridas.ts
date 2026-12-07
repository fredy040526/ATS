import { Column, Entity, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { Vacante } from "./Vacantes";
import { Habilidad } from "./Habilidades";

@Entity('vacante_habilidades_requeridas')
export class VacanteHabilidadRequerida {
    @PrimaryColumn({ type: "int" })
    vacante_id!: number;

    @PrimaryColumn({ type: "int" })
    habilidad_id!: number;

    @ManyToOne(() => Vacante, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "vacante_id" })
    vacante!: Vacante;

    @ManyToOne(() => Habilidad, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "habilidad_id" })
    habilidad!: Habilidad;

    @Column({ type: "varchar", length: 20, nullable: true })
    nivel_requerido?: string;


    @Column({ type: "boolean", default: true })
    es_obligatoria!: boolean;

}