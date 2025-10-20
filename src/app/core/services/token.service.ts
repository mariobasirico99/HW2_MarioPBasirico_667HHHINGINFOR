import { Injectable } from '@angular/core';


const TOKEN_KEY = 'auth_token';


@Injectable({ providedIn: 'root' })
export class TokenService {
    saveToken(token: string) {
        localStorage.setItem(TOKEN_KEY, token);
    }


    getToken(): string | null {
        return localStorage.getItem(TOKEN_KEY);
    }


    removeToken() {
        localStorage.removeItem(TOKEN_KEY);
    }


    // Decodifica base64 (payload) per leggere claim (senza librerie esterne)
    private decodePayload(token: string): any {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) return null;
            const payload = parts[1];
            const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
            return JSON.parse(decodeURIComponent(
            json.split('').map((c) => '%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')
            ));
        } 
        catch (e) {
            return null;
        }
    }

    isLoggedIn(): boolean {
        const token = this.getToken();
        return token != null && !this.isTokenExpired();
    }

    getPayload(): any | null {
        const token = this.getToken();
        if (!token) return null;
        return this.decodePayload(token);
    }


    isTokenExpired(): boolean {
        const payload = this.getPayload();
        if (!payload || !payload.exp) return true;
        const exp = payload.exp * 1000; // exp in seconds
        return Date.now() > exp;
    }


    getRoles(): string[] {
        const payload = this.getPayload();
        if (!payload) return [];
        // common claim names: roles: string[] or role: string
        if (Array.isArray(payload.roles)) return payload.roles;
        if (typeof payload.role === 'string') return [payload.role];
        return [];
    }


    getUsername(): string | null {
        const payload = this.getPayload();
        if (!payload) return null;
        // common claims: sub, username, preferred_username
        return payload.sub || payload.username || payload.preferred_username || null;
    }
}