import { Component, OnInit, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MemberService } from '../../core/services/member.service';
import { EducationCodeFormDialogComponent } from '../education-code-form-dialog/education-code-form-dialog.component';


@Component({
  selector: 'app-education-code-list',
  standalone: true,
  imports: [
    NgFor, NgIf, FormsModule,
    MatTableModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatDialogModule,
    MatSnackBarModule, MatProgressSpinnerModule, MatTooltipModule
  ],
  templateUrl: './education-code-list.component.html',
  styleUrls: ['./education-code-list.component.scss']
})
export class EducationCodeListComponent implements OnInit {
  items = signal<any[]>([]);
  filtered = signal<any[]>([]);
  loading = signal(false);
  term = '';

  displayedColumns = ['code', 'educationType', 'achievement', 'actions'];

  constructor(
    private service: MemberService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}
  
  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.service.getEducationCodes().subscribe({
      next: (data) => {
        this.items.set(data || []);
        this.applyFilter();
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.snack.open('Failed to load education codes', 'Close', { duration: 3000 });
      }
    });
  }

  applyFilter(): void {
    const q = this.term.toLowerCase().trim();
    if (!q) {
      this.filtered.set(this.items());
      return;
    }
    this.filtered.set(
      this.items().filter(x =>
        (x.code || '').toLowerCase().includes(q) ||
        (x.educationType || '').toLowerCase().includes(q) ||
        (x.achievement || '').toLowerCase().includes(q)
      )
    );
  }

  openForm(item?: any): void {
    const ref = this.dialog.open(EducationCodeFormDialogComponent, {
      width: '480px',
      data: item ? { ...item } : null
    });
    ref.afterClosed().subscribe(result => {
      if (result) this.load();
    });
  }

  delete(item: any): void {
    if (!confirm(`Delete "${item.educationType}"?`)) return;

    this.service.deleteEducationCode(item.id).subscribe({
      next: () => {
        this.snack.open('Education code deleted', 'Close', { duration: 2500 });
        this.load();
      },
      error: () => this.snack.open('Failed to delete', 'Close', { duration: 3000 })
    });
  }
}