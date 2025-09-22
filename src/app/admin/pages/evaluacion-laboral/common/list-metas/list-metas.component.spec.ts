import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMetasComponent } from './list-metas.component';

describe('ListMetasComponent', () => {
  let component: ListMetasComponent;
  let fixture: ComponentFixture<ListMetasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListMetasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListMetasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
