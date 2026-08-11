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
  private readonly apiUrl = environment.apiBaseUrl;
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
  getEducationCodes(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/EducationCodes`);
}

getUniversities(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/Universities`);
}

addEducations(memberId: number, data: any): Observable<void> {
  return this.http.post<void>(
    `${this.baseUrl}/${memberId}/educations`,
    {
      educationCodeId: data.educationCodeId,
      universityId: data.universityId,
      date: data.date,
      remark: data.remark
    }
  );
}

  addLeadershipService(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/leadership-services`, data).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  addReward(memberId: number, data: any): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/rewards`, data).pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }
  // Locations
getLocations() { return this.http.get<any[]>(`${this.apiUrl}/locations`); }
createLocation(dto: any) { return this.http.post(`${this.apiUrl}/locations`, dto); }

updateLocation(id: number, dto: any) { return this.http.put(`${this.apiUrl}/locations/${id}`, dto); }
deleteLocation(id: number) { return this.http.delete(`${this.apiUrl}/locations/${id}`); }

// Job Codes
getJobCodes() { return this.http.get<any[]>(`${this.apiUrl}/jobcodes`); }
createJobCode(dto: any) { return this.http.post(`${this.apiUrl}/jobcodes`, dto); }

updateJobCode(id: number, dto: any) { return this.http.put(`${this.apiUrl}/jobcodes/${id}`, dto); }
deleteJobCode(id: number) { return this.http.delete(`${this.apiUrl}/jobcodes/${id}`); }

// Education Codes (if not already present)
createEducationCode(dto: any) { return this.http.post(`${this.apiUrl}/educationcodes`, dto); }
updateEducationCode(id: number, dto: any) { return this.http.put(`${this.apiUrl}/educationcodes/${id}`, dto); }

deleteEducationCode(id: number) { return this.http.delete(`${this.apiUrl}/educationcodes/${id}`); }

// Universities
createUniversity(dto: any) { return this.http.post(`${this.apiUrl}/universities`, dto); }
updateUniversity(id: number, dto: any) { return this.http.put(`${this.apiUrl}/universities/${id}`, dto); }

deleteUniversity(id: number) { return this.http.delete(`${this.apiUrl}/universities/${id}`); }
}