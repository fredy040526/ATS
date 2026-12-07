import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Postulacion } from "./Postulaciones";

@Entity('evaluaciones_ia')
export class EvaluacionIa {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Postulacion, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "postulacion_id" })
    postulaciones!: Postulacion;

    @Column({ type: "int" })
    postulacion_id!: number;

    @Column({ type: "varchar", length: 100, nullable: true })
    modelo_usado?: string;

    @Column({ type: "decimal", precision: 5, scale: 2, nullable: true })
    puntaje?: number;

    @Column({ type: "int", nullable: true })
    criterios_json?: number;

    @Column({ type: "text", nullable: true })
    observaciones?: string;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha_evaluacion!: Date;
}