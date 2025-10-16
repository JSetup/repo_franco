// src/app/core/auth.interceptor.ts
import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpErrorResponse,
  HttpRequest,
  HttpHandlerFn
} from '@angular/common/http';
import { catchError, EMPTY, throwError } from 'rxjs';
// import { AuthService } from './auth.service';
// import { SessionDialogService } from './session-dialog.service';
import { AuthService } from '../services/auth.service';
import { SessionDialogService } from '../services/session-dialog.service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const auth = inject(AuthService);
  const platformId = inject(PLATFORM_ID);
  const router = inject(Router);
  // const dialog = inject(SessionDialogService);

  const messageService = inject(MessageService);

  if (isPlatformBrowser(platformId)) {
    const token = auth.getToken();
    console.log('Auth Interceptor - Retrieved Token:', token);

    if (token) {        
      // const isExpired = auth.isTokenCookieExpired();
      // // console.log('Token expired:', isExpired);
      // if (isExpired) {
      //   // Aquí podrías iniciar el flujo de re-autenticación, por ejemplo, mostrando un diálogo
      //   // dialog.abrirDialogo();

      //   console.warn('Token has expired. Initiating re-authentication flow.');  
      //   return EMPTY;
      // }
        
      const cloned = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      });
      
      return next(cloned).pipe(
        catchError((err: HttpErrorResponse) => {
          console.log('HTTP Error Status:', err.status);
          
          if ([401, 419, 440].includes(err.status)) {
            console.info('Request failed with status', err.status, 'initiating re-authentication flow.');
            // auth.logout();
            auth.logout(false);

          }

          if (err.status === 429) {
            messageService.clear();
            messageService.add({severity: 'warn', summary: 'Atención', detail: 'Muchos intentos realizados. Por favor, inténtalo más tarde.'});
          }

          return throwError(() => err);
        })
      );
    }
  }

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      console.log('222 -> HTTP Error Status:', err.status);

      if ([401, 419, 440].includes(err.status)) {
        console.warn('SSR - > Request failed with status', err.status, 'initiating re-authentication flow.');
      }

      return throwError(() => err);
    })
  );
};
