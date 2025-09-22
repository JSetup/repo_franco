import { Inject, Injectable, Renderer2 } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from './storage.service';
import { DOCUMENT } from '@angular/common';

type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private themeSubject = new BehaviorSubject<Theme>('light');
  theme$ = this.themeSubject.asObservable();

  constructor(private storage: StorageService, @Inject(DOCUMENT) private document: Document) {
    // const savedTheme = (localStorage.getItem('theme') as Theme) || 'light';
    const savedTheme = (this.storage.get('theme') as Theme) || 'light';

    this.setTheme(savedTheme);
  }

  toggleTheme() {
    const newTheme = this.themeSubject.value === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  setTheme(theme: Theme) {

    const docEl = this.document?.documentElement;
    if (!docEl) return;

    this.themeSubject.next(theme);
    // localStorage.setItem('theme', theme);
    this.storage.set('theme', theme);
    
    if (theme === 'dark') {
      // document.documentElement.classList.add('dark');
      docEl.classList.add('my-app-dark');
      // document.body.classList.add('dark:bg-gray-900');
      this.document.body.classList.add('dark:bg-gray-900');

    } else {
      // document.documentElement.classList.remove('dark');
      docEl.classList.remove('my-app-dark');
      // document.body.classList.remove('dark:bg-gray-900');
      this.document.body.classList.remove('dark:bg-gray-900');

    }
  }

}
