import { TestBed } from '@angular/core/testing';

import { SpaceListService } from './space-list.service';

describe('SpaceListService', () => {
  let service: SpaceListService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpaceListService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
