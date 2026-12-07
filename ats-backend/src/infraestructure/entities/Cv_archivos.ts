import "reflect-metadata";
import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Index } from "typeorm";
import { HojaDeVida } from "./Hojas_de_vida"; // Asegúrate de tener la ruta correcta a tu entidad HojaDeVida

@Entity('cv_archivos')
@Index("cv_archivos_hoja_de_vida_id_version_unique", ["hoja_de_vida_id", "version"] as (keyof CvArchivo)[], { unique: true })
export class CvArchivo {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => HojaDeVida, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: "hoja_de_vida_id" })
    hojaDeVida!: HojaDeVida;

    @Column({ type: "int" })
    hoja_de_vida_id!: number;

    @Column({ type: "varchar", length: 500 })
    archivo_url!: string;

    @Column({ type: "varchar", length: 10 })
    formato!: string;

    @Column({ type: "text", nullable: true })
    texto_extraido!: string;

    @Column({ type: "varchar", length: 64, nullable: true })
    hash_archivo!: string;

    @Column({ type: "int", default: 1 })
    version!: number;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha_carga!: Date;
}