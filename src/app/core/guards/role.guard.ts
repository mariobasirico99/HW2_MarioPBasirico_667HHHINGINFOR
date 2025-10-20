import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';


export const roleGuard = (requiredRoles: string[]): CanActivateFn => {
    return (route, state) => {
        const auth = inject(AuthService);
        const router = inject(Router);


        if (!auth.isAuthenticated()) return router.parseUrl('/login');


        const ok = requiredRoles.some(r => auth.hasRole(r));
        if (ok) return true;
        // redirect or show unauthorized
        return router.parseUrl('/unauthorized');
    };
};