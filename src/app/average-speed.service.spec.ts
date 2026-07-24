import { TestBed } from '@angular/core/testing';

import { AverageSpeedService } from './average-speed.service';

describe('AverageSpeedService', () => {
  let service: AverageSpeedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AverageSpeedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
