import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildCom } from './child-com';

describe('ChildCom', () => {
  let component: ChildCom;
  let fixture: ComponentFixture<ChildCom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildCom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildCom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
