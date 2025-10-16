import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { authGuard } from './admin.guard';

export const ADMIN_ROUTES: Routes = [
    {
        path: '',
        component: AppLayoutComponent,
        canActivateChild: [authGuard], // protege todas las children
        children: [
            {
                path: '', component: HomeComponent, pathMatch: 'full'
            },
            {
                path: 'evaluacion-laboral',
                loadChildren: () =>
                import('./pages/evaluacion-laboral/evaluacion-laboral.routes')
                    .then(m => m.EVALUACION_LABORAL_ROUTES)
            },
            {
                path: 'configuracion',
                loadChildren: () =>
                    import('./pages/configuracion/configuracion.routes')
                        .then(m => m.CONFIGURACION_ROUTES)
            }
        ]
        // redirectTo: 'home',
        // pathMatch: 'full'
    }
    // {
    //     path: '**',
    //     redirectTo: 'home'
    // }
];
