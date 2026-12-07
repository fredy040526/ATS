import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Postulacion } from '../infraestructure/entities/Postulaciones';

@Entity('evaluaciones_ia')
export class EvaluacionIa {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('float')
  puntaje!: number;

  @Column('text')
  detalles!: string;

  // Usa la función flecha () => Postulacion
  @ManyToOne(() => Postulacion, { nullable: false })
  @JoinColumn({ name: 'postulacion_id' })
  postulacion!: Postulacion;
}