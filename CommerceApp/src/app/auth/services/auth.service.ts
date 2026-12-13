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
  }

  //check whether an access token exists
  isAuthenticated(): boolean
  {
    return !!sessionStorage.getItem('accessToken');
  }

}
