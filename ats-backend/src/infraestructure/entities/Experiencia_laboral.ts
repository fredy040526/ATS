import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { HojaDeVida } from "./Hojas_de_vida";

@Entity('experiencia_laboral')
export class ExperienciaLaboral {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => HojaDeVida, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "hoja_de_vida_id" })
    hojaDeVida!: HojaDeVida;

    @Column({ type: "int" })
    hoja_de_vida_id!: number;

    @Column({ type: "varchar", length: 150 })
    empresa!: string;

    @Column({ type: "varchar", length: 150 })
    cargo!: string;

    @Column({ type: "date", nullable: true })
    fecha_inicio?: Date;

    @Column({ type: "date", nullable: true })
    fecha_fin?: Date;


    @Column({ type: "boolean", default: false })
    es_actual!: boolean;

    

    @Column({ type: "text", nullable: true })
    descripcion?: string;
}