import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth'; // Update with your backend URL
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser$: Observable<any>;
  private isAuthenticatedSubject: BehaviorSubject<boolean>;
  public isAuthenticated$: Observable<boolean>;

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    // Check if user is already logged in (from localStorage)
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(
      storedUser ? JSON.parse(storedUser) : null,
    );
    this.currentUser$ = this.currentUserSubject.asObservable();

    const token = localStorage.getItem('authToken');
    this.isAuthenticatedSubject = new BehaviorSubject<boolean>(!!token);
    this.isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  public get isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    // Mock authentication - replace with actual backend call
    return this.mockLogin(credentials);

    // Uncomment below when backend is ready:
    // return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials)
    //   .pipe(
    //     map(response => {
    //       if (response.success && response.token) {
    //         localStorage.setItem('authToken', response.token);
    //         localStorage.setItem('currentUser', JSON.stringify(response.user));
    //         this.currentUserSubject.next(response.user);
    //         this.isAuthenticatedSubject.next(true);
    //       }
    //       return response;
    //     })
    //   );
  }

  // Mock login for demonstration
  private mockLogin(credentials: LoginCredentials): Observable<AuthResponse> {
    return new Observable((observer) => {
      // Simulate API delay
      setTimeout(() => {
        // Simple validation: any email/password works for demo
        if (credentials.email && credentials.password) {
          const mockToken = 'mock-jwt-token-' + Date.now();
          const mockUser = {
            id: '1',
            email: credentials.email,
            name: credentials.email.split('@')[0],
          };

          localStorage.setItem('authToken', mockToken);
          localStorage.setItem('currentUser', JSON.stringify(mockUser));

          // Store remember me preference
          if (credentials.rememberMe) {
            localStorage.setItem('rememberMe', 'true');
          }

          this.currentUserSubject.next(mockUser);
          this.isAuthenticatedSubject.next(true);

          observer.next({
            success: true,
            message: 'Login successful',
            token: mockToken,
            user: mockUser,
          });
        } else {
          observer.next({
            success: false,
            message: 'Invalid email or password',
          });
        }
        observer.complete();
      }, 500);
    });
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberMe');
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
