import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/app-shell/app-shell.component').then(m => m.AppShellComponent),
    children: [
      { path: '', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'members', loadComponent: () => import('./pages/member-list/member-list.component').then(m => m.MemberListComponent) },
      { path: 'members/new', loadComponent: () => import('./pages/member-form/member-form.component').then(m => m.MemberFormComponent) },
      { path: 'members/:id/edit', loadComponent: () => import('./pages/member-form/member-form.component').then(m => m.MemberFormComponent) },
      { path: 'members/:id', loadComponent: () => import('./pages/member-profile/member-profile.component').then(m => m.MemberProfileComponent) },
      { path: 'pension', loadComponent: () => import('./pages/pension-page/pension.component').then(m => m.PensionComponent) },
      { path: 'pension/:memberId', loadComponent: () => import('./pages/pension-page/pension.component').then(m => m.PensionComponent) },
      {path: 'reports', loadComponent: () => import('./pages/report/reports.component').then(m => m.ReportsComponent) },
    ]
  }
];