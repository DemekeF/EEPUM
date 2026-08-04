import { Component, OnInit, signal } from '@angular/core';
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
  nextPaymentDate: string;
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

  // ==================== SIGNALS ====================
  // Plain fields don't trigger a re-render under zoneless change detection —
  // signals do, regardless of where the mutation happens (HTTP callback here).
  loading = signal(true);
  records = signal<PensionRecord[]>([]);
  filtered = signal<PensionRecord[]>([]);

  // Summary
  totalMembers = signal(0);
  totalSaved = signal(0);
  activePensions = signal(0);
  averageContribution = signal(0);
  dueThisMonth = signal(0);

  // Filters — driven synchronously by user input (ngModel), plain fields are fine here
  searchTerm = '';
  statusFilter = 'all';

  displayedColumns = [
    'fullName',
    'memberIdNumber',
    'monthlyContribution',
    'totalSaved',
    'lastPaymentDate',
    'nextPaymentDate',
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
    this.loading.set(true);

    // In a real app you would call a PensionService.
    // For now we build mock pension data from members.
    this.memberService.getAll().subscribe({
      next: (members) => {
        this.records.set(members.map((m, index) => this.toPensionRecord(m, index)));
        this.applyFilters();
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  private toPensionRecord(m: MemberSummary, index: number): PensionRecord {
    // Simple deterministic mock values so the UI looks realistic
    const base = 800 + (index % 7) * 150;
    const months = 12 + (index % 24);

    const lastPaymentDate = index % 5 === 0
      ? null
      : new Date(2026, 5, 15 - (index % 10)).toISOString();

    return {
      id: m.id,
      memberId: m.id,
      fullName: m.fullName,
      memberIdNumber: m.memberIdNumber,
      status: m.status,
      monthlyContribution: base,
      totalSaved: base * months,
      lastPaymentDate,
      nextPaymentDate: this.computeNextPaymentDate(lastPaymentDate),
      pensionStatus: (['Active', 'Active', 'Active', 'Suspended', 'Pending'] as const)[index % 5]
    };
  }

  // If a member has never paid, the next payment is due now.
  // Otherwise it's one month after the last payment.
  private computeNextPaymentDate(lastPaymentDate: string | null): string {
    const base = lastPaymentDate ? new Date(lastPaymentDate) : new Date();
    const next = new Date(base);
    if (lastPaymentDate) {
      next.setMonth(next.getMonth() + 1);
    }
    return next.toISOString();
  }

  applyFilters(): void {
    let list = [...this.records()];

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

    this.filtered.set(list);
    this.buildSummary();
  }

  private buildSummary(): void {
    const list = this.filtered();
    const now = new Date();

    this.totalMembers.set(list.length);
    this.totalSaved.set(list.reduce((sum, r) => sum + r.totalSaved, 0));
    this.activePensions.set(list.filter(r => r.pensionStatus === 'Active').length);
    this.averageContribution.set(
      list.length
        ? Math.round(list.reduce((s, r) => s + r.monthlyContribution, 0) / list.length)
        : 0
    );
    this.dueThisMonth.set(
      list.filter(r => {
        const due = new Date(r.nextPaymentDate);
        return due.getFullYear() === now.getFullYear() && due.getMonth() === now.getMonth();
      }).length
    );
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