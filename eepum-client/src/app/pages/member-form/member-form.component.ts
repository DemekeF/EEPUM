import { Component, OnInit, signal, computed, ViewChild, ElementRef } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators
} from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { firstValueFrom, Observable } from 'rxjs';

import { MemberService } from '../../core/services/member.service';

interface SectionConfig {
  key: string;
  formArray: () => FormArray;
  newRow: (data?: any) => FormGroup;
  addRequest: (memberId: number, row: any) => Observable<any>;
  requiredField: string;
  nextTabIndex: number;
  successMessage: string;
}

const MAX_PHOTO_BYTES = 2 * 1024 * 1024; // 2 MB

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [
    NgFor, NgIf, NgSwitch, NgSwitchCase,
    ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatDatepickerModule, MatButtonModule, MatSnackBarModule,
    MatIconModule, MatProgressSpinnerModule, MatTooltipModule,
    MatAutocompleteModule
  ],
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.scss']
})
export class MemberFormComponent implements OnInit {

  // ==================== SIGNALS ====================
  memberId = signal<number | null>(null);
  isLoading = signal(false);
  selectedTabIndex = signal(0);

  savingPersonalInfo = signal(false);
  savingEducation = signal(false);
  savingTraining = signal(false);
  savingOtherExperience = signal(false);
  savingLeadership = signal(false);
  savingReward = signal(false);

  photoPreview = signal<string | null>(null);

  // Lookups
  educationCodes: any[] = [];
  universities: any[] = [];
  locations: any[] = [];
  jobCodes: any[] = [];

  filteredEducationCodes: any[] = [];
  filteredUniversities: any[] = [];

  @ViewChild('photoInput') photoInputRef!: ElementRef<HTMLInputElement>;

  sectionsUnlocked = computed(() => this.memberId() !== null);
  formTitle = computed(() => this.memberId() ? 'Edit Member' : 'New Member Registration');

  personalInfoForm!: FormGroup;
  educationForm!: FormGroup;
  trainingForm!: FormGroup;
  otherExperienceForm!: FormGroup;
  leadershipForm!: FormGroup;
  rewardForm!: FormGroup;
  approvalForm!: FormGroup;

  private sections!: Record<string, SectionConfig>;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private memberService: MemberService,
    private snackBar: MatSnackBar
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
      photoUrl: [null],

      // Store the FULL object (matches your HTML [value]="loc" / [value]="job")
      location: [null],
      jobCode: [null]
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

  // ==================== SECTION CONFIG ====================
  private buildSectionConfigs(): void {
    this.sections = {
      education: {
        key: 'education',
        formArray: () => this.educationForm.get('rows') as FormArray,
        newRow: (data?: any) => this.fb.group({
          id: [data?.id ?? null],
          educationCode: [data?.educationCode ?? null, Validators.required],
          university: [data?.university ?? null, Validators.required],
          date: [data?.date ?? null, Validators.required],
          remark: [data?.remark ?? '']
        }),
        addRequest: (memberId, row) => this.memberService.addEducation(memberId, {
          educationCodeId: row.educationCode?.id,
          universityId: row.university?.id,
          date: row.date,
          remark: row.remark
        }),
        requiredField: 'educationCode',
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
        nextTabIndex: -1,
        successMessage: 'Member registration complete!'
      }
    };
  }

  // ==================== GETTERS ====================
  get educationRows(): FormArray { return this.sections['education'].formArray(); }
  get trainingRows(): FormArray { return this.sections['training'].formArray(); }
  get otherExperienceRows(): FormArray { return this.sections['otherExperience'].formArray(); }
  get leadershipRows(): FormArray { return this.sections['leadership'].formArray(); }
  get rewardRows(): FormArray { return this.sections['reward'].formArray(); }

  // ==================== ADD / REMOVE ====================
  private addRow(sectionKey: string): void {
    this.sections[sectionKey].formArray().push(this.sections[sectionKey].newRow());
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

  // ==================== PHOTO ====================
  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.notify('Please choose an image file.');
      input.value = '';
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      this.notify('Photo is too large. Please choose an image under 2MB.');
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      this.personalInfoForm.patchValue({ photoUrl: dataUrl });
      this.photoPreview.set(dataUrl);
    };
    reader.onerror = () => this.notify('Failed to read the selected photo.');
    reader.readAsDataURL(file);
  }

  clearPhoto(): void {
    this.personalInfoForm.patchValue({ photoUrl: null });
    this.photoPreview.set(null);
    if (this.photoInputRef?.nativeElement) {
      this.photoInputRef.nativeElement.value = '';
    }
  }

  // ==================== EDUCATION / UNIVERSITY FILTER ====================
  filterEducationCodes(term: string): void {
    const t = (term || '').toLowerCase().trim();
    if (!t) {
      this.filteredEducationCodes = [...this.educationCodes];
      return;
    }
    this.filteredEducationCodes = this.educationCodes.filter(c =>
      (c.code || '').toLowerCase().includes(t) ||
      (c.educationType || '').toLowerCase().includes(t)
    );
  }

  filterUniversities(term: string): void {
    const t = (term || '').toLowerCase().trim();
    if (!t) {
      this.filteredUniversities = [...this.universities];
      return;
    }
    this.filteredUniversities = this.universities.filter(u =>
      (u.code || '').toLowerCase().includes(t) ||
      (u.universityName || '').toLowerCase().includes(t)
    );
  }

  onEduInput(event: Event): void {
    this.filterEducationCodes((event.target as HTMLInputElement).value);
  }

  onUniInput(event: Event): void {
    this.filterUniversities((event.target as HTMLInputElement).value);
  }

  displayEducationCode = (value: any): string => {
    if (!value) return '';
    if (typeof value === 'number') {
      const found = this.educationCodes.find(c => c.id === value);
      return found ? found.educationType : '';
    }
    return value.educationType || '';
  };

  displayUniversity = (value: any): string => {
    if (!value) return '';
    if (typeof value === 'number') {
      const found = this.universities.find(u => u.id === value);
      return found ? found.universityName : '';
    }
    return value.universityName || '';
  };

  // ==================== INIT ====================
  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.memberId.set(+idParam);
      this.loadLookupsAndMember(+idParam);
    } else {
      this.loadLookupsOnly();
      this.addEducationRow();
      this.addTrainingRow();
      this.addOtherExperienceRow();
      this.addLeadershipRow();
      this.addRewardRow();
    }
  }

  private loadLookupsOnly(): void {
    this.memberService.getEducationCodes().subscribe({
      next: (data) => {
        this.educationCodes = data || [];
        this.filteredEducationCodes = [...this.educationCodes];
      },
      error: (err) => console.error('Failed to load education codes', err)
    });

    this.memberService.getUniversities().subscribe({
      next: (data) => {
        this.universities = data || [];
        this.filteredUniversities = [...this.universities];
      },
      error: (err) => console.error('Failed to load universities', err)
    });

    this.memberService.getLocations().subscribe({
      next: (data) => this.locations = data || [],
      error: (err) => console.error('Failed to load locations', err)
    });

    this.memberService.getJobCodes().subscribe({
      next: (data) => this.jobCodes = data || [],
      error: (err) => console.error('Failed to load job codes', err)
    });
  }

  private loadLookupsAndMember(id: number): void {
    this.isLoading.set(true);

    Promise.all([
      firstValueFrom(this.memberService.getEducationCodes()).catch(() => []),
      firstValueFrom(this.memberService.getUniversities()).catch(() => []),
      firstValueFrom(this.memberService.getLocations()).catch(() => []),
      firstValueFrom(this.memberService.getJobCodes()).catch(() => [])
    ]).then(([eduCodes, unis, locs, jobs]) => {
      this.educationCodes = eduCodes || [];
      this.filteredEducationCodes = [...this.educationCodes];
      this.universities = unis || [];
      this.filteredUniversities = [...this.universities];
      this.locations = locs || [];
      this.jobCodes = jobs || [];

      this.memberService.getById(id).subscribe({
        next: (m) => this.populateForm(m),
        error: (err) => {
          console.error('Failed to load member:', err);
          console.log("Location: "+this.locations);
          console.log("Job Code: "+this.jobCodes);
         

          this.isLoading.set(false);
          this.notify('Failed to load member');
        }
      });
    });
  }

  private populateForm(m: any): void {
    // Sex
    let sexValue = 1;
    if (typeof m.sex === 'string') {
      sexValue = m.sex.toLowerCase() === 'female' ? 2 : 1;
    } else if (typeof m.sex === 'number') {
      sexValue = m.sex;
    }

    const safeDate = (d: any) => {
      if (!d) return null;
      const year = new Date(d).getFullYear();
      return year > 1900 ? d : null;
    };

    // Find the full objects so the mat-select can show the selected value
    const locationObj =
      this.locations.find(l => l.id === m.locationId) ||
      (m.locationId ? { id: m.locationId, locationName: m.locationName, code: m.locationCode } : null);

    const jobCodeObj =
      this.jobCodes.find(j => j.id === m.jobCodeId) ||
      (m.jobCodeId ? { id: m.jobCodeId, jobName: m.jobName, code: m.jobCode } : null);

    this.personalInfoForm.patchValue({
      memberIdNumber: m.memberIdNumber,
      fullName: m.fullName,
      sex: sexValue,
      gFatherName: m.gFatherName,
      birthDate: safeDate(m.birthDate),
      startingDate: safeDate(m.startingDate),
      email: m.email,
      mobilePhone: m.mobilePhone,
      photoUrl: m.photoUrl,
      location: locationObj,
      jobCode: jobCodeObj
    });
    this.photoPreview.set(m.photoUrl ?? null);

    // ===== Education =====
    this.educationRows.clear();
    (m.education || []).forEach((e: any) => {
      const eduCodeObj =
        this.educationCodes.find(c => c.id === e.educationCodeId) ||
        (e.educationCodeId
          ? { id: e.educationCodeId, code: e.code, educationType: e.educationType, achievement: e.achievement }
          : null);

      const uniObj =
        this.universities.find(u => u.id === e.universityId) ||
        (e.universityId
          ? { id: e.universityId, code: e.universityCode, universityName: e.universityName }
          : null);

      this.educationRows.push(
        this.sections['education'].newRow({
          id: e.id,
          educationCode: eduCodeObj,
          university: uniObj,
          date: safeDate(e.date),
          remark: e.remark
        })
      );
    });

    // ===== Training =====
    this.trainingRows.clear();
    (m.training || []).forEach((t: any) =>
      this.trainingRows.push(this.sections['training'].newRow({
        ...t,
        beginningDate: safeDate(t.beginningDate),
        endingDate: safeDate(t.endingDate)
      }))
    );

    // ===== Other Experience =====
    this.otherExperienceRows.clear();
    (m.otherExperience || []).forEach((o: any) =>
      this.otherExperienceRows.push(this.sections['otherExperience'].newRow({
        ...o,
        beginningDate: safeDate(o.beginningDate),
        endingDate: safeDate(o.endingDate)
      }))
    );

    // ===== Leadership =====
    this.leadershipRows.clear();
    (m.leadershipServices || []).forEach((l: any) =>
      this.leadershipRows.push(this.sections['leadership'].newRow({
        ...l,
        beginningDate: safeDate(l.beginningDate),
        endingDate: safeDate(l.endingDate)
      }))
    );

    // ===== Rewards =====
    this.rewardRows.clear();
    (m.rewards || []).forEach((r: any) =>
      this.rewardRows.push(this.sections['reward'].newRow({
        ...r,
        dateOfReward: safeDate(r.dateOfReward)
      }))
    );

    if (m.approval) {
      this.approvalForm.patchValue(m.approval);
    }

    if (this.educationRows.length === 0) this.addEducationRow();
    if (this.trainingRows.length === 0) this.addTrainingRow();
    if (this.otherExperienceRows.length === 0) this.addOtherExperienceRow();
    if (this.leadershipRows.length === 0) this.addLeadershipRow();
    if (this.rewardRows.length === 0) this.addRewardRow();

    this.isLoading.set(false);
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

  // ==================== SAVE PERSONAL INFO ====================
  async saveAndNextPersonalInfo(): Promise<void> {
    if (this.personalInfoForm.invalid) {
      this.personalInfoForm.markAllAsTouched();
      this.notify('Please complete the required Personal Info fields.');
      return;
    }

    this.savingPersonalInfo.set(true);

    try {
      const formValue = this.personalInfoForm.value;

      // Convert full objects → IDs for the backend
      const payload = {
        memberIdNumber: formValue.memberIdNumber,
        fullName: formValue.fullName,
        sex: formValue.sex,
        gFatherName: formValue.gFatherName,
        birthDate: formValue.birthDate,
        startingDate: formValue.startingDate,
        email: formValue.email,
        mobilePhone: formValue.mobilePhone,
        photoUrl: formValue.photoUrl,
        locationId: formValue.location?.id ?? null,
        jobCodeId: formValue.jobCode?.id ?? null,
        ...this.approvalForm.value
      };

      const currentId = this.memberId();

      if (!currentId) {
        const created = await firstValueFrom(this.memberService.create(payload));
        const newId = typeof created === 'number' ? created : created?.id;

        if (!newId) {
          throw new Error('Member was created but no id was returned by the API.');
        }

        this.memberId.set(newId);
        this.selectedTabIndex.set(1);
        this.notify('Personal info saved. Now add Education.');
      } else {
        await firstValueFrom(
          this.memberService.update(currentId, { ...payload, id: currentId })
        );
        this.selectedTabIndex.set(1);
        this.notify('Personal info updated.');
      }
    } catch (err: any) {
      console.error(err);
      this.notify(this.extractErrorMessage(err, 'Failed to save personal info.'));
    } finally {
      this.savingPersonalInfo.set(false);
    }
  }

  // ==================== GENERIC SAVE ====================
  private async saveSection(sectionKey: string): Promise<void> {
    const currentId = this.memberId();

    if (!currentId) {
      this.notify('Save Personal Info first.');
      return;
    }

    const section = this.sections[sectionKey];
    const savingSignal = this.savingSignalFor(sectionKey);
    savingSignal.set(true);

    try {
      for (const row of section.formArray().value) {
        if (!row.id && row[section.requiredField]) {
          await firstValueFrom(section.addRequest(currentId, row));
        }
      }

      if (section.nextTabIndex === -1) {
        this.notify(section.successMessage);
        this.router.navigate(['/members', currentId]);
      } else {
        this.selectedTabIndex.set(section.nextTabIndex);
        this.notify(section.successMessage);
      }
    } catch (err: any) {
      console.error(err);
      this.notify(this.extractErrorMessage(err, `Failed to save ${section.key}.`));
    } finally {
      savingSignal.set(false);
    }
  }

  private savingSignalFor(sectionKey: string) {
    const map: Record<string, typeof this.savingEducation> = {
      education: this.savingEducation,
      training: this.savingTraining,
      otherExperience: this.savingOtherExperience,
      leadership: this.savingLeadership,
      reward: this.savingReward
    };
    return map[sectionKey];
  }

  saveAndNextEducation(): Promise<void> {
    return this.saveSection('education');
  }

  saveAndNextTraining(): Promise<void> {
    return this.saveSection('training');
  }

  saveAndNextOtherExperience(): Promise<void> {
    return this.saveSection('otherExperience');
  }

  saveAndNextLeadership(): Promise<void> {
    return this.saveSection('leadership');
  }

  saveAndFinishReward(): Promise<void> {
    return this.saveSection('reward');
  }

  // ==================== TAB NAVIGATION ====================
  goToTab(index: number): void {
    if (index === 0 || this.sectionsUnlocked()) {
      this.selectedTabIndex.set(index);
    }
  }
}