import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";

@Entity('empresas') // Nombre exacto de la tabla en tu BD
export class Empresa {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 150 })
    nombre!: string;

    @Column({ type: "varchar", length: 30, unique: true, nullable: true })
    nit!: string;

    @Column({ type: "varchar", length: 100, nullable: true })
    sector!: string;

    @Column({ type: "varchar", length: 100, nullable: true })
    ciudad!: string;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha_creacion!: Date;

}