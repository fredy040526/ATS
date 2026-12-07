import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { HojaDeVida } from "./Hojas_de_vida";

@Entity('formacion_academica')
export class FormacionAcademica {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => HojaDeVida, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "hoja_de_vida_id" })
    hojaDeVida!: HojaDeVida;

    @Column({ type: "int" })
    hoja_de_vida_id!: number;

    @Column({ type: "varchar", length: 150 })
    institucion!: string;

    @Column({ type: "varchar", length: 150, nullable: true })
    titulo?: string;

    @Column({ type: "varchar", length: 50, nullable: true })
    nivel_educativo?: string;

    @Column({ type: "date", nullable: true })
    fecha_inicio?: Date;

    @Column({ type: "date", nullable: true })
    fecha_fin?: Date;
}