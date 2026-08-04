import { Component, OnInit } from '@angular/core';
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

  isLoading = true;

  stats: StatCard[] = [
    { title: 'Total Members', value: 0, icon: 'groups', color: '#1a237e', link: '/members' },
    { title: 'Active Members', value: 0, icon: 'person', color: '#2e7d32', link: '/members' },
    { title: 'Inactive Members', value: 0, icon: 'person_off', color: '#c62828' },
    { title: 'New This Month', value: 0, icon: 'person_add', color: '#0277bd' }
  ];

  recentMembers: any[] = [];

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.isLoading = true;

    this.memberService.getAll().subscribe({
      next: (members) => {
        const total = members.length;
        const active = members.filter(m => m.status === 'Active').length;
        const inactive = total - active;

        this.stats[0].value = total;
        this.stats[1].value = active;
        this.stats[2].value = inactive;
        this.stats[3].value = Math.min(12, total); // sample

        this.recentMembers = members.slice(0, 5);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}