import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Member, MemberSummary } from '../../core/models/member.model';

@Injectable({
  providedIn: 'root'
})
export class MemberService {

  private readonly baseUrl = `${environment.apiBaseUrl}/Members`;
  private readonly REQUEST_TIMEOUT_MS = 15000; // fail loudly after 15s instead of hanging forever

  constructor(private http: HttpClient) {}

  getAll(): Observable<MemberSummary[]> {
    return this.http.get<MemberSummary[]>(this.baseUrl).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  getById(id: number): Observable<Member> {
    return this.http.get<Member>(`${this.baseUrl}/${id}`).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  create(member: Partial<Member>): Observable<any> {
    return this.http.post<any>(this.baseUrl, member).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  update(id: number, member: Partial<Member>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, { ...member, id }).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  addEducation(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/educations`, data).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  addTraining(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/trainings`, data).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  addOtherExperience(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/other-experiences`, data).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  addLeadershipService(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/leadership-services`, data).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  addReward(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/rewards`, data).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }
}