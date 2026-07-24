import { TestBed } from '@angular/core/testing';

import { VehiclesInOutService } from './vehicles-in-out.service';

describe('VehiclesInOutService', () => {
  let service: VehiclesInOutService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VehiclesInOutService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
