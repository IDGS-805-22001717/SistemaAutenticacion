import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/landing').then((m) => m.Landing),
    title: 'Sistema de Autenticación · Inicio',
  },
  {
    path: 'usuario',
    loadComponent: () => import('./features/usuario/usuario').then((m) => m.Usuario),
    canActivate: [authGuard],
    title: 'Sistema de Autenticación · Mi cuenta',
  },
  { path: '**', redirectTo: '' },
];
