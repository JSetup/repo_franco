import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { FilterMatchMode } from 'primeng/api';
import { provideHttpClient } from '@angular/common/http';
// import { MyPreset } from '../mypreset';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes), 
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
        providePrimeNG({ 
            theme: {
              // preset: MyPreset
              preset: Aura,
              options: {
                darkModeSelector: '.my-app-dark',
                cssLayer: {
                  name: 'primeng',
                  order: 'theme, base, primeng'
                }
              },
            },
            ripple: true,
            zIndex: {
              modal: 1100,    // dialog, sidebar
              overlay: 1000,  // dropdown, overlaypanel
              menu: 1000,     // overlay menus
              tooltip: 1100   // tooltip
            },
            csp: {
              nonce: 'miappxd'
            },
            filterMatchModeOptions: {
              text: [FilterMatchMode.STARTS_WITH, FilterMatchMode.CONTAINS, FilterMatchMode.NOT_CONTAINS, FilterMatchMode.ENDS_WITH, FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS],
              numeric: [FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS, FilterMatchMode.LESS_THAN, FilterMatchMode.LESS_THAN_OR_EQUAL_TO, FilterMatchMode.GREATER_THAN, FilterMatchMode.GREATER_THAN_OR_EQUAL_TO],
              date: [FilterMatchMode.DATE_IS, FilterMatchMode.DATE_IS_NOT, FilterMatchMode.DATE_BEFORE, FilterMatchMode.DATE_AFTER]
            },
            translation: {
              accept: 'Aceptar_x',
              reject: 'Cancelar_x',
              //translations
            }
        })
  ]
};
