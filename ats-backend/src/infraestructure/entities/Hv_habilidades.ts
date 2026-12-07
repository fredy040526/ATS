import { Column, Entity, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { HojaDeVida } from "./Hojas_de_vida";
import { Habilidad } from "./Habilidades";

@Entity('hv_habilidades')
export class HvHabilidad {
    @PrimaryColumn({ type: "int" })
    hoja_de_vida_id!: number;

    @PrimaryColumn({ type: "int" })
    habilidad_id!: number;

    @ManyToOne(() => HojaDeVida, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "hoja_de_vida_id" })
    hojaDeVida!: HojaDeVida;

    @ManyToOne(() => Habilidad, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "habilidad_id" })
    habilidad!: Habilidad;

    @Column({ type: "varchar", length: 20, nullable: true })
    nivel?: string;

    @Column({ type: "varchar", length: 20, default: 'ia' })
    fuente!: string;
}