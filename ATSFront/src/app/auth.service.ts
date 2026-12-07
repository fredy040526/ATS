import { Injectable, signal } from '@angular/core';

export type UserRole = 'administrador' | 'reclutador' | 'postulante';

export interface AppUser {
  name: string;
  email: string;
  role: UserRole;
}

interface StoredAccount extends AppUser {
  passwordHash: string;
}

const ACCOUNTS_KEY = 'arepa-fabrica-accounts';
const SESSION_KEY = 'arepa-fabrica-session';
const ROLE_CODES: Record<Exclude<UserRole, 'postulante'>, string> = {
  administrador: 'AREPA-ADMIN',
  reclutador: 'AREPA-RECLUTA',
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly currentUser = signal<AppUser | null>(this.readSession());

  async register(input: {
    name: string;
    email: string;
    role: UserRole;
    password?: string;
    accessCode?: string;
  }): Promise<string | null> {
    const email = input.email.trim().toLowerCase();
    if (input.role !== 'postulante' && input.accessCode !== ROLE_CODES[input.role]) {
      return 'La clave de activación no corresponde al perfil seleccionado.';
    }

    const accounts = this.readAccounts();
    if (accounts.some((account) => account.email === email)) {
      return 'Ya existe una cuenta con este correo.';
    }

    accounts.push({
      name: input.name.trim(),
      email,
      role: input.role,
      passwordHash: await this.hashPassword(input.password ?? ''),
    });
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    return null;
  }

  async login(email: string, password: string, role: UserRole): Promise<boolean> {
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await this.hashPassword(password);
    const account = this.readAccounts().find(
      (item) =>
        item.email === normalizedEmail &&
        item.role === role &&
        item.passwordHash === passwordHash,
    );

    if (!account) return false;

    const user: AppUser = { name: account.name, email: account.email, role: account.role };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    this.currentUser.set(user);
    return true;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.currentUser.set(null);
  }

  accessCodeHint(role: UserRole): string | null {
    return role === 'administrador' || role === 'reclutador'
      ? ROLE_CODES[role]
      : null;
  }

  private async hashPassword(password: string): Promise<string> {
    const data = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  private readAccounts(): StoredAccount[] {
    try {
      return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]') as StoredAccount[];
    } catch {
      return [];
    }
  }

  private readSession(): AppUser | null {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? 'null') as AppUser | null;
    } catch {
      return null;
    }
  }
}