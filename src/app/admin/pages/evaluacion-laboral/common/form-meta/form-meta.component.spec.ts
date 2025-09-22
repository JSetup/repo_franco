import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMetaComponent } from './form-meta.component';

describe('FormMetaComponent', () => {
  let component: FormMetaComponent;
  let fixture: ComponentFixture<FormMetaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMetaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormMetaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
