import { Component, OnInit, signal } from '@angular/core';
import { NgFor, NgIf, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MemberService } from '../../core/services/member.service';

interface StatCard {
  title: string;
  value: number | string;
  icon: string;
  color: string;
  link?: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    DecimalPipe,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  // ==================== SIGNALS ====================
  // Plain fields don't trigger a re-render under zoneless change detection —
  // signals do, regardless of where the mutation happens (HTTP callback here).
  isLoading = signal(true);
  stats = signal<StatCard[]>([
    { title: 'Total Members', value: 0, icon: 'groups', color: '#1a237e', link: '/members' },
    { title: 'Active Members', value: 0, icon: 'person', color: '#2e7d32', link: '/members' },
    { title: 'Inactive Members', value: 0, icon: 'person_off', color: '#c62828' },
    { title: 'New This Month', value: 0, icon: 'person_add', color: '#0277bd' }
  ]);
  recentMembers = signal<any[]>([]);

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.isLoading.set(true);

    this.memberService.getAll().subscribe({
      next: (members) => {
        const total = members.length;
        const active = members.filter(m => m.status === 'Active').length;
        const inactive = total - active;

        const updatedStats = [...this.stats()];
        updatedStats[0] = { ...updatedStats[0], value: total };
        updatedStats[1] = { ...updatedStats[1], value: active };
        updatedStats[2] = { ...updatedStats[2], value: inactive };
        updatedStats[3] = { ...updatedStats[3], value: Math.min(12, total) }; // sample
        this.stats.set(updatedStats);

        this.recentMembers.set(members.slice(0, 5));
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
}