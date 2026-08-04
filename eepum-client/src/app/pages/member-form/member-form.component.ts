import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { firstValueFrom, Observable } from 'rxjs';

import { MemberService } from '../../core/services/member.service';

/** Config describing one repeating "section" (Education, Training, etc.) */
interface SectionConfig {
  key: string;
  formArray: () => FormArray;
  newRow: (data?: any) => FormGroup;
  addRequest: (memberId: number, row: any) => Observable<any>;
  /** field used to decide whether a row is "filled in enough to save" */
  requiredField: string;
  nextTabIndex: number;
  successMessage: string;
}

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule,
    MatTabsModule,
    MatSnackBarModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.scss']
})
export class MemberFormComponent implements OnInit {

  memberId: number | null = null;
  isLoading = false;
  selectedTabIndex = 0;

  savingPersonalInfo = false;
  savingEducation = false;
  savingTraining = false;
  savingOtherExperience = false;
  savingLeadership = false;
  savingReward = false;

  personalInfoForm!: FormGroup;
  educationForm!: FormGroup;
  trainingForm!: FormGroup;
  otherExperienceForm!: FormGroup;
  leadershipForm!: FormGroup;
  rewardForm!: FormGroup;
  approvalForm!: FormGroup;

  /** Populated in ngOnInit / after buildForms(), once the forms exist */
  private sections!: Record<string, SectionConfig>;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private memberService: MemberService,
    private snackBar: MatSnackBar,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {
    this.buildForms();
    this.buildSectionConfigs();
  }

  // ==================== BUILD FORMS ====================
  private buildForms(): void {
    this.personalInfoForm = this.fb.group({
      memberIdNumber: ['', Validators.required],
      fullName: ['', Validators.required],
      sex: [1, Validators.required],
      gFatherName: [''],
      birthDate: [null, Validators.required],
      startingDate: [null, Validators.required],
      email: [''],
      mobilePhone: ['', Validators.required],
      photoUrl: [null]
    });

    this.educationForm = this.fb.group({ rows: this.fb.array([]) });
    this.trainingForm = this.fb.group({ rows: this.fb.array([]) });
    this.otherExperienceForm = this.fb.group({ rows: this.fb.array([]) });
    this.leadershipForm = this.fb.group({ rows: this.fb.array([]) });
    this.rewardForm = this.fb.group({ rows: this.fb.array([]) });

    this.approvalForm = this.fb.group({
      leaderSignatureName: [''],
      leaderApprovalDate: [null],
      associationOfficerName: [''],
      associationOfficerDate: [null]
    });
  }

  // ==================== SECTION CONFIG (drives generic add/remove/save) ====================
  private buildSectionConfigs(): void {
    this.sections = {
      education: {
        key: 'education',
        formArray: () => this.educationForm.get('rows') as FormArray,
        newRow: (data?: any) => this.fb.group({
          id: [data?.id ?? null],
          educationType: [data?.educationType ?? '', Validators.required],
          achievement: [data?.achievement ?? '', Validators.required],
          schoolCollegeUniversity: [data?.schoolCollegeUniversity ?? '', Validators.required],
          date: [data?.date ?? null, Validators.required],
          remark: [data?.remark ?? '']
        }),
        addRequest: (memberId, row) => this.memberService.addEducation(memberId, row),
        requiredField: 'educationType',
        nextTabIndex: 2,
        successMessage: 'Education saved. Now add Training.'
      },
      training: {
        key: 'training',
        formArray: () => this.trainingForm.get('rows') as FormArray,
        newRow: (data?: any) => this.fb.group({
          id: [data?.id ?? null],
          typeOfTraining: [data?.typeOfTraining ?? '', Validators.required],
          nameOfInstitution: [data?.nameOfInstitution ?? '', Validators.required],
          beginningDate: [data?.beginningDate ?? null, Validators.required],
          endingDate: [data?.endingDate ?? null, Validators.required]
        }),
        addRequest: (memberId, row) => this.memberService.addTraining(memberId, row),
        requiredField: 'typeOfTraining',
        nextTabIndex: 3,
        successMessage: 'Training saved. Now add Other Experience.'
      },
      otherExperience: {
        key: 'otherExperience',
        formArray: () => this.otherExperienceForm.get('rows') as FormArray,
        newRow: (data?: any) => this.fb.group({
          id: [data?.id ?? null],
          jobTitle: [data?.jobTitle ?? '', Validators.required],
          companyRegionCityWorda: [data?.companyRegionCityWorda ?? '', Validators.required],
          beginningDate: [data?.beginningDate ?? null, Validators.required],
          endingDate: [data?.endingDate ?? null],
          serviceYearsExperience: [data?.serviceYearsExperience ?? '']
        }),
        addRequest: (memberId, row) => this.memberService.addOtherExperience(memberId, row),
        requiredField: 'jobTitle',
        nextTabIndex: 4,
        successMessage: 'Experience saved. Now add Leadership Service.'
      },
      leadership: {
        key: 'leadership',
        formArray: () => this.leadershipForm.get('rows') as FormArray,
        newRow: (data?: any) => this.fb.group({
          id: [data?.id ?? null],
          typeOfExperience: [data?.typeOfExperience ?? '', Validators.required],
          companyRegionCityWorda: [data?.companyRegionCityWorda ?? '', Validators.required],
          beginningDate: [data?.beginningDate ?? null, Validators.required],
          endingDate: [data?.endingDate ?? null],
          salary: [data?.salary ?? null]
        }),
        addRequest: (memberId, row) => this.memberService.addLeadershipService(memberId, row),
        requiredField: 'typeOfExperience',
        nextTabIndex: 5,
        successMessage: 'Leadership service saved. Now add Reward.'
      },
      reward: {
        key: 'reward',
        formArray: () => this.rewardForm.get('rows') as FormArray,
        newRow: (data?: any) => this.fb.group({
          id: [data?.id ?? null],
          typeOfReward: [data?.typeOfReward ?? '', Validators.required],
          rewardBy: [data?.rewardBy ?? '', Validators.required],
          dateOfReward: [data?.dateOfReward ?? null, Validators.required],
          reasonForReward: [data?.reasonForReward ?? '']
        }),
        addRequest: (memberId, row) => this.memberService.addReward(memberId, row),
        requiredField: 'typeOfReward',
        nextTabIndex: -1, // -1 = final section, handled specially
        successMessage: 'Member registration complete!'
      }
    };
  }

  // ==================== GETTERS (used by the template) ====================
  get educationRows(): FormArray { return this.sections['education'].formArray(); }
  get trainingRows(): FormArray { return this.sections['training'].formArray(); }
  get otherExperienceRows(): FormArray { return this.sections['otherExperience'].formArray(); }
  get leadershipRows(): FormArray { return this.sections['leadership'].formArray(); }
  get rewardRows(): FormArray { return this.sections['reward'].formArray(); }

  get sectionsUnlocked(): boolean {
    return this.memberId !== null;
  }

  // ==================== GENERIC ADD / REMOVE ====================
  private addRow(sectionKey: string): void {
    const section = this.sections[sectionKey];
    section.formArray().push(section.newRow());
  }

  private removeRow(sectionKey: string, index: number): void {
    this.sections[sectionKey].formArray().removeAt(index);
  }

  addEducationRow(): void { this.addRow('education'); }
  removeEducationRow(i: number): void { this.removeRow('education', i); }

  addTrainingRow(): void { this.addRow('training'); }
  removeTrainingRow(i: number): void { this.removeRow('training', i); }

  addOtherExperienceRow(): void { this.addRow('otherExperience'); }
  removeOtherExperienceRow(i: number): void { this.removeRow('otherExperience', i); }

  addLeadershipRow(): void { this.addRow('leadership'); }
  removeLeadershipRow(i: number): void { this.removeRow('leadership', i); }

  addRewardRow(): void { this.addRow('reward'); }
  removeRewardRow(i: number): void { this.removeRow('reward', i); }

  // ==================== INIT ====================
  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.memberId = +idParam;
      this.loadMember(this.memberId);
    } else {
      this.addEducationRow();
      this.addTrainingRow();
      this.addOtherExperienceRow();
      this.addLeadershipRow();
      this.addRewardRow();
    }
  }

  private loadMember(id: number): void {
    this.isLoading = true;

    this.memberService.getById(id).subscribe({
      next: (m) => {
        this.applyUpdate(() => {
          this.personalInfoForm.patchValue({
            memberIdNumber: m.memberIdNumber,
            fullName: m.fullName,
            sex: m.sex,
            gFatherName: m.gFatherName,
            birthDate: m.birthDate,
            startingDate: m.startingDate,
            email: m.email,
            mobilePhone: m.mobilePhone,
            photoUrl: m.photoUrl
          });

          m.education?.forEach((e: any) => this.educationRows.push(this.sections['education'].newRow(e)));
          m.training?.forEach((t: any) => this.trainingRows.push(this.sections['training'].newRow(t)));
          m.otherExperience?.forEach((o: any) => this.otherExperienceRows.push(this.sections['otherExperience'].newRow(o)));
          m.leadershipServices?.forEach((l: any) => this.leadershipRows.push(this.sections['leadership'].newRow(l)));
          m.rewards?.forEach((r: any) => this.rewardRows.push(this.sections['reward'].newRow(r)));

          if (m.approval) {
            this.approvalForm.patchValue(m.approval);
          }

          if (this.educationRows.length === 0) this.addEducationRow();
          if (this.trainingRows.length === 0) this.addTrainingRow();
          if (this.otherExperienceRows.length === 0) this.addOtherExperienceRow();
          if (this.leadershipRows.length === 0) this.addLeadershipRow();
          if (this.rewardRows.length === 0) this.addRewardRow();

          this.isLoading = false;
        });
      },
      error: (err) => {
        console.error('Failed to load member:', err);
        this.applyUpdate(() => { this.isLoading = false; });
        this.notify('Failed to load member');
      }
    });
  }

  // ==================== HELPERS ====================
  private notify(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private extractErrorMessage(err: any, fallback: string): string {
    return err?.error?.join?.(', ')
        || err?.error?.title
        || err?.message
        || fallback;
  }

  /**
   * Runs `fn` (a state mutation) inside Angular's zone and forces an
   * immediate change-detection tick afterward. Needed because async
   * completions (HTTP responses, promise resolutions) aren't always
   * guaranteed to trigger a render on their own — without this, the
   * view can appear "stuck" until something unrelated (e.g. opening
   * DevTools, moving the mouse) happens to trigger the next CD cycle.
   */
  private applyUpdate(fn: () => void): void {
    this.ngZone.run(() => {
      fn();
      this.cdr.detectChanges();
    });
  }

  // ==================== STEP 1 – PERSONAL INFO ====================
  async saveAndNextPersonalInfo(): Promise<void> {
    if (this.personalInfoForm.invalid) {
      this.personalInfoForm.markAllAsTouched();
      this.notify('Please complete the required Personal Info fields.');
      return;
    }

    this.savingPersonalInfo = true;

    try {
      const payload = {
        ...this.personalInfoForm.value,
        ...this.approvalForm.value
      };

      if (!this.memberId) {
        const created = await firstValueFrom(this.memberService.create(payload));
        const newId = typeof created === 'number' ? created : created?.id;

        if (!newId) {
          throw new Error('Member was created but no id was returned by the API.');
        }

        this.applyUpdate(() => {
          this.memberId = newId;
          this.selectedTabIndex = 1;
        });
        this.notify('Personal info saved. Now add Education.');
      } else {
        await firstValueFrom(
          this.memberService.update(this.memberId, { ...payload, id: this.memberId })
        );

        this.applyUpdate(() => { this.selectedTabIndex = 1; });
        this.notify('Personal info updated.');
      }
    } catch (err: any) {
      console.error(err);
      this.notify(this.extractErrorMessage(err, 'Failed to save personal info.'));
    } finally {
      this.applyUpdate(() => { this.savingPersonalInfo = false; });
    }
  }

  // ==================== GENERIC SAVE-AND-NEXT FOR REPEATING SECTIONS ====================
  /**
   * Saves any new (unsaved) rows in the given section, then either advances
   * to the next tab or — for the final section — finishes registration.
   */
  private async saveSection(sectionKey: string): Promise<void> {
    if (!this.memberId) {
      this.notify('Save Personal Info first.');
      return;
    }

    const section = this.sections[sectionKey];
    const savingFlag = this.savingFlagFor(sectionKey);
    this.applyUpdate(() => { this[savingFlag] = true; });

    try {
      for (const row of section.formArray().value) {
        if (!row.id && row[section.requiredField]?.trim()) {
          await firstValueFrom(section.addRequest(this.memberId, row));
        }
      }

      if (section.nextTabIndex === -1) {
        // Final section (Reward) — finish registration instead of advancing a tab
        this.notify(section.successMessage);
        this.router.navigate(['/members', this.memberId]);
      } else {
        this.applyUpdate(() => { this.selectedTabIndex = section.nextTabIndex; });
        this.notify(section.successMessage);
      }
    } catch (err: any) {
      console.error(err);
      this.notify(this.extractErrorMessage(err, `Failed to save ${section.key}.`));
    } finally {
      this.applyUpdate(() => { this[savingFlag] = false; });
    }
  }

  private savingFlagFor(sectionKey: string):
    'savingEducation' | 'savingTraining' | 'savingOtherExperience' | 'savingLeadership' | 'savingReward' {
    const map: Record<string, any> = {
      education: 'savingEducation',
      training: 'savingTraining',
      otherExperience: 'savingOtherExperience',
      leadership: 'savingLeadership',
      reward: 'savingReward'
    };
    return map[sectionKey];
  }

  saveAndNextEducation(): Promise<void> { return this.saveSection('education'); }
  saveAndNextTraining(): Promise<void> { return this.saveSection('training'); }
  saveAndNextOtherExperience(): Promise<void> { return this.saveSection('otherExperience'); }
  saveAndNextLeadership(): Promise<void> { return this.saveSection('leadership'); }
  saveAndFinishReward(): Promise<void> { return this.saveSection('reward'); }

  // ==================== TAB NAVIGATION ====================
  goToTab(index: number): void {
    if (index === 0 || this.sectionsUnlocked) {
      this.selectedTabIndex = index;
    }
  }
}
