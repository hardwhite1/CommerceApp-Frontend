import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Login } from '../models/login.model';
import { Register } from '../models/register.model';
import { AuthResponse } from '../models/auth-response.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl;

  constructor(private httpClient: HttpClient) { }

  // Register a new user
  register(user: Register): Observable<any> {
    return this.httpClient.post<any>(
      `${this.apiUrl}/api/auth/register`,
      user
    );
  }

  // Authenticate an existing user
  login(credentials: Login): Observable<AuthResponse> {
    return this.httpClient.post<AuthResponse>(
      `${this.apiUrl}/login?useCookies=false`,
      credentials
    ).pipe(
      tap(response => {
        sessionStorage.setItem('accessToken', response.accessToken);
        sessionStorage.setItem('refreshToken', response.refreshToken);
        sessionStorage.setItem('userEmail', credentials.email);
      })
    );
  }

  // Refresh expired access token
  refreshToken(): Observable<AuthResponse> {
    const refreshToken = sessionStorage.getItem('refreshToken');

    return this.httpClient.post<AuthResponse>(
      `${this.apiUrl}/refresh`,
      { refreshToken }
    ).pipe(
      tap(response => {
        sessionStorage.setItem('accessToken', response.accessToken);
        sessionStorage.setItem('refreshToken', response.refreshToken);
      })
    );
  }

  //logout the current user
  logOut(): void
  {
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refreshToken');
    sessionStorage.removeItem('userEmail');
  }

  getCurrentUserEmail(): string | null {
    const accessToken = sessionStorage.getItem('accessToken');
    const payload = accessToken?.split('.')[1];

    if (payload) {
      try {
        const base64Payload = payload
          .replace(/-/g, '+')
          .replace(/_/g, '/')
          .padEnd(Math.ceil(payload.length / 4) * 4, '=');
        const claims = JSON.parse(atob(base64Payload));
        const email = claims.email
          ?? claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress']
          ?? claims.preferred_username;

        if (typeof email === 'string' && email.trim()) {
          return email;
        }
      } catch (err) {
        console.error('Unable to read the email from the access token:', err);
      }
    }

    return sessionStorage.getItem('userEmail');
  }

  //check whether an access token exists
  isAuthenticated(): boolean
  {
    return !!sessionStorage.getItem('accessToken');
  }

}
