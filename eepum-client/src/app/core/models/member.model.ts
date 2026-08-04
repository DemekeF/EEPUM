export type Sex = 'Male' | 'Female';
export type MembershipStatus = 'Active' | 'Inactive' | 'Suspended';

export interface MemberEducation {
  id?: number;
  educationType: string;
  achievement: string;
  schoolCollegeUniversity: string;
  date: string;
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
  education: MemberEducation[];
  training: MemberTraining[];
  otherExperience: MemberOtherExperience[];
  leadershipServices: MemberLeadershipService[];
  rewards: MemberReward[];
  approval?: MemberApproval;
}

export interface MemberSummary {
  id: number;
  memberIdNumber: string;
  fullName: string;
  status: MembershipStatus;
}