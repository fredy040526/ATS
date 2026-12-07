// domain/Postulacion.ts
export interface Postulacion {
  id: number;
  hojaDeVidaId: number;
  vacanteId: number;
  cvArchivoId?: number;
  estado: string;
  puntajeCompatibilidadIa?: number;
  fechaPostulacion: Date;
}