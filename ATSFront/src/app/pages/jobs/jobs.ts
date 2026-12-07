import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { JOB_STATUSES } from '../../data';
import type { Job, JobStatus } from '../../models';
import { statusLabel } from '../../utils';
import { VacantesService } from '../../vacantes.service';

@Component({
  selector: 'app-jobs',
  imports: [],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css',
})
export class JobsComponent implements OnInit {
  private readonly vacantes = inject(VacantesService);

  readonly jobs = signal<Job[]>([]);
  readonly statuses = JOB_STATUSES;
  readonly showForm = signal(false);
  readonly error = signal('');
  readonly statusLabel = statusLabel;

  readonly openCount = computed(() => this.jobs().filter((j) => j.status === 'abierta').length);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.jobs.set(await this.vacantes.listar());
      this.error.set('');
    } catch (err) {
      this.error.set(this.message(err, 'No se pudieron cargar las vacantes.'));
    }
  }

  toggleForm(): void {
    this.showForm.update((v) => !v);
  }

  async remove(id: number): Promise<void> {
    try {
      await this.vacantes.eliminar(id);
      this.jobs.update((list) => list.filter((j) => j.id !== id));
      this.error.set('');
    } catch (err) {
      this.error.set(this.message(err, 'No se pudo eliminar la vacante.'));
    }
  }

  async onChangeStatus(job: Job, event: Event): Promise<void> {
    const select = event.target as HTMLSelectElement;
    const status = select.value as JobStatus;
    try {
      await this.vacantes.cambiarEstado(job.id, status);
      this.jobs.update((list) => list.map((j) => (j.id === job.id ? { ...j, status } : j)));
      this.error.set('');
    } catch (err) {
      select.value = job.status;
      this.error.set(this.message(err, 'No se pudo cambiar el estado.'));
    }
  }

  async onAdd(event: Event): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const read = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement).value.trim();
    const title = read('title');
    const department = read('department');
    const location = read('location');
    const type = read('type');

    if (!title || !department || !location || !type) {
      return;
    }

    try {
      const created = await this.vacantes.crear({ title, department, location, type });
      this.jobs.update((list) => [created, ...list]);
      form.reset();
      this.showForm.set(false);
      this.error.set('');
    } catch (err) {
      this.error.set(this.message(err, 'No se pudo crear la vacante.'));
    }
  }

  private message(err: any, fallback: string): string {
    const e = err?.error;
    const msg = e?.message ?? e?.error ?? e;
    if (typeof msg === 'string') return msg;
    if (msg && typeof msg === 'object') return msg.message ?? msg.mensaje ?? fallback;
    return fallback;
  }
}