import { Repository } from 'typeorm';
import { AppDataSource } from '../config/data-base';
import { EvaluacionIa as EvaluacionIaEntity } from '../entities/Evaluaciones_ia';
import { EvaluacionIa as EvaluacionIaDomain } from '../../domain/EvaluacionIa';
import { IEvaluacionRepository } from '../../domain/IEvaluacionRepository';

export class EvaluacionRepositoryImpl implements IEvaluacionRepository {
  private repo: Repository<EvaluacionIaEntity>;

  constructor() {
    this.repo = AppDataSource.getRepository(EvaluacionIaEntity);
  }

  async guardar(evaluacion: Partial<EvaluacionIaDomain>): Promise<EvaluacionIaDomain> {
    // 1. Convertir/crear la entidad de TypeORM con los datos recibidos de dominio
    const nuevaEntidad = this.repo.create(evaluacion as Partial<EvaluacionIaEntity>);
    
    // 2. Guardar en la base de datos MySQL
    const guardado = await this.repo.save(nuevaEntidad);

    // 3. Retornar el objeto con la forma que espera la capa de Dominio
    return guardado as unknown as EvaluacionIaDomain;
  }
}