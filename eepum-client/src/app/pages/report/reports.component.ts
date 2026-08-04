import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

import { MemberService } from '../../core/services/member.service';
import { MemberSummary } from '../../core/models/member.model';

interface ReportSummary {
  total: number;
  active: number;
  inactive: number;
  male: number;
  female: number;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTooltipModule
  ],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  loading = true;
  members: MemberSummary[] = [];
  filtered: MemberSummary[] = [];

  // Filters
  statusFilter = 'all';
  sexFilter = 'all';
  searchTerm = '';

  summary: ReportSummary = {
    total: 0,
    active: 0,
    inactive: 0,
    male: 0,
    female: 0
  };

  displayedColumns = ['fullName', 'memberIdNumber', 'sex', 'mobilePhone', 'status'];

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.memberService.getAll().subscribe({
      next: (data) => {
        this.members = data;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    let list = [...this.members];

    if (this.statusFilter !== 'all') {
      list = list.filter(m =>
        (m.status || '').toLowerCase() === this.statusFilter.toLowerCase()
      );
    }

    if (this.sexFilter !== 'all') {
      list = list.filter(m =>
        ((m as any).sex || '').toLowerCase() === this.sexFilter.toLowerCase()
      );
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(m =>
        m.fullName?.toLowerCase().includes(term) ||
        m.memberIdNumber?.toLowerCase().includes(term)
      );
    }

    this.filtered = list;
    this.buildSummary();
  }

  private buildSummary(): void {
    this.summary = {
      total: this.filtered.length,
      active: this.filtered.filter(m => m.status?.toLowerCase() === 'active').length,
      inactive: this.filtered.filter(m => m.status?.toLowerCase() === 'inactive').length,
      male: this.filtered.filter(m => (m as any).sex?.toLowerCase() === 'male').length,
      female: this.filtered.filter(m => (m as any).sex?.toLowerCase() === 'female').length
    };
  }

  clearFilters(): void {
    this.statusFilter = 'all';
    this.sexFilter = 'all';
    this.searchTerm = '';
    this.applyFilters();
  }

  initials(fullName: string): string {
    return fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(n => n[0]?.toUpperCase())
      .join('');
  }

  statusClass(status: string): string {
    const s = (status || '').toLowerCase();
    if (s === 'active') return 'status-active';
    if (s === 'inactive') return 'status-inactive';
    return 'status-other';
  }

  /** Simple CSV export of the current filtered list */
  exportCsv(): void {
    if (!this.filtered.length) return;

    const headers = ['Full Name', 'Member ID', 'Sex', 'Mobile Phone', 'Status'];
    const rows = this.filtered.map(m => [
      `"${m.fullName || ''}"`,
      `"${m.memberIdNumber || ''}"`,
      `"${(m as any).sex || ''}"`,
      `"${(m as any).mobilePhone || ''}"`,
      `"${m.status || ''}"`
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `members-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}