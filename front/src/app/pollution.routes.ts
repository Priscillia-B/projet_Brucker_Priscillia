import { Routes } from '@angular/router';
import { unsavedChangesGuard } from './guards/unsaved-changes-guard';


export const POLLUTION_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/pollution-list/pollution-list').then(m => m.PollutionListComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./components/pollution-detail/pollution-detail').then(m => m.PollutionDetailComponent)
  },
  {
    path: ':id/edit',
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./components/report-form/report-form').then(m => m.ReportFormComponent)
  }
];
