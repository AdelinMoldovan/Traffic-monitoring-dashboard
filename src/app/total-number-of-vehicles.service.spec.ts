import { TestBed } from '@angular/core/testing';

import { TotalNumberOfVehiclesService } from './total-number-of-vehicles.service';

describe('TotalNumberOfVehiclesService', () => {
  let service: TotalNumberOfVehiclesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TotalNumberOfVehiclesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
