import { EvaluacionIa } from './EvaluacionIa';

export interface IEvaluacionRepository {
  guardar(evaluacion: Partial<EvaluacionIa>): Promise<EvaluacionIa>;
}