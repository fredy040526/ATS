import { Router } from 'express';
import { EvaluacionController } from '../controller/EvaluacionController';

const router = Router();

router.post('/evaluar', EvaluacionController.evaluar);

export default router;