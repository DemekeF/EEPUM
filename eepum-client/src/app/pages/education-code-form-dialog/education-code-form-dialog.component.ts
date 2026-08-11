import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NgIf } from '@angular/common';
import { MemberService } from '../../core/services/member.service';

@Component({
  selector: 'app-education-code-form-dialog',
  standalone: true,
  imports: [
    NgIf, ReactiveFormsModule, MatDialogModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Education Code' : 'Add Education Code' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field appearance="outline" class="full">
          <mat-label>Code</mat-label>
          <input matInput formControlName="code" placeholder="e.g. 5301">
        </mat-form-field>

        <mat-form-field appearance="outline" class="full">
          <mat-label>Education Type</mat-label>
          <input matInput formControlName="educationType" placeholder="e.g. Degree, Certificate...">
        </mat-form-field>

        <mat-form-field appearance="outline" class="full">
          <mat-label>Achievement</mat-label>
          <input matInput formControlName="achievement" placeholder="e.g. Certif., BSc, MSc...">
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary"
              [disabled]="form.invalid || saving"
              (click)="save()">
        {{ saving ? 'Saving...' : 'Save' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .form { display: flex; flex-direction: column; gap: 8px; min-width: 340px; padding-top: 8px; }
    .full { width: 100%; }
  `]
})
export class EducationCodeFormDialogComponent {
  form: FormGroup;
  saving = false;

  constructor(
    private fb: FormBuilder,
    private service: MemberService,
    private snack: MatSnackBar,
    private dialogRef: MatDialogRef<EducationCodeFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      code: [data?.code || '', Validators.required],
      educationType: [data?.educationType || '', Validators.required],
      achievement: [data?.achievement || '']
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving = true;

    const payload = this.form.value;
    const req = this.data?.id
      ? this.service.updateEducationCode(this.data.id, { ...payload, id: this.data.id })
      : this.service.createEducationCode(payload);

    req.subscribe({
      next: () => {
        this.snack.open(this.data ? 'Updated' : 'Created', 'Close', { duration: 2500 });
        this.dialogRef.close(true);
      },
      error: () => {
        this.saving = false;
        this.snack.open('Failed to save', 'Close', { duration: 3000 });
      }
    });
  }
}