import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Public
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login.component').then((m) => m.LoginComponent),
  },

  // Protected
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/app-shell/app-shell.component').then((m) => m.AppShellComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },

      // List
      {
        path: 'members',
        loadComponent: () =>
          import('./pages/member-list/member-list.component').then((m) => m.MemberListComponent),
      },

      // Create
      {
        path: 'members/new',
        loadComponent: () =>
          import('./pages/member-form/member-form.component').then((m) => m.MemberFormComponent),
      },

      // Detail (click name)  ← MUST be before edit if you use similar paths
      {
        path: 'members/:id',
        loadComponent: () =>
          import('./pages/member-detail/member-detail.component').then(
            (m) => m.MemberDetailComponent,
          ),
      },

      // Edit
      {
        path: 'members/:id/edit',
        loadComponent: () =>
          import('./pages/member-form/member-form.component').then((m) => m.MemberFormComponent),
      },

      {
        path: 'pension',
        loadComponent: () =>
          import('./pages/pension-page/pension.component').then((m) => m.PensionComponent),
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./pages/report/reports.component').then((m) => m.ReportsComponent),
      },
    ],
  },

  // Fallback
  { path: '**', redirectTo: 'dashboard' },
];
