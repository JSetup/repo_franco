import { Routes } from '@angular/router';
import { RolesComponent } from './roles/roles.component';
import { UsuariosComponent } from './usuarios/usuarios.component';

export const CONFIGURACION_ROUTES: Routes = [
    {
        path: 'roles',
        component: RolesComponent,
    },
    {
        path: 'usuarios',
        component: UsuariosComponent
    },
    { 
        path: '', 
        redirectTo: 'roles',
        pathMatch: 'full' 
    }
];
