import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { AuthService, type UserRole } from '../../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth = inject(AuthService);

  readonly isLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);
  readonly accessCodeHint = (role: UserRole) => this.auth.accessCodeHint(role);

  // Formulario reactivo con validación personalizada a nivel de grupo
  registerForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    role: ['postulante', [Validators.required]],
    accessCode: [''],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required, Validators.minLength(8)]],
  }, { validators: this.passwordsMatchValidator });

  onRoleChange(): void {
    const role = this.registerForm.get('role')?.value as UserRole;
    const protectedRole = role !== 'postulante';
    const accessCodeValidators = protectedRole ? [Validators.required] : [];

    this.registerForm.get('accessCode')?.setValidators(accessCodeValidators);
    this.registerForm.get('accessCode')?.updateValueAndValidity();
    this.registerForm.updateValueAndValidity();
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  // Función para validar que ambas contraseñas coincidan
  passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  async onSubmit(): Promise<void> {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);
    const formData = this.registerForm.getRawValue();
    const error = await this.auth.register({
      name: formData.fullName,
      email: formData.email,
      role: formData.role as UserRole,
      password: formData.password,
      accessCode: formData.accessCode,
    });

    this.isLoading.set(false);
    if (error) {
      this.errorMessage.set(error);
      return;
    }

    await this.router.navigate(['/login'], { queryParams: { registrado: '1' } });
  }
}