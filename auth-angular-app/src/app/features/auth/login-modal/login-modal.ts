import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { ToastService } from '../../../core/services/toast-service';

@Component({
  selector: 'app-login-modal',
  imports: [FormsModule],
  templateUrl: './login-modal.html',
  styleUrl: './login-modal.css',
})
export class LoginModal {
  @Output() closed = new EventEmitter<void>();
  @Output() switchToRegister = new EventEmitter<void>();

  private authService = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  email = '';
  password = '';

  submitting = signal(false);
  serverError = signal<string | null>(null);

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  close(): void {
    this.closed.emit();
  }

  goToRegister(): void {
    this.switchToRegister.emit();
  }

  onSubmit(form: NgForm): void {
    this.serverError.set(null);

    if (form.invalid) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    this.submitting.set(true);

    this.authService.login({ email: this.email.trim(), password: this.password }).subscribe({
      next: (user) => {
        this.submitting.set(false);
        this.toast.show(`Bienvenido, ${user.nombre.split(' ')[0]}.`, 'success');
        this.closed.emit();
        this.router.navigate(['/usuario']);
      },
      error: (err) => {
        this.submitting.set(false);
        this.serverError.set(
          err?.error?.message ?? err?.message ?? 'Correo o contraseña incorrectos.',
        );
      },
    });
  }
}
