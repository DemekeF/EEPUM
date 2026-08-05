import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MemberService } from '../../core/services/member.service';

@Component({
  selector: 'app-member-detail',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    DatePipe,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatDividerModule,
  ],
  templateUrl: './member-detail.component.html',
  styleUrls: ['./member-detail.component.scss'],
})
export class MemberDetailComponent implements OnInit, OnDestroy {
  member: any = null;
  isLoading = true;
  error = '';
  photoFailed = false;

  private paramSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private memberService: MemberService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!id || isNaN(id)) {
        this.error = 'Invalid member id';
        this.isLoading = false;
        this.cdr.markForCheck();
        return;
      }

      this.loadMember(id);
    });
  }

  ngOnDestroy(): void {
    this.paramSub?.unsubscribe();
  }

  private loadMember(id: number): void {
    this.isLoading = true;
    this.error = '';
    this.member = null;
    this.photoFailed = false;

    this.memberService.getById(id).subscribe({
      next: (data) => {
        console.log('Member loaded:', data);
        this.member = data;
        this.isLoading = false;
        this.cdr.markForCheck(); // force Angular to reflect this update in the view
      },
      error: (err) => {
        console.error('Load member failed:', err);
        this.error = err?.error?.message || 'Failed to load member details';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  /**
   * Extract initials from full name for avatar fallback
   * e.g., "Abebe Kebede" -> "AK"
   */
  initials(fullName: string | null | undefined): string {
    if (!fullName || fullName.trim().length === 0) return '?';

    return fullName
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0)
      .map((word) => word[0].toUpperCase())
      .slice(0, 2)
      .join('');
  }

  /**
   * Validate URL format to check if it's a valid URL
   */
  isValidUrl(url: string | null | undefined): boolean {
    if (!url || typeof url !== 'string') return false;

    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Handle photo load error - triggers fallback to initials
   */
  onPhotoError(): void {
    console.warn('Photo failed to load');
    this.photoFailed = true;
    this.cdr.markForCheck();
  }

  /**
   * Check if date is valid (after year 1900)
   */
  isValidDate(dateStr: string | null | undefined): boolean {
    if (!dateStr) return false;
    const year = new Date(dateStr).getFullYear();
    return year > 1900;
  }

  /**
   * Navigate back to members list
   */
  goBack(): void {
    this.router.navigate(['/members']);
  }

  /**
   * Navigate to edit page
   */
  edit(): void {
    this.router.navigate(['/members', this.member.id, 'edit']);
  }
}
