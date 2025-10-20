import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, map, of, tap } from 'rxjs';
import { TokenService } from './token.service';
import { environment } from '../../../env/environment';
import { R } from '@angular/cdk/keycodes';
import { RolesEnum } from '../../shared/enum/user';


interface LoginRequest { username: string; password: string }
interface LoginResponse { accessToken: string }


@Injectable({ providedIn: 'root' })
export class AuthService {

    
    constructor(private readonly http: HttpClient, private readonly tokenService: TokenService) {}

    /*

    login(username: string, password: string): Observable<void> {
        return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, { username, password })
        .pipe(
            tap(res => this.tokenService.saveToken(res.accessToken)),
            map(() => void 0)
        );
    }


    logout() {
        this.tokenService.removeToken();
    }


    isAuthenticated(): boolean {
        const token = this.tokenService.getToken();
        if (!token) return false;
        return !this.tokenService.isTokenExpired();
    }


    hasRole(role: string): boolean {
        const roles = this.tokenService.getRoles();
        return roles.includes(role);
    }

    getUsername() {
        const token = this.tokenService.getToken();
        if (!token) return null;
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.username;
    }
}
    */
// MOCK login: simula una chiamata API con un finto token JWT
  login(username: string, password: string) {
    // Crea un token JWT finto (header.payload.signature)
    // Puoi adattare i ruoli come vuoi
    const fakePayload = {
      sub: username,
      roles: username === 'admin' ? ['admin'] : ['user'],
      exp: Math.floor(Date.now() / 1000) + 60 * 60, // scade tra 1 ora
    };

    const fakeToken = this.createFakeJwt(fakePayload);

    // Simula una chiamata HTTP ritardata di 1 secondo
    return of({ accessToken: fakeToken }).pipe(
      delay(1000),
      tap(res => this.tokenService.saveToken(res.accessToken)),
      map(() => void 0)
    );
  }

  logout() {
    this.tokenService.removeToken();
  }

  isAuthenticated(): boolean {
    const token = this.tokenService.getToken();
    if (!token) return false;
    return !this.tokenService.isTokenExpired();
  }

  hasRole(role: string): boolean {
    const roles = this.tokenService.getRoles();
    return roles.includes(role);
  }

  private createFakeJwt(payload: any): string {
    const header = { alg: 'HS256', typ: 'JWT' };
    const base64UrlEncode = (obj: any) =>
      btoa(JSON.stringify(obj))
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');

    const encodedHeader = base64UrlEncode(header);
    const encodedPayload = base64UrlEncode(payload);
    const signature = 'mock-signature'; // non serve realmente
    return `${encodedHeader}.${encodedPayload}.${signature}`;
  }
  getUsername() {
    return "TEST";
  }
  getRole() {
    return RolesEnum.User;
  }
}