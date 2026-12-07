// domain/CvArchivo.ts
export interface CvArchivo {
  id: number;
  hojaDeVidaId: number;
  archivoUrl: string;
  formato: string;
  textoExtraido?: string;
  hashArchivo?: string;
  version: number;
  fechaCarga: Date;
}