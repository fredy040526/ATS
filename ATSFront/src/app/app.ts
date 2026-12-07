import { Component, inject } from '@angular/core';
// Importa directivas del router para navegación y enlaces
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BriefcaseBusiness, LayoutDashboard, LogOut, LucideAngularModule, UserRound, UsersRound } from 'lucide-angular';
import { AuthService } from './auth.service';

// Decorador que define las propiedades del componente
@Component({
  // Selector CSS del componente — se usa como <app-root> en el HTML
  selector: 'app-root',
  // Directivas importadas: RouterOutlet renderiza rutas, RouterLink crea enlaces, RouterLinkActive marca el enlace activo
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule],
  // Ruta al archivo de plantilla HTML del componente
  templateUrl: './app.html',
  // Ruta al archivo de estilos CSS del componente
  styleUrl: './app.css',
})
// Clase del componente — vacía porque la lógica está en el template y el router
export class App {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  readonly currentUser = this.auth.currentUser;
  readonly icons = {
    dashboard: LayoutDashboard,
    candidates: UsersRound,
    jobs: BriefcaseBusiness,
    profile: UserRound,
    logout: LogOut,
  };

  readonly homeRoute = () => this.currentUser()?.role === 'postulante' ? '/portal' : '/dashboard';

  isAuthRoute(): boolean {
    return this.router.url.startsWith('/login') || this.router.url.startsWith('/registro');
  }

  initials(name: string): string {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  roleLabel(role: string): string {
    return role.charAt(0).toUpperCase() + role.slice(1);
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
