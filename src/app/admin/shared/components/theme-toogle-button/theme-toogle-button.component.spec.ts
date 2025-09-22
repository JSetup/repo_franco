import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeToogleButtonComponent } from './theme-toogle-button.component';

describe('ThemeToogleButtonComponent', () => {
  let component: ThemeToogleButtonComponent;
  let fixture: ComponentFixture<ThemeToogleButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeToogleButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThemeToogleButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
