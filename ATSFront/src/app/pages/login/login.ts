// Importamos Component, signals y la nueva forma de inyectar dependencias
import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
// Importamos todo lo necesario para Formularios Reactivos
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService, type UserRole } from '../../auth.service';

@Component({
  selector: 'app-login',
  // Importante agregar ReactiveFormsModule para que el [formGroup] funcione en el HTML
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
})
export class LoginComponent {
  // Inyección de dependencias moderna (evita llenar el constructor)
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth = inject(AuthService);

  // Señales reactivas para controlar la interfaz mientras procesa
  readonly isLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);

  // Definición del formulario y sus validaciones
  loginForm: FormGroup = this.fb.group({
    role: ['postulante', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  // Método principal al hacer submit
  async onSubmit(): Promise<void> {
    // 1. Si el form está incompleto/inválido, forzamos mostrar los errores de los inputs
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    // Iniciamos el estado de carga
    this.isLoading.set(true);
    this.errorMessage.set(null);

    const { email, password, role } = this.loginForm.getRawValue();
    const authenticated = await this.auth.login(email, password, role as UserRole);

    if (authenticated) {
      await this.router.navigate([role === 'postulante' ? '/portal' : '/dashboard']);
      return;
    }

    this.errorMessage.set('El correo o la contraseña no corresponden al perfil elegido.');
    this.isLoading.set(false);
  }
}