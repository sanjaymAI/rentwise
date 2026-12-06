
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

export interface AuthUser {
  id?: number;
  username: string;
  email: string;
  role: 'ADMIN' | 'TENANT';
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly API = 'http://localhost:8080/api/auth';

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);

  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  get currentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  get isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  get role(): string | null {
    return this.currentUserSubject.value?.role ?? null;
  }

  login(username: string, password: string): Observable<AuthUser> {
    return this.http.post<AuthUser>(
      `${this.API}/login`,
      { username, password },
      { withCredentials: true }
    ).pipe(
      tap(user => this.currentUserSubject.next(user))
    );
  }

  loadCurrentUser(): Observable<any> {
    return this.http.get<any>(
      `${this.API}/me`,
      { withCredentials: true }
    ).pipe(
      tap(response => {
        const user: AuthUser = {
          username: response.username,
          email: response.email ?? '',
          role: response.roles?.includes('ROLE_ADMIN') ? 'ADMIN' : 'TENANT'
        };

        this.currentUserSubject.next(user);
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(
      `${this.API}/logout`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(() => this.currentUserSubject.next(null))
    );
  }

  clearUser(): void {
    this.currentUserSubject.next(null);
  }

  isAdmin(): boolean {
    return this.role === 'ADMIN';
  }

  isTenant(): boolean {
    return this.role === 'TENANT';
  }
}
