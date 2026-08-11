import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  exact?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    RouterLink,
    RouterLinkActive,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule
  ],
  template: `
    <div class="sidebar">
      <!-- Brand -->
      <div class="sidebar-brand">
        <mat-icon>bolt</mat-icon>
        <span>EEPUM</span>
      </div>

      <!-- Navigation -->
      <mat-nav-list>
        <a mat-list-item
           *ngFor="let item of navItems"
           [routerLink]="item.path"
           [routerLinkActiveOptions]="{ exact: !!item.exact }"
           routerLinkActive="active-link">
          <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
          <span matListItemTitle>{{ item.label }}</span>
        </a>
      </mat-nav-list>

      <!-- User + Logout -->
      <div class="sidebar-user" *ngIf="authService.currentUser as user">
        <button mat-stroked-button
                class="logout-btn"
                (click)="logout()"
                matTooltip="Logout">
          <mat-icon>logout</mat-icon>
          Logout
        </button>
      </div>

      <!-- Footer -->
      <div class="sidebar-footer">
        Ethiopian Electric Power<br>Labor Union
      </div>
    </div>
  `,
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  navItems: NavItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard', exact: true },
    { path: '/members', label: 'Members', icon: 'group' },
    { path: '/locations', label: 'Locations', icon: 'location_on' },
    { path: '/job-codes', label: 'Job Codes', icon: 'work' },
    { path: '/education-codes', label: 'Education Codes', icon: 'school' },
    { path: '/universities', label: 'Universities', icon: 'account_balance' },
    { path: '/pension', label: 'Pension', icon: 'savings' },
    { path: '/reports', label: 'Reports', icon: 'bar_chart' },
  ];

  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}