import { Request, Response } from 'express';
import { EvaluacionIaApplication } from '../../application/EvaluacionIaApplication';
import { GeminiAdapter } from '../adapter/GeminiAiAdapter';
import { EvaluacionRepositoryImpl } from '../adapter/EvaluacionRepositoryImpl';

const geminiAdapter = new GeminiAdapter();
const evaluacionRepo = new EvaluacionRepositoryImpl();
const evaluacionApp = new EvaluacionIaApplication(geminiAdapter, evaluacionRepo);

export class EvaluacionController {
  static async evaluar(req: Request, res: Response) {
    try {
      const { postulacionId, textoCv, requisitosVacante } = req.body;

      const resultado = await evaluacionApp.evaluarHojaDeVida(
        postulacionId,
        textoCv,
        requisitosVacante
      );

      return res.status(200).json(resultado);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }
}