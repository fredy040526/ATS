import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Postulacion } from "./Postulaciones";
import { EtapaProceso } from "./Etapas_proceso";

@Entity('postulacion_etapas')
export class PostulacionEtapa {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Postulacion, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "postulacion_id" })
    postulacion!: Postulacion;

    @Column({ type: "int" })
    postulacion_id!: number;

    @ManyToOne(() => EtapaProceso, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: "etapa_id" })
    etapa!: EtapaProceso;

    @Column({ type: "int" })
    etapa_id!: number;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha_entrada!: Date;

    @Column({ type: "timestamp", nullable: true })
    fecha_salida?: Date;

    @Column({ type: "varchar", length: 20, nullable: true })
    resultado?: string;

    @Column({ type: "text", nullable: true })
    comentarios?: string;
}