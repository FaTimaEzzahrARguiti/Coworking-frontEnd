import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddSpaceComponent } from './add-space.component';

describe('AddSpaceComponent', () => {
  let component: AddSpaceComponent;
  let fixture: ComponentFixture<AddSpaceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddSpaceComponent]
    });
    fixture = TestBed.createComponent(AddSpaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
