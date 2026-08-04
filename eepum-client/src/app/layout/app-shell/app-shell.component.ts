import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    MatSidenavModule,
    MatToolbarModule,
    SidebarComponent
  ],
  template: `
    <mat-sidenav-container class="shell-container">
      <mat-sidenav
        mode="side"
        opened
        class="shell-sidenav"
        [fixedInViewport]="true"
        fixedTopGap="0">
        <app-sidebar></app-sidebar>
      </mat-sidenav>

      <mat-sidenav-content class="shell-content">
        <mat-toolbar color="primary" class="shell-toolbar">
          <span>Member &amp; Pension Management</span>
        </mat-toolbar>

        <main class="shell-main">
          <router-outlet></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styleUrls: ['./app-shell.component.scss']
})
export class AppShellComponent {}