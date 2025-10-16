import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-session-expired-dialog',
  imports: [ButtonModule],
  templateUrl: `./session-expired-dialog.component.html`,
  styleUrl: './session-expired-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SessionExpiredDialogComponent { 

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig
  ) {}

  onRelogin(): void {
    this.ref.close('relogin');
  }

}
