import { Component, OnInit, signal } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase, DecimalPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { firstValueFrom } from 'rxjs';

import { MemberService } from '../../core/services/member.service';

interface ReportCard {
  title: string;
  description: string;
  icon: string;
  color: string;
  type: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    NgSwitch,        // ← added
    NgSwitchCase,    // ← added
    DecimalPipe,
    DatePipe,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTableModule
  ],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {

  isLoading = signal(false);
  selectedReport = signal<string | null>(null);

  totalMembers = signal(0);
  activeMembers = signal(0);
  inactiveMembers = signal(0);
  byLocation = signal<{ name: string; count: number }[]>([]);
  byJobCode = signal<{ name: string; count: number }[]>([]);
  byStatus = signal<{ name: string; count: number }[]>([]);

  reportCards: ReportCard[] = [
    {
      title: 'Members by Status',
      description: 'Active vs Inactive members',
      icon: 'pie_chart',
      color: '#1a237e',
      type: 'status'
    },
    {
      title: 'Members by Location',
      description: 'Count per substation / plant',
      icon: 'location_on',
      color: '#1565c0',
      type: 'location'
    },
    {
      title: 'Members by Job Code',
      description: 'Count per job title',
      icon: 'work',
      color: '#6a1b9a',
      type: 'job'
    },
    {
      title: 'Full Member List',
      description: 'Export-ready member summary',
      icon: 'list_alt',
      color: '#00838f',
      type: 'list'
    }
  ];

  members = signal<any[]>([]);
  displayedColumns = ['memberIdNumber', 'fullName', 'locationName', 'jobName', 'status', 'mobilePhone'];

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.loadSummary();
  }

  // ✅ public so template can call it
  async loadSummary(): Promise<void> {
    this.isLoading.set(true);
    try {
      const members = await firstValueFrom(this.memberService.getAll()).catch(() => []);
      this.members.set(members);

      this.totalMembers.set(members.length);
      this.activeMembers.set(members.filter(m => m.status === 'Active').length);
      this.inactiveMembers.set(members.length - this.activeMembers());

      const locMap = new Map<string, number>();
      members.forEach(m => {
        const key = m.locationName || 'Not assigned';
        locMap.set(key, (locMap.get(key) || 0) + 1);
      });
      this.byLocation.set(
        Array.from(locMap.entries())
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
      );

      const jobMap = new Map<string, number>();
      members.forEach(m => {
        const key = m.jobName || 'Not assigned';
        jobMap.set(key, (jobMap.get(key) || 0) + 1);
      });
      this.byJobCode.set(
        Array.from(jobMap.entries())
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
      );

      this.byStatus.set([
        { name: 'Active', count: this.activeMembers() },
        { name: 'Inactive', count: this.inactiveMembers() }
      ]);
    } finally {
      this.isLoading.set(false);
    }
  }

  openReport(type: string): void {
    this.selectedReport.set(type);
  }

  closeReport(): void {
    this.selectedReport.set(null);
  }

  print(): void {
    window.print();
  }
}