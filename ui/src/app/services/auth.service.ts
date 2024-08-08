import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../interfaces/login-request';
import { AuthResponse } from '../interfaces/auth-response';
import { jwtDecode } from 'jwt-decode';
import { RegisterRequest } from '../interfaces/register-request';
import { UserDetail } from '../interfaces/user-detail';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  apiUrl: string = environment.apiUrl;
  private tokenKey = 'token';

  constructor(private http: HttpClient, private router: Router) {}

  /**
   * Logs in a user with the provided login credentials.
   * 
   * @param data - login request object containing email and password
   * @returns auth response object containing token and success status
   */
  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}Users/login`, data)
      .pipe(
        map((response) => {
          if (response.isSuccess) {
            localStorage.setItem(this.tokenKey, response.token);
            this.router.navigate(['/'], { replaceUrl: true });
          }
          return response;
        })
      );
  }

  /**
   * Registers a user with the provided registration data.
   * 
   * @param data - registration request object containing user data
   * @returns auth response object containing token and success status
   */
  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}Users/register`, data)
      .pipe(
        map((response) => {
          if (response.isSuccess) {
            localStorage.setItem(this.tokenKey, response.token);
            this.router.navigate(['/'], { replaceUrl: true });
          }
          return response;
        })
      );
    }

  getToken = (): string | null =>
    localStorage.getItem(this.tokenKey) || '';

  getUserIdFromToken(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const decodedToken: any = jwtDecode(token);
    return decodedToken.nameid || null;
  }

  // Get user details
  getDetail=():Observable<UserDetail> =>
    this.http.get<UserDetail>(`${this.apiUrl}Users/detail`);

  getUserDetail = () => {
    const token = this.getToken();
    if (!token) return null;
    const decodedToken: any = jwtDecode(token);
    const userDetail = {
      id: decodedToken.nameid,
      firstName: decodedToken.given_name,
      lastName: decodedToken.family_name,
      email: decodedToken.email,
      roles: decodedToken.role || [],
    };

    return userDetail;
  };

  // Check if the user is logged in
  isLoggedIn = (): boolean => {
    const token = this.getToken();
    if (!token) return false;
    return !this.isTokenExpired();
  };

  logout = (): void => {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login'], { replaceUrl: true });
  };

  // Get user roles
  getRoles = (): string[] | null => {
    const token = this.getToken();
    if(!token) 
      return null;

    const decodedToken: any = jwtDecode(token);
    return decodedToken.role || null;
  }

  // Check if the token is expired
  private isTokenExpired() {
    const token = this.getToken();
    if (!token){
      return true;
    }
    const decoded = jwtDecode(token);
    const isTokenExpired = Date.now() >= decoded['exp']! * 1000;
    if (isTokenExpired) this.logout();
    return isTokenExpired;
  }

  // Get all users
  getAll=():Observable<UserDetail[]> =>
    this.http.get<UserDetail[]>(`${this.apiUrl}Users`);

  // Delete a user
  deleteUser(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}Users/${userId}`);
  }
}


