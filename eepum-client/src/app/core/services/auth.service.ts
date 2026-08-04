import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

export interface AuthResponse {
  token: string;
  email: string;
  fullName: string;
  expiration: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly baseUrl = `${environment.apiBaseUrl}/Auth`;
  private readonly storageKey = 'auth';
  private readonly isBrowser: boolean;

  private currentUserSubject: BehaviorSubject<AuthResponse | null>;
  currentUser$: Observable<AuthResponse | null>;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

    const saved = this.loadFromStorage();
    this.currentUserSubject = new BehaviorSubject<AuthResponse | null>(saved);
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  login(data: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, data).pipe(
      tap(res => this.storeAuth(res))
    );
  }

  register(data: { fullName: string; email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data).pipe(
      tap(res => this.storeAuth(res))
    );
  }

  logout(): void {
    this.clearStorage();
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  get token(): string | null {
    return this.currentUserSubject.value?.token ?? null;
  }

  get isLoggedIn(): boolean {
    const auth = this.currentUserSubject.value;
    if (!auth?.token) return false;

    if (auth.expiration) {
      const exp = new Date(auth.expiration).getTime();
      if (exp < Date.now()) {
        this.logout();
        return false;
      }
    }

    return true;
  }

  get currentUser(): AuthResponse | null {
    return this.currentUserSubject.value;
  }

  private storeAuth(res: AuthResponse): void {
    if (this.isBrowser) {
      localStorage.setItem(this.storageKey, JSON.stringify(res));
    }
    this.currentUserSubject.next(res);
  }

 private loadFromStorage(): AuthResponse | null {
  if (!this.isBrowser) {
    return null;   // server → no storage
  }

  try {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;

    const auth: AuthResponse = JSON.parse(raw);

    if (auth.expiration && new Date(auth.expiration).getTime() < Date.now()) {
      localStorage.removeItem(this.storageKey);
      return null;
    }

    return auth;
  } catch {
    localStorage.removeItem(this.storageKey);
    return null;
  }
}

  private clearStorage(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.storageKey);
    }
  }
}