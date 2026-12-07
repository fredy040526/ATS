import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_URL } from './api.config';
import type { Job } from './models';

interface VacanteApi {
  id: number;
  titulo: string;
  departamento: string;
  ubicacion: string;
  tipoJornada: string;
  estado: Job['status'];
}

export interface NuevaVacante {
  title: string;
  department: string;
  location: string;
  type: string;
  status?: Job['status'];
}

const toJob = (v: VacanteApi): Job => ({
  id: v.id,
  title: v.titulo,
  department: v.departamento,
  location: v.ubicacion,
  type: v.tipoJornada,
  status: v.estado,
});

@Injectable({ providedIn: 'root' })
export class VacantesService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/vacantes`;

  async listar(): Promise<Job[]> {
    const res = await firstValueFrom(this.http.get<VacanteApi[]>(this.url));
    return res.map(toJob);
  }

  async listarPublicas(): Promise<Job[]> {
    const res = await firstValueFrom(this.http.get<VacanteApi[]>(`${this.url}/publicas`));
    return res.map(toJob);
  }

  async crear(data: NuevaVacante): Promise<Job> {
    const res = await firstValueFrom(
      this.http.post<VacanteApi>(this.url, {
        titulo: data.title,
        departamento: data.department,
        ubicacion: data.location,
        tipoJornada: data.type,
        estado: data.status ?? 'abierta',
      }),
    );
    return toJob(res);
  }

  async cambiarEstado(id: number, estado: Job['status']): Promise<void> {
    await firstValueFrom(this.http.patch(`${this.url}/${id}`, { estado }));
  }

  async eliminar(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.url}/${id}`));
  }
}