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
  selector: 'app-job-code-form-dialog',
  standalone: true,
  imports: [NgIf, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Job Code' : 'Add Job Code' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field appearance="outline" class="full">
          <mat-label>Code</mat-label>
          <input matInput formControlName="code" placeholder="e.g. EE">
        </mat-form-field>
        <mat-form-field appearance="outline" class="full">
          <mat-label>Job Name</mat-label>
          <input matInput formControlName="jobName" placeholder="e.g. Electrical Engineer">
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid || saving" (click)="save()">
        {{ saving ? 'Saving...' : 'Save' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`.form { display:flex; flex-direction:column; gap:8px; min-width:320px; padding-top:8px; } .full { width:100%; }`]
})
export class JobCodeFormDialogComponent {
  form: FormGroup;
  saving = false;

  constructor(
    private fb: FormBuilder,
    private service: MemberService,
    private snack: MatSnackBar,
    private dialogRef: MatDialogRef<JobCodeFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      code: [data?.code || '', Validators.required],
      jobName: [data?.jobName || '', Validators.required]
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const payload = this.form.value;
    const req = this.data?.id
      ? this.service.updateJobCode(this.data.id, { ...payload, id: this.data.id })
      : this.service.createJobCode(payload);

    req.subscribe({
      next: () => { this.snack.open(this.data ? 'Updated' : 'Created', 'Close', { duration: 2500 }); this.dialogRef.close(true); },
      error: () => { this.saving = false; this.snack.open('Failed to save', 'Close', { duration: 3000 }); }
    });
  }
}