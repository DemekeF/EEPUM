import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

interface NavItem { path: string; label: string; icon: string; exact?: boolean; }

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgFor, RouterLink, RouterLinkActive, MatListModule, MatIconModule],
  template: `
    <div class="sidebar-brand">
      <mat-icon>bolt</mat-icon>
      <span>EEPUM</span>
    </div>

    <mat-nav-list>
      <a mat-list-item *ngFor="let item of navItems"
         [routerLink]="item.path" [routerLinkActiveOptions]="{ exact: !!item.exact }"
         routerLinkActive="active-link">
        <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
        <span matListItemTitle>{{ item.label }}</span>
      </a>
    </mat-nav-list>

    <div class="sidebar-footer">Ethiopian Electric Power<br>Labor Union</div>
  `,
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  navItems: NavItem[] = [
    { path: '/', label: 'Dashboard', icon: 'dashboard', exact: true },
    { path: '/members', label: 'Members', icon: 'group' },
    // { path: '/members/new', label: 'Register Member', icon: 'person_add' },
    { path: '/pension', label: 'Pension', icon: 'savings' },
    { path: '/reports', label: 'Reports', icon: 'bar_chart' },
  ];
}