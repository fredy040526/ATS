import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_URL } from './api.config';

export type UserRole = 'administrador' | 'reclutador' | 'postulante';

export interface AppUser {
  name: string;
  email: string;
  role: UserRole;
}

const SESSION_KEY = 'arepa-fabrica-session';
const TOKEN_KEY = 'arepa-fabrica-token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  readonly currentUser = signal<AppUser | null>(this.readSession());

  async register(input: {
    name: string;
    email: string;
    role: UserRole;
    password?: string;
    accessCode?: string;
    companyName?: string;
    companyId?: number;
  }): Promise<string | null> {
    const parts = input.name.trim().split(/\s+/);
    const nombres = parts[0] ?? '';
    const apellidos = parts.slice(1).join(' ') || nombres;

    const body: Record<string, unknown> = {
      nombres,
      apellidos,
      email: input.email.trim().toLowerCase(),
      password: input.password ?? '',
      rol: input.role,
      accessCode: input.accessCode ?? '',
    };
    if (input.role === 'administrador') {
      body['empresa'] = { nombre: input.companyName?.trim() || 'Arepa Fábrica' };
    } else if (input.role === 'reclutador') {
      body['empresaId'] = input.companyId ?? 1;
    }

    try {
      await firstValueFrom(this.http.post(`${API_URL}/auth/register`, body));
      return null;
    } catch (err) {
      return this.errorMessage(err, 'No se pudo crear la cuenta.');
    }
  }

  async login(email: string, password: string, role: UserRole): Promise<boolean> {
    try {
      const res: any = await firstValueFrom(
        this.http.post(`${API_URL}/auth/login`, {
          email: email.trim().toLowerCase(),
          password,
        }),
      );
      const token = res.token ?? res.accessToken;
      const u = res.usuario ?? res.user ?? res.data?.usuario ?? res.data?.user;
      if (!token || !u) return false;

      const userRole = (u.rol ?? u.role) as UserRole;
      if (userRole !== role) return false;

      const user: AppUser = {
        name: u.name ?? `${u.nombres ?? ''} ${u.apellidos ?? ''}`.trim(),
        email: u.email,
        role: userRole,
      };
      sessionStorage.setItem(TOKEN_KEY, token);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
      this.currentUser.set(user);
      return true;
    } catch {
      return false;
    }
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    this.currentUser.set(null);
  }

  accessCodeHint(_role: UserRole): string | null {
    return null; // el código ahora lo valida el backend; no se expone en el front
  }

  private errorMessage(err: any, fallback: string): string {
    const e = err?.error;
    return e?.message ?? e?.error ?? (typeof e === 'string' ? e : fallback);
  }

  private readSession(): AppUser | null {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? 'null') as AppUser | null;
    } catch {
      return null;
    }
  }
}