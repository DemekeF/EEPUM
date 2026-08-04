import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MemberPension, PensionContribution } from '../models/pension.model';

@Injectable({ providedIn: 'root' })
export class PensionService {
  private baseUrl = `${environment.apiBaseUrl}/pension`;

  constructor(private http: HttpClient) {}

  getByMember(memberId: number): Observable<MemberPension> {
    return this.http.get<MemberPension>(`${this.baseUrl}/member/${memberId}`);
  }

  create(pension: Partial<MemberPension>): Observable<MemberPension> {
    return this.http.post<MemberPension>(this.baseUrl, pension);
  }

  update(id: number, pension: Partial<MemberPension>): Observable<MemberPension> {
    return this.http.put<MemberPension>(`${this.baseUrl}/${id}`, pension);
  }

  addContribution(contribution: PensionContribution & { memberPensionId: number }): Observable<PensionContribution> {
    return this.http.post<PensionContribution>(`${this.baseUrl}/contributions`, contribution);
  }

  retire(id: number, retirementDate: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${id}/retire`, retirementDate);
  }
}