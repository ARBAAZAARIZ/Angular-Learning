import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTemplateDriven1 } from './form-template-driven1';

describe('FormTemplateDriven1', () => {
  let component: FormTemplateDriven1;
  let fixture: ComponentFixture<FormTemplateDriven1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTemplateDriven1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormTemplateDriven1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
