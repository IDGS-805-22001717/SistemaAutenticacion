import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { RegisterModal } from '../auth/register-modal/register-modal';
import { LoginModal } from '../auth/login-modal/login-modal';

type ModalState = 'none' | 'register' | 'login';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, RegisterModal, LoginModal],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  authService = inject(AuthService);

  activeModal = signal<ModalState>('none');

  openRegister(): void {
    this.activeModal.set('register');
  }

  openLogin(): void {
    this.activeModal.set('login');
  }

  closeModal(): void {
    this.activeModal.set('none');
  }
}
