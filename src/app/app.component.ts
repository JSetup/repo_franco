import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { PrimeNG } from 'primeng/config';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ThemeService } from './admin/services/theme.service';
import { StorageService } from './admin/services/storage.service';
import { Toast } from 'primeng/toast';
import { ConfirmDialog, ConfirmDialogModule } from 'primeng/confirmdialog';

type Theme = 'light' | 'dark';


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    ButtonModule,
    DatePickerModule,
    SelectModule,
    InputTextModule,
    TextareaModule,
    Toast,
    ConfirmDialog,
    ConfirmDialogModule
    // CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'eval-laboral-frontend';

  selectedCountry: any;
  private readonly platformId = inject(PLATFORM_ID);

  constructor(private primeng: PrimeNG, private themeService: ThemeService, private storage: StorageService) {
    const savedTheme = (this.storage.get('theme') as Theme) || 'light';

    this.themeService.setTheme(savedTheme);
  }

  ngOnInit(): void {
    this.primeng.ripple.set(true);

    if (isPlatformBrowser(this.platformId)) {
      // const element = document.querySelector('html');

      // let theme = localStorage.getItem('color-schema');
      // if(theme){
      //   if(theme === 'dark'){
      //     element?.classList.add('my-app-dark');
      //   }else{
      //     element?.classList.remove('my-app-dark');
      //   }
      // }
    }
  }

  toggleDarkMode() {
    const element = document.querySelector('html');
    const isDark = element?.classList.contains('my-app-dark');

    console.log(isDark);
    if(isDark){
      localStorage.setItem('color-schema', 'light');
    }else{
      localStorage.setItem('color-schema', 'dark');
    }

    element?.classList.toggle('my-app-dark');
  }
}
