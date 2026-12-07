export interface IAiEvaluator {
  evaluarCv(textoCv: string, requisitos: string): Promise<{
    puntajeCompatibilidad: number;
    habilidadesEncontradas: string[];
    habilidadesFaltantes: string[];
    resumenAnalisis: string;
  }>;
}