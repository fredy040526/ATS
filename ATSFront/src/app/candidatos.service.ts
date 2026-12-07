import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_URL } from './api.config';
import type { Candidate } from './models';

export interface MiPostulacion {
  jobId: number;
  title: string;
  appliedAt: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class CandidatosService {
  private readonly http = inject(HttpClient);

  // --- Panel de administrador / reclutador ---
  async listar(): Promise<Candidate[]> {
    const res = await firstValueFrom(this.http.get<Candidate[]>(`${API_URL}/candidatos`));
    return res.map((c) => ({ ...c, appliedDate: String(c.appliedDate).slice(0, 10) }));
  }

  async cambiarEstado(id: number, status: Candidate['status']): Promise<void> {
    await firstValueFrom(this.http.patch(`${API_URL}/candidatos/${id}`, { estado: status }));
  }

  async eliminar(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${API_URL}/candidatos/${id}`));
  }

  // --- Portal del postulante ---
  async postular(vacanteId: number): Promise<void> {
    await firstValueFrom(this.http.post(`${API_URL}/postulaciones`, { vacanteId }));
  }

  async misPostulaciones(): Promise<MiPostulacion[]> {
    return firstValueFrom(this.http.get<MiPostulacion[]>(`${API_URL}/postulaciones/mias`));
  }
}