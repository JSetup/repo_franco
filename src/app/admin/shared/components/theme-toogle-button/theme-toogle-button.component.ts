import { Component } from '@angular/core';
import { ThemeService } from '../../../services/theme.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-theme-toogle-button',
  imports: [CommonModule],
  templateUrl: './theme-toogle-button.component.html',
  styleUrl: './theme-toogle-button.component.scss'
})
export class ThemeToogleButtonComponent {

  /**
   *
   */
  theme$
  constructor(private themeService: ThemeService) {
    this.theme$ = this.themeService.theme$;
  }

  toggleTheme(){
    this.themeService.toggleTheme();
  }

}
