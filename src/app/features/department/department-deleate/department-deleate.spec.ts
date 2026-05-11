import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentDeleate } from './department-deleate';

describe('DepartmentDeleate', () => {
  let component: DepartmentDeleate;
  let fixture: ComponentFixture<DepartmentDeleate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentDeleate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentDeleate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
