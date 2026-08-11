export type Sex = 'Male' | 'Female';
export type MembershipStatus = 'Active' | 'Inactive' | 'Suspended';

// ==================== LOOKUPS ====================
export interface Location {
  id: number;
  locationName: string;
  code: string;
}

export interface JobCode {
  id: number;
  jobName: string;
  code: string;
}

// ==================== MEMBER SECTIONS ====================
export interface MemberEducation {
  id?: number;
  memberId?: number;
  educationCodeId?: number;
  educationType?: string;
  code?: string;
  achievement?: string;
  universityId?: number;
  universityName?: string;
  universityCode?: string;
  date?: string;
  remark?: string;
}

export interface MemberTraining {
  id?: number;
  typeOfTraining: string;
  nameOfInstitution: string;
  beginningDate: string;
  endingDate: string;
}

export interface MemberOtherExperience {
  id?: number;
  jobTitle: string;
  companyRegionCityWorda: string;
  beginningDate: string;
  endingDate?: string;
  serviceYearsExperience?: string;
}

export interface MemberLeadershipService {
  id?: number;
  typeOfExperience: string;
  companyRegionCityWorda: string;
  beginningDate: string;
  endingDate?: string;
  salary?: number;
}

export interface MemberReward {
  id?: number;
  typeOfReward: string;
  rewardBy: string;
  dateOfReward: string;
  reasonForReward?: string;
}

export interface MemberApproval {
  leaderSignatureName?: string;
  leaderApprovalDate?: string;
  associationOfficerName?: string;
  associationOfficerDate?: string;
}

// ==================== FULL MEMBER (Detail / Edit) ====================
export interface Member {
  id: number;
  memberIdNumber: string;
  fullName: string;
  sex: Sex;
  gFatherName: string;
  birthDate: string;
  startingDate: string;
  email?: string;
  mobilePhone: string;
  photoUrl?: string;
  status: MembershipStatus;

  // Location
  locationId?: number | null;
  locationName?: string | null;
  locationCode?: string | null;

  // Job Code
  jobCodeId?: number | null;
  jobName?: string | null;
  jobCode?: string | null;

  // Collections
  education: MemberEducation[];
  training: MemberTraining[];
  otherExperience: MemberOtherExperience[];
  leadershipServices: MemberLeadershipService[];
  rewards: MemberReward[];
  approval?: MemberApproval;
}

// ==================== SUMMARY (List page) ====================
export interface MemberSummary {
  id: number;
  memberIdNumber: string;
  fullName: string;
  mobilePhone?: string;
  photoUrl?: string | null;
  status: MembershipStatus;

  // Location
  locationId?: number | null;
  locationName?: string | null;
  locationCode?: string | null;

  // Job Code
  jobCodeId?: number | null;
  jobName?: string | null;
  jobCode?: string | null;
}

// ==================== CREATE / UPDATE DTOs ====================
export interface CreateMemberDto {
  memberIdNumber: string;
  fullName: string;
  sex: number | Sex;          // 1/2 or 'Male'/'Female'
  gFatherName?: string;
  birthDate: string;
  startingDate: string;
  email?: string;
  mobilePhone: string;
  photoUrl?: string | null;
  locationId?: number | null;
  jobCodeId?: number | null;
}

export interface UpdateMemberDto extends CreateMemberDto {
  id: number;
}