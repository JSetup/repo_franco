import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ResetPasswordComponent } from './pages/reset-password/reset-password.component';

export const AUTH_ROUTES: Routes = [
    { 
        path: 'login', 
        component: LoginComponent 
    },
    {
        path: 'reset-password',
        component: ResetPasswordComponent
    },
    // {
    //     path: 'reset-password/:token', // flujo estándar con token
    //     component: ResetPasswordComponent
    // },
];
