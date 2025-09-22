import { Routes } from '@angular/router';
import { HistorialComponent } from './historial/historial.component';
import { RegistroComponent } from './registro/registro.component';
export const EVALUACION_LABORAL_ROUTES: Routes = [
    {
        path: 'historial',
        component: HistorialComponent
    },
    {
        path: 'registro',
        component: RegistroComponent
    },
    { 
        path: '', 
        redirectTo: 'historial',
        pathMatch: 'full' 
    }
];