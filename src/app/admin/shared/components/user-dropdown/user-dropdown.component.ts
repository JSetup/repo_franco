import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DropdownItemComponent } from '../ui/dropdown-item/dropdown-item.component';
import { DropdownComponent } from '../ui/dropdown/dropdown.component';
import { Router, RouterModule } from '@angular/router';
import { SafeHtmlPipe } from '../../../pipe/safe-html.pipe';
import { AuthService } from '../../../../auth/services/auth.service';

@Component({
  selector: 'app-user-dropdown',
  imports: [
    CommonModule,
    RouterModule,
    DropdownComponent,
    DropdownItemComponent,
    SafeHtmlPipe
  ],
  templateUrl: './user-dropdown.component.html',
  styleUrl: './user-dropdown.component.scss'
})
export class UserDropdownComponent {
  isOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  closeDropdown() {
    this.isOpen = false;
  }

  logout(): void {
    this.authService.logout(true); 
    
    // this.router.navigate(['/auth/login']);
  }
}
