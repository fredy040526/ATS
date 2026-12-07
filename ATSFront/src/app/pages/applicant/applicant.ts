import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, FileText, FileUp, MapPin, BriefcaseBusiness, Clock, CircleCheck, Sparkles, Trash2, ExternalLink, CircleAlert, ArrowRight } from 'lucide-angular';
import { AuthService } from '../../auth.service';
import { ApplicantPortalService } from '../../applicant-portal.service';
import { JOBS } from '../../data';
import type { Job } from '../../models';

@Component({
  selector: 'app-applicant-portal',
  imports: [LucideAngularModule],
  templateUrl: './applicant.html',
  styleUrl: './applicant.css',
})
export class ApplicantPortalComponent {
  private readonly auth = inject(AuthService);
  private readonly portal = inject(ApplicantPortalService);

  readonly user = this.auth.currentUser;
  readonly resume = this.portal.resume;
  readonly applications = this.portal.applications;
  readonly openJobs = JOBS.filter((job) => job.status === 'abierta');
  readonly errorMessage = signal<string | null>(null);
  readonly noticeMessage = signal<string | null>(null);
  readonly isLoading = signal(true);
  readonly profileProgress = computed(() => (this.resume() ? 100 : 65));
  readonly icons = {
    file: FileText,
    upload: FileUp,
    location: MapPin,
    work: BriefcaseBusiness,
    clock: Clock,
    applied: CircleCheck,
    sparkle: Sparkles,
    remove: Trash2,
    download: ExternalLink,
    alert: CircleAlert,
    arrow: ArrowRight,
  };

  constructor() {
    const email = this.user()?.email;
    if (email) {
      void this.portal.load(email).finally(() => this.isLoading.set(false));
    } else {
      this.isLoading.set(false);
    }
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    const email = this.user()?.email;
    this.errorMessage.set(null);
    this.noticeMessage.set(null);

    if (!file || !email) return;

    const error = await this.portal.saveResume(email, file);
    if (error) {
      this.errorMessage.set(error);
      input.value = '';
      return;
    }

    this.noticeMessage.set('Tu hoja de vida quedó guardada en este navegador.');
    input.value = '';
  }

  async removeResume(): Promise<void> {
    const email = this.user()?.email;
    if (!email) return;
    await this.portal.removeResume(email);
    this.noticeMessage.set('Se quitó la hoja de vida guardada.');
  }

  async downloadResume(): Promise<void> {
    const email = this.user()?.email;
    if (!email) return;
    const file = await this.portal.getResumeFile(email);
    if (!file) return;

    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
  }

  applyToJob(job: Job): void {
    const email = this.user()?.email;
    if (!email) return;
    if (!this.resume()) {
      this.errorMessage.set('Carga tu hoja de vida antes de enviar una postulación.');
      return;
    }

    this.errorMessage.set(null);
    if (!this.portal.applyToJob(email, job)) {
      this.noticeMessage.set('Ya enviaste tu postulación a este cargo.');
      return;
    }
    this.noticeMessage.set(`Tu postulación a ${job.title} quedó registrada.`);
  }

  hasApplied(jobId: number): boolean {
    return this.portal.hasApplied(jobId);
  }

  firstName(): string {
    return this.user()?.name.split(' ')[0] ?? 'Postulante';
  }

  formatFileSize(bytes: number): string {
    return bytes < 1024 * 1024
      ? `${Math.max(1, Math.round(bytes / 1024))} KB`
      : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  formatDate(value: string): string {
    return new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value));
  }
}