import { AfterViewInit, Component, ElementRef, OnDestroy, Renderer2, ViewChild } from '@angular/core';
import { SidebarService } from '../../services/sidebar.service';
import { CommonModule } from '@angular/common';
import { ThemeToogleButtonComponent } from '../../shared/components/theme-toogle-button/theme-toogle-button.component';
import { UserDropdownComponent } from '../../shared/components/user-dropdown/user-dropdown.component';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    ThemeToogleButtonComponent,
    UserDropdownComponent
  ],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss'
})
export class AppHeaderComponent implements OnDestroy, AfterViewInit {

  isApplicationMenuOpen = false;
  readonly isMobileOpen$;

  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  private unlistenFn?: () => void;

  constructor(public sidebarService: SidebarService, private renderer: Renderer2) {
    this.isMobileOpen$ = this.sidebarService.isMobileOpen$;
  }

  handleToggle() {
    if (window.innerWidth >= 1280) {
      this.sidebarService.toggleExpanded();
    } else {
      this.sidebarService.toggleMobileOpen();
    }
  }

  toggleApplicationMenu() {
    this.isApplicationMenuOpen = !this.isApplicationMenuOpen;
  }

  ngAfterViewInit() {
    // document.addEventListener('keydown', this.handleKeyDown);
    this.unlistenFn = this.renderer.listen('document', 'keydown', this.handleKeyDown);
  }

  ngOnDestroy() {
    // document.removeEventListener('keydown', this.handleKeyDown);
    this.unlistenFn?.();
  }

  handleKeyDown = (event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
      event.preventDefault();
      this.searchInput?.nativeElement.focus();
    }
  };
}
