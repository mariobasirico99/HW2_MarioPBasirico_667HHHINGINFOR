import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { LoginComponent } from './login/login';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
    { path: '', component: HomeComponent, canActivate: [authGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'admin', component: HomeComponent, canActivate: [ roleGuard(['admin']) ] },
    { path: 'unauthorized', loadComponent: () => import('./core/components/unauthorized/unauthorized').then(m => m.UnauthorizedComponent) },
    { path: '**', redirectTo: '' }
];
