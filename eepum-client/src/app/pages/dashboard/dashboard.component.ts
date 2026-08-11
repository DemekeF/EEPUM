import { Component, OnInit, signal } from '@angular/core';
import { NgFor, NgIf, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { firstValueFrom } from 'rxjs';

import { MemberService } from '../../core/services/member.service';

interface StatCard {
  title: string;
  value: number | string;
  icon: string;
  color: string;
  link?: string;
}

interface MasterItem {
  title: string;
  description: string;
  icon: string;
  color: string;
  link: string;
  count: number;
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

  isLoading = signal(true);

  stats = signal<StatCard[]>([
    { title: 'Total Members', value: 0, icon: 'groups', color: '#1a237e', link: '/members' },
    { title: 'Active Members', value: 0, icon: 'person', color: '#2e7d32', link: '/members' },
    { title: 'Inactive Members', value: 0, icon: 'person_off', color: '#c62828' },
    { title: 'New This Month', value: 0, icon: 'person_add', color: '#0277bd' }
  ]);

  recentMembers = signal<any[]>([]);
  masterItems = signal<MasterItem[]>([]);

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private async loadDashboardData(): Promise<void> {
    this.isLoading.set(true);

    try {
      const [members, locations, jobCodes, educationCodes, universities] =
        await Promise.all([
          firstValueFrom(this.memberService.getAll()).catch(() => []),
          firstValueFrom(this.memberService.getLocations()).catch(() => []),
          firstValueFrom(this.memberService.getJobCodes()).catch(() => []),
          firstValueFrom(this.memberService.getEducationCodes()).catch(() => []),
          firstValueFrom(this.memberService.getUniversities()).catch(() => [])
        ]);

      // ===== Member Stats =====
      const total = members.length;
      const active = members.filter(m =>
        m.status === 'Active' 
      ).length;
      const inactive = total - active;

      const now = new Date();
      const newThisMonth = members.filter(m => {
        // MemberSummary may not have a typed `startDate` property; try common variants
        const dateStr = (m as any).startDate ?? (m as any).start_date ?? (m as any).joinedAt ?? (m as any).start;
        if (!dateStr) return false;
        const d = new Date(dateStr);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      }).length;

      this.stats.set([
        { title: 'Total Members', value: total, icon: 'groups', color: '#1a237e', link: '/members' },
        { title: 'Active Members', value: active, icon: 'person', color: '#2e7d32', link: '/members' },
        { title: 'Inactive Members', value: inactive, icon: 'person_off', color: '#c62828' },
        { title: 'New This Month', value: newThisMonth, icon: 'person_add', color: '#0277bd' }
      ]);

      // ===== Master Data (dynamic) =====
      this.masterItems.set([
        {
          title: 'Locations',
          description: 'Substations & Power Plants',
          icon: 'location_on',
          color: '#1565c0',
          link: '/locations',
          count: locations.length
        },
        {
          title: 'Job Codes',
          description: 'Job titles & codes',
          icon: 'work',
          color: '#6a1b9a',
          link: '/job-codes',
          count: jobCodes.length
        },
        {
          title: 'Education Codes',
          description: 'Education types & achievements',
          icon: 'school',
          color: '#00838f',
          link: '/education-codes',
          count: educationCodes.length
        },
        {
          title: 'Universities',
          description: 'Schools & Universities',
          icon: 'account_balance',
          color: '#ef6c00',
          link: '/universities',
          count: universities.length
        }
      ]);

      this.recentMembers.set(members.slice(0, 5));
    } catch (err) {
      console.error('Dashboard load failed', err);
    } finally {
      this.isLoading.set(false);
    }
  }
}