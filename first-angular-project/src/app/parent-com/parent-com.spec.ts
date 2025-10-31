import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentCom } from './parent-com';

describe('ParentCom', () => {
  let component: ParentCom;
  let fixture: ComponentFixture<ParentCom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentCom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParentCom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
