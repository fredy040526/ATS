import { IAiEvaluator } from '../../domain/IAiEvaluator';
import { envs } from '../config/environment-vars';
import { GoogleGenerativeAI } from '@google/generative-ai';

export class GeminiAdapter implements IAiEvaluator {
  private ai: GoogleGenerativeAI;

  constructor() {
    const apiKey = envs.GEMINI_API_KEY || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY no está configurada en las variables de entorno.');
    }

    process.env.GEMINI_API_KEY = apiKey;
    this.ai = new GoogleGenerativeAI(apiKey);
  }

  async evaluarCv(textoCv: string, requisitos: string) {
    const prompt = `
      Eres un experto evaluador de reclutamiento y selección ATS.
      Analiza la siguiente hoja de vida frente a los requisitos de la vacante.

      Requisitos de la Vacante:
      ${requisitos}

      Hoja de Vida del Candidato:
      ${textoCv}

      Devuelve ÚNICAMENTE un JSON válido con la siguiente estructura:
      {
        "puntajeCompatibilidad": número del 0 al 100,
        "habilidadesEncontradas": ["habilidad1", "habilidad2"],
        "habilidadesFaltantes": ["habilidad1", "habilidad2"],
        "resumenAnalisis": "Resumen conciso del perfil"
      }
    `;

    const modelName = 'gemini-1.5-flash';
    let intentos = 3;
    let esperaMs = 3000;

    while (intentos > 0) {
      try {
        console.log(`[Gemini API] Solicitando evaluación con ${modelName}...`);

        const model = this.ai.getGenerativeModel({
          model: modelName,
          generationConfig: {
            responseMimeType: 'application/json',
          },
        });

        const response = await model.generateContent(prompt);
        const text = response.response.text();

        if (!text) {
          throw new Error('La respuesta de Gemini vino vacía.');
        }

        return JSON.parse(text);
      } catch (error: any) {
        intentos--;
        const errorMsg = error.message || error.toString();

        console.warn(`[Gemini API] Error en intento (${3 - intentos}/3):`, errorMsg);

        if (intentos > 0) {
          console.warn(`[Gemini API] Reintentando en ${esperaMs / 1000}s...`);
          await new Promise((resolve) => setTimeout(resolve, esperaMs));
          esperaMs *= 2;
        } else {
          throw new Error(`Error en la API de Gemini: ${errorMsg}`);
        }
      }
    }
  }
}