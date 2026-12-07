import { Injectable, signal } from '@angular/core';
import type { Job } from './models';

export interface ResumeInfo {
  name: string;
  size: number;
  type: string;
  updatedAt: string;
}

interface StoredResume extends ResumeInfo {
  email: string;
  file: File;
}

export interface ApplicantApplication {
  jobId: number;
  title: string;
  appliedAt: string;
  status: string;
}

const DATABASE_NAME = 'crujientes-candidate-portal';
const DATABASE_VERSION = 1;
const RESUME_STORE = 'resumes';

@Injectable({ providedIn: 'root' })
export class ApplicantPortalService {
  readonly resume = signal<ResumeInfo | null>(null);
  readonly applications = signal<ApplicantApplication[]>([]);

  async load(email: string): Promise<void> {
    this.applications.set(this.readApplications(email));
    const stored = await this.getStoredResume(email);
    this.resume.set(stored ? this.resumeInfo(stored) : null);
  }

  async saveResume(email: string, file: File): Promise<string | null> {
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !['pdf', 'doc', 'docx'].includes(extension)) {
      return 'El archivo debe estar en formato PDF, DOC o DOCX.';
    }
    if (file.size > 5 * 1024 * 1024) {
      return 'El archivo supera el límite de 5 MB.';
    }
    if (file.size === 0) return 'El archivo está vacío. Selecciona otro documento.';

    const stored: StoredResume = {
      email: email.toLowerCase(),
      name: file.name,
      size: file.size,
      type: file.type || extension,
      updatedAt: new Date().toISOString(),
      file,
    };

    try {
      const database = await this.openDatabase();
      await this.writeResume(database, stored);
      this.resume.set(this.resumeInfo(stored));
      return null;
    } catch {
      return 'No se pudo guardar el archivo en este navegador. Intenta de nuevo.';
    }
  }

  async removeResume(email: string): Promise<void> {
    const database = await this.openDatabase();
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(RESUME_STORE, 'readwrite');
      transaction.objectStore(RESUME_STORE).delete(email.toLowerCase());
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
    this.resume.set(null);
  }

  async getResumeFile(email: string): Promise<File | null> {
    const stored = await this.getStoredResume(email);
    return stored?.file ?? null;
  }

  applyToJob(email: string, job: Job): boolean {
    const applications = this.readApplications(email);
    if (applications.some((application) => application.jobId === job.id)) return false;

    applications.unshift({
      jobId: job.id,
      title: job.title,
      appliedAt: new Date().toISOString(),
      status: 'Recibida',
    });
    this.writeApplications(email, applications);
    this.applications.set(applications);
    return true;
  }

  hasApplied(jobId: number): boolean {
    return this.applications().some((application) => application.jobId === jobId);
  }

  private resumeInfo(stored: StoredResume): ResumeInfo {
    return {
      name: stored.name,
      size: stored.size,
      type: stored.type,
      updatedAt: stored.updatedAt,
    };
  }

  private openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      if (!globalThis.indexedDB) {
        reject(new Error('IndexedDB is unavailable'));
        return;
      }

      const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(RESUME_STORE)) {
          database.createObjectStore(RESUME_STORE, { keyPath: 'email' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Database upgrade is blocked'));
    });
  }

  private getStoredResume(email: string): Promise<StoredResume | null> {
    return this.openDatabase().then((database) =>
      new Promise((resolve, reject) => {
        const request = database
          .transaction(RESUME_STORE, 'readonly')
          .objectStore(RESUME_STORE)
          .get(email.toLowerCase());
        request.onsuccess = () => resolve((request.result as StoredResume | undefined) ?? null);
        request.onerror = () => reject(request.error);
      }),
    );
  }

  private writeResume(database: IDBDatabase, resume: StoredResume): Promise<void> {
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(RESUME_STORE, 'readwrite');
      transaction.objectStore(RESUME_STORE).put(resume);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  private readApplications(email: string): ApplicantApplication[] {
    try {
      return JSON.parse(localStorage.getItem(this.applicationsKey(email)) ?? '[]') as ApplicantApplication[];
    } catch {
      return [];
    }
  }

  private writeApplications(email: string, applications: ApplicantApplication[]): void {
    localStorage.setItem(this.applicationsKey(email), JSON.stringify(applications));
  }

  private applicationsKey(email: string): string {
    return `crujientes-applications:${email.toLowerCase()}`;
  }
}