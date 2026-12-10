import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth-guard';
import { unsavedChangesGuard } from './guards/unsaved-changes-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    canMatch: [guestGuard],
    loadComponent: () => import('./components/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    canMatch: [guestGuard],
    loadComponent: () => import('./components/signup/signup').then(m => m.SignupComponent)
  },

  // Pages réservées aux utilisateurs connectés
  {
    path: 'declaration',
    canMatch: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./components/report-form/report-form').then(m => m.ReportFormComponent)
  },
  {
    path: 'pollutions',
    canMatch: [authGuard],
    loadChildren: () => import('./pollution.routes').then(m => m.POLLUTION_ROUTES)
  },
  {
    path: 'favoris',
    canMatch: [authGuard],
    loadComponent: () => import('./components/favorites/favorites').then(m => m.FavoritesComponent)
  },
  {
    path: 'users',
    canMatch: [authGuard],
    loadComponent: () => import('./components/user-list/user-list').then(m => m.UserListComponent)
  },
  {
    path: 'mon-compte',
    canMatch: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./components/user-edit/user-edit').then(m => m.UserEditComponent)
  },

  { path: '**', redirectTo: 'login' }
];
