import { Column, Entity, PrimaryGeneratedColumn, OneToMany, CreateDateColumn } from "typeorm";
import { CvArchivo } from "./Cv_archivos";
import { FormacionAcademica } from "./Formacion_academica";
import { HvHabilidad } from "./Hv_habilidades";
import { ExperienciaLaboral } from "./Experiencia_laboral";

@Entity('hojas_de_vida')
export class HojaDeVida {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 100 })
    nombres!: string;

    @Column({ type: "varchar", length: 100 })
    apellidos!: string;

    @Column({ type: "varchar", length: 150, unique: true })
    email!: string;

    @Column({ type: "varchar", length: 30, nullable: true })
    telefono?: string;

    @Column({ type: "varchar", length: 100, nullable: true })
    ciudad?: string;

    @Column({ type: "varchar", length: 100, nullable: true })
    pais?: string;

    @Column({ type: "varchar", length: 255, nullable: true, name: "linkedin_url" })
    linkedinUrl?: string;

    @CreateDateColumn({ type: "timestamp", name: "fecha_registro" })
    fechaRegistro!: Date;

    // Relaciones inversas con las tablas hijas
    @OneToMany(() => CvArchivo, (cvArchivo) => cvArchivo.hojaDeVida)
    cvArchivos!: CvArchivo[];

    @OneToMany(() => FormacionAcademica, (formacion) => formacion.hojaDeVida)
    formacionesAcademicas!: FormacionAcademica[];

    @OneToMany(() => HvHabilidad, (hvHabilidad) => hvHabilidad.hojaDeVida)
    hvHabilidades!: HvHabilidad[];

    @OneToMany(() => ExperienciaLaboral, (experiencia) => experiencia.hojaDeVida)
    experienciasLaborales!: ExperienciaLaboral[];
}