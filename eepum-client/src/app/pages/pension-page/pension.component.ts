import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';

import { MemberService } from '../../core/services/member.service';
import { MemberSummary } from '../../core/models/member.model';

interface PensionRecord {
  id: number;
  memberId: number;
  fullName: string;
  memberIdNumber: string;
  status: string;
  monthlyContribution: number;
  totalSaved: number;
  lastPaymentDate: string | null;
  pensionStatus: 'Active' | 'Suspended' | 'Closed' | 'Pending';
}

@Component({
  selector: 'app-pension',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTooltipModule,
    MatChipsModule
  ],
  templateUrl: './pension.component.html',
  styleUrls: ['./pension.component.scss']
})
export class PensionComponent implements OnInit {
  loading = true;
  records: PensionRecord[] = [];
  filtered: PensionRecord[] = [];

  // Filters
  searchTerm = '';
  statusFilter = 'all';

  // Summary
  totalMembers = 0;
  totalSaved = 0;
  activePensions = 0;
  averageContribution = 0;

  displayedColumns = [
    'fullName',
    'memberIdNumber',
    'monthlyContribution',
    'totalSaved',
    'lastPaymentDate',
    'pensionStatus',
    'actions'
  ];

  constructor(
    private memberService: MemberService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;

    // In a real app you would call a PensionService.
    // For now we build mock pension data from members.
    this.memberService.getAll().subscribe({
      next: (members) => {
        this.records = members.map((m, index) => this.toPensionRecord(m, index));
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  private toPensionRecord(m: MemberSummary, index: number): PensionRecord {
    // Simple deterministic mock values so the UI looks realistic
    const base = 800 + (index % 7) * 150;
    const months = 12 + (index % 24);

    return {
      id: m.id,
      memberId: m.id,
      fullName: m.fullName,
      memberIdNumber: m.memberIdNumber,
      status: m.status,
      monthlyContribution: base,
      totalSaved: base * months,
      lastPaymentDate: index % 5 === 0 ? null : new Date(2026, 5, 15 - (index % 10)).toISOString(),
      pensionStatus: (['Active', 'Active', 'Active', 'Suspended', 'Pending'] as const)[index % 5]
    };
  }

  applyFilters(): void {
    let list = [...this.records];

    if (this.statusFilter !== 'all') {
      list = list.filter(r => r.pensionStatus === this.statusFilter);
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(r =>
        r.fullName.toLowerCase().includes(term) ||
        r.memberIdNumber.toLowerCase().includes(term)
      );
    }

    this.filtered = list;
    this.buildSummary();
  }

  private buildSummary(): void {
    this.totalMembers = this.filtered.length;
    this.totalSaved = this.filtered.reduce((sum, r) => sum + r.totalSaved, 0);
    this.activePensions = this.filtered.filter(r => r.pensionStatus === 'Active').length;
    this.averageContribution = this.filtered.length
      ? Math.round(this.filtered.reduce((s, r) => s + r.monthlyContribution, 0) / this.filtered.length)
      : 0;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
    this.applyFilters();
  }

  initials(name: string): string {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(n => n[0]?.toUpperCase())
      .join('');
  }

  statusClass(status: string): string {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Suspended': return 'status-suspended';
      case 'Closed': return 'status-closed';
      case 'Pending': return 'status-pending';
      default: return 'status-other';
    }
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
      maximumFractionDigits: 0
    }).format(value);
  }
}