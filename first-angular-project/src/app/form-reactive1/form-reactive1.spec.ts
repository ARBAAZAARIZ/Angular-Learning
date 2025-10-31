import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormReactive1 } from './form-reactive1';

describe('FormReactive1', () => {
  let component: FormReactive1;
  let fixture: ComponentFixture<FormReactive1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormReactive1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormReactive1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
