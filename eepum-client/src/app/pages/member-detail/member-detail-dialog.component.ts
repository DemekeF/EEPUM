import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { Member } from '../../core/models/member.model';
import { MemberService } from '../../core/services/member.service';

@Component({
  selector: 'app-member-detail-dialog',
  standalone: true,
  imports: [
    CommonModule, MatDialogModule, MatButtonModule, MatIconModule,
    MatTabsModule, MatProgressSpinnerModule
  ],
  templateUrl: './member-detail-dialog.component.html',
  styleUrls: ['./member-detail-dialog.component.scss']
})
export class MemberDetailDialogComponent implements OnInit {
  member: Member | null = null;
  loading = true;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { memberId: number },
    private dialogRef: MatDialogRef<MemberDetailDialogComponent>,
    private memberService: MemberService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.memberService.getById(this.data.memberId).subscribe({
      next: (m) => { this.member = m; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  editMember(): void {
    this.dialogRef.close();
    this.router.navigate(['/members', this.data.memberId, 'edit']);
  }

  viewPension(): void {
    this.dialogRef.close();
    this.router.navigate(['/pension', this.data.memberId]);
  }

  initials(fullName: string): string {
    return fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(n => n[0]?.toUpperCase())
      .join('');
  }
}