export type PensionStatus = 'Active' | 'Retired' | 'Suspended' | 'Withdrawn';

export interface PensionContribution {
  id?: number;
  contributionDate: string;
  employeeAmount: number;
  employerAmount: number;
  notes?: string;
}

export interface MemberPension {
  id: number;
  memberId: number;
  pensionNumber: string;
  contributionStartDate: string;
  monthlyEmployeeContribution: number;
  monthlyEmployerContribution: number;
  totalContributed: number;
  status: PensionStatus;
  retirementDate?: string;
  beneficiaryName?: string;
  beneficiaryRelationship?: string;
  notes?: string;
  contributions: PensionContribution[];
}