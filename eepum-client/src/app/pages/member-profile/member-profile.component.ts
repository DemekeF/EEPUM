import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MemberService } from '../../core/services/member.service';
import { Member } from '../../core/models/member.model';

@Component({
  selector: 'app-member-profile',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatIconModule, MatTabsModule, MatProgressSpinnerModule
  ],
  templateUrl: './member-profile.component.html',
  styleUrls: ['./member-profile.component.scss']
})
export class MemberProfileComponent implements OnInit {
  member: Member | null = null;
  loading = true;
  errorMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private memberService: MemberService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      this.errorMessage = 'No member ID was provided in the URL.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    this.memberService.getById(Number(idParam)).subscribe({
      next: (m) => {
        console.log('API returned:', m);
        this.member = m;
        this.errorMessage = null;
        this.loading = false;
        console.log('loading is now:', this.loading);
        this.cdr.detectChanges();          // force the UI to update
      },
      error: (err) => {
        console.error('Failed to load member profile:', err);
        this.errorMessage = err.status === 0
          ? 'Could not reach the API...'
          : `Failed to load member (HTTP ${err.status}).`;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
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