import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { ToastService } from '../../core/services/toast-service';

@Component({
  selector: 'app-usuario',
  imports: [],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})
export class Usuario {
  private authService = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  user = this.authService.currentUser;
  token = this.authService.token;
  tokenCopied = signal(false);

  loggingOut = signal(false);

  initials = computed(() => {
    const name = this.user()?.nombre ?? '';
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  });

  shortToken = computed(() => {
    const t = this.token();
    if (!t) return '';
    return `${t.slice(0, 24)} … ${t.slice(-16)}`;
  });

  copyToken(): void {
    const t = this.token();
    if (!t) return;
    navigator.clipboard.writeText(t).then(() => {
      this.tokenCopied.set(true);
      setTimeout(() => this.tokenCopied.set(false), 2000);
    });
  }

  logout(): void {
    this.loggingOut.set(true);
    this.authService.logout().subscribe({
      next: () => this.finishLogout(),
      error: () => this.finishLogout(),
    });
  }

  private finishLogout(): void {
    this.loggingOut.set(false);
    this.toast.show('Sesión cerrada correctamente.', 'success');
    this.router.navigate(['/']);
  }
}
