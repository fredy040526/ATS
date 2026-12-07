// domain/Vacante.ts
export interface Vacante {
  id: number;
  empresaId: number;
  creadoPor?: number;
  titulo: string;
  departamento?: string;
  descripcion?: string;
  requisitos?: string;
  ubicacion?: string;
  tipoJornada?: string;
  modalidad?: string;
  salarioMin?: number;
  salarioMax?: number;
  estado: string;
  fechaPublicacion: Date;
  fechaCierre?: Date;
}