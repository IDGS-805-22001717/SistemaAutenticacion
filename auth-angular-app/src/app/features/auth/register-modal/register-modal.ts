import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { ToastService } from '../../../core/services/toast-service';

@Component({
  selector: 'app-register-modal',
  imports: [FormsModule],
  templateUrl: './register-modal.html',
  styleUrl: './register-modal.css',
})
export class RegisterModal {
  @Output() closed = new EventEmitter<void>();
  @Output() switchToLogin = new EventEmitter<void>();

  private authService = inject(AuthService);
  private toast = inject(ToastService);

  nombreCompleto = '';
  email = '';
  password = '';
  confirmPassword = '';

  submitting = signal(false);
  serverError = signal<string | null>(null);

  get passwordsMismatch(): boolean {
    return this.confirmPassword.length > 0 && this.password !== this.confirmPassword;
  }

  get passwordMeetsPolicy(): boolean {
    // Debe cumplir la política de Identity: mayúscula, minúscula, dígito, símbolo y 8+ caracteres
    const policy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    return this.password.length === 0 || policy.test(this.password);
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  close(): void {
    this.closed.emit();
  }

  goToLogin(): void {
    this.switchToLogin.emit();
  }

  onSubmit(form: NgForm): void {
    this.serverError.set(null);

    if (form.invalid || this.passwordsMismatch || !this.passwordMeetsPolicy) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    this.submitting.set(true);

    this.authService
      .register({
        nombreCompleto: this.nombreCompleto.trim(),
        email: this.email.trim(),
        password: this.password,
      })
      .subscribe({
        next: (response) => {
          this.submitting.set(false);
          if (!response.success) {
            this.serverError.set(response.message || 'No se pudo completar el registro.');
            return;
          }
          this.toast.show('Cuenta creada correctamente. Ahora puedes iniciar sesión.', 'success');
          this.closed.emit();
        },
        error: (err) => {
          this.submitting.set(false);
          this.serverError.set(
            err?.error?.message ?? 'No se pudo conectar con el servidor. Intenta de nuevo.',
          );
        },
      });
  }
}
