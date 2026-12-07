// src/application/EvaluacionIaApplication.ts
import { IAiEvaluator } from '../domain/IAiEvaluator';
import { IEvaluacionRepository } from '../domain/IEvaluacionRepository';

export class EvaluacionIaApplication {
  constructor(
    private readonly aiEvaluator: IAiEvaluator,
    private readonly evaluacionRepo: IEvaluacionRepository
  ) {}

  async evaluarHojaDeVida(postulacionId: number, textoCv: string, requisitosVacante: string) {
    // 1. Invocar el puerto de la IA
    const analisis = await this.aiEvaluator.evaluarCv(textoCv, requisitosVacante);

    // 2. Guardar en base de datos mediante el repositorio
    const nuevaEvaluacion = await this.evaluacionRepo.guardar({
      postulacion: { id: postulacionId } as any,
      puntaje: analisis.puntajeCompatibilidad,
      detalles: JSON.stringify(analisis),
    });

    return {
      id: nuevaEvaluacion.id,
      ...analisis,
    };
  }
}