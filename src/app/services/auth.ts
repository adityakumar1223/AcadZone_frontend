import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/auth';

  register(registerRequest: any): Observable<string> {
    return this.http.post(`${this.baseUrl}/register`, registerRequest, { responseType: 'text' });
  }

  login(loginRequest: any): Observable<string> {
    return this.http.post(`${this.baseUrl}/login`, loginRequest, { responseType: 'text' });
  }
}