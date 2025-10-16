import { Routes } from '@angular/router';
import { authGuard } from './admin/admin.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'auth/login',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        loadChildren: () => import('./auth/auth.routes').then(m => m.AUTH_ROUTES)
    },
    {
        path: 'admin',
        loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
        canMatch: [authGuard], 
        canActivate: [authGuard]
        // Aquí aplicaremos un AuthGuard más adelante
    },
    {
        path: '**',
        redirectTo: 'auth/login'
    }
];
