import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';

import { MemberService } from '../../core/services/member.service';
import { MemberSummary } from '../../core/models/member.model';
import { MemberDetailDialogComponent } from '../member-detail/member-detail-dialog.component';
import { CommonModule } from '@angular/common';
// import { MemberDetailDialogComponent } from './member-detail-dialog/member-detail-dialog.component';

@Component({
  selector: 'app-member-list',
  standalone: true,
  imports: [
    CommonModule,  
    FormsModule, RouterLink,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule,
    MatTableModule, MatChipsModule, MatProgressSpinnerModule, MatDialogModule, MatTooltipModule
  ],
  templateUrl: './member-list.component.html',
  styleUrls: ['./member-list.component.scss']
})
export class MemberListComponent implements OnInit {

  members: MemberSummary[] = [];
  term = '';
  loading = false;

  displayedColumns: string[] = ['fullName', 'memberIdNumber', 'mobilePhone', 'status', 'actions'];

  constructor(
    private memberService: MemberService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;

    this.memberService.getAll().subscribe({
      next: (data) => {
        this.members = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading members:', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  clearSearch(): void {
    this.term = '';
    this.load();
  }

  // Quick client-side filter on top of whatever the backend returned;
  // swap for a server-side call in load() if the member list grows large.
  get filteredMembers(): MemberSummary[] {
    if (!this.term.trim()) return this.members;
    const q = this.term.toLowerCase();
    return this.members.filter(m =>
      m.fullName.toLowerCase().includes(q) || m.memberIdNumber.toLowerCase().includes(q)
    );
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
    switch (status) {
      case 'Active': return 'status-active';
      case 'Inactive': return 'status-inactive';
      case 'Suspended': return 'status-suspended';
      default: return '';
    }
  }

  openDetail(id: number): void {
    this.dialog.open(MemberDetailDialogComponent, {
      width: '760px',
      maxWidth: '95vw',
      maxHeight: '88vh',
      data: { memberId: id },
      autoFocus: false,
    });
  }

  openProfile(id: number): void {
    this.router.navigate(['/members', id]);
  }
}