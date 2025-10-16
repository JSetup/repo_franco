import { Injectable, inject } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { SessionExpiredDialogComponent } from '../../admin/shared/components/session-expired-dialog/session-expired-dialog.component';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class SessionDialogService {

  private dialogService = inject(DialogService);

  ref: DynamicDialogRef | undefined;
  
  constructor(
    // private dialogService: DialogService
    private authService: AuthService, 
    private router: Router
  ) { }

  abrirDialogo(): void {
    console.log('Opening session expired dialog...');
    // if (this.ref) return;

    this.ref = this.dialogService.open(SessionExpiredDialogComponent, {
      header: 'Sesión expirada',
      width: '400px',
      closable: false,
      dismissableMask: false,
      modal: true,
      data: { message: 'Tu sesión ha expirado. Por favor vuelve a iniciar sesión.' }
    });

    this.ref.onClose.subscribe(result => {
      if (result === 'relogin') {
        this.authService.logout(false);
      }
      this.ref = undefined;
    });
  }

}
