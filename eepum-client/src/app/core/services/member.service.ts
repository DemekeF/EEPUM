import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Member, MemberSummary } from '../../core/models/member.model';

@Injectable({
  providedIn: 'root'
})
export class MemberService {

  private readonly baseUrl = `${environment.apiBaseUrl}/Members`;

  constructor(private http: HttpClient) {}

  // ==================== MEMBER ====================

  /** GET /api/Members */
  getAll(): Observable<MemberSummary[]> {
    return this.http.get<MemberSummary[]>(this.baseUrl);
  }

  /** GET /api/Members/{id} */
  getById(id: number): Observable<Member> {
    return this.http.get<Member>(`${this.baseUrl}/${id}`);
  }

  /** POST /api/Members */
  create(member: Partial<Member>): Observable<any> {
    return this.http.post<any>(this.baseUrl, member);
  }

  /** PUT /api/Members/{id} */
  update(id: number, member: Partial<Member>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, { ...member, id });
  }

  /** DELETE /api/Members/{id} */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // ==================== EDUCATION ====================

  /** POST /api/Members/{memberId}/educations */
  addEducation(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/educations`, data);
  }

  // ==================== TRAINING ====================

  /** POST /api/Members/{memberId}/trainings */
  addTraining(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/trainings`, data);
  }

  // ==================== OTHER EXPERIENCE ====================

  /** POST /api/Members/{memberId}/other-experiences */
  addOtherExperience(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/other-experiences`, data);
  }

  // ==================== LEADERSHIP SERVICE ====================

  /** POST /api/Members/{memberId}/leadership-services */
  addLeadershipService(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/leadership-services`, data);
  }

  // ==================== REWARD ====================

  /** POST /api/Members/{memberId}/rewards */
  addReward(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/rewards`, data);
  }
}