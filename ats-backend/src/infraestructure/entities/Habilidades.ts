import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('habilidades')
export class Habilidad {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 100, unique: true })
    nombre!: string;

    @Column({ type: "varchar", length: 50, nullable: true })
    categoria?: string;
}