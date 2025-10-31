import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiConsumingEx1 } from './api-consuming-ex1';

describe('ApiConsumingEx1', () => {
  let component: ApiConsumingEx1;
  let fixture: ComponentFixture<ApiConsumingEx1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiConsumingEx1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiConsumingEx1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
