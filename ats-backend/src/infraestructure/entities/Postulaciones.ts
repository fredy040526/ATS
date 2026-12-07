import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Index } from "typeorm";
import { HojaDeVida } from "./Hojas_de_vida";
import { Vacante } from "./Vacantes";
import { CvArchivo } from "./Cv_archivos";

@Entity('postulaciones')
@Index("postulaciones_hoja_de_vida_id_vacante_id_unique", ["hoja_de_vida_id", "vacante_id"] as (keyof Postulacion)[], { unique: true })
@Index("postulaciones_estado_index", ["estado"])
export class Postulacion {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => HojaDeVida, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: "hoja_de_vida_id" })
    hojaDeVida!: HojaDeVida;

    // 1. En Postgres el tipo entero estándar es "integer" o "int4"
    @Column({ type: "integer" })
    hoja_de_vida_id!: number;

    @ManyToOne(() => Vacante, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: "vacante_id" })
    vacante!: Vacante;

    // 2. Tipo adaptado a "integer"
    @Column({ type: "integer" })
    vacante_id!: number;

    @ManyToOne(() => CvArchivo, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: "cv_archivo_id" })
    cvArchivo?: CvArchivo;

    // 3. Tipo adaptado a "integer"
    @Column({ type: "integer", nullable: true })
    cv_archivo_id?: number;

    @Column({ type: "varchar", length: 30, default: 'recibida' })
    estado!: string;

    // TypeORM mapea "decimal" directamente al tipo numeric/decimal nativo de Postgres
    @Column({ type: "decimal", precision: 5, scale: 2, nullable: true })
    puntaje_compatibilidad_ia?: number;

    // Postgres maneja "timestamp" o "timestamp with time zone" impecablemente
    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha_postulacion!: Date;
}