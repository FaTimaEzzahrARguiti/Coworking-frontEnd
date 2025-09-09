import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpaceListComponent } from './space-list.component';

describe('SpaceListComponent', () => {
  let component: SpaceListComponent;
  let fixture: ComponentFixture<SpaceListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpaceListComponent]
    });
    fixture = TestBed.createComponent(SpaceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
