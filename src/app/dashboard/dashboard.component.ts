import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AverageSpeedService } from '../average-speed.service';
import { TotalNumberOfVehiclesService } from '../total-number-of-vehicles.service';
import { VehiclesInOutService } from '../vehicles-in-out.service';

import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{

  averageSpeed: number | string = 'Loading...';
  numberOfCars: number | string = 'Loading...';;
  numberOfTrucks: number | string = 'Loading...';;
  vehiclesIn: number | string = 'Loading...';;
  vehiclesOut: number | string = 'Loading...';;
  videoUrl: SafeUrl | null = null


  constructor(
    private totalNumberOfVehiclesService: TotalNumberOfVehiclesService,
    private averageSpeedService: AverageSpeedService,
    private vehiclesInOutService: VehiclesInOutService,
    private sanitizer: DomSanitizer
  ) { }

  
 
  ngOnInit(): void {
    this.fetchVehicleCounts();
    this.fetchAverageSpeed();
   // this.fetchVideo();
  }

  fetchVehicleCounts(): void {
    this.totalNumberOfVehiclesService.getVehicleCounts().subscribe(
      data => {
        this.numberOfCars = data.number_of_cars;
        this.numberOfTrucks = data.number_of_trucks;
        this.vehiclesIn = data.vehicles_in;
        this.vehiclesOut = data.vehicles_out;
      },
      error => {
        console.error('Error fetching vehicle data', error);
        this.numberOfCars = 'Error fetching number of cars';
        this.numberOfTrucks = 'Error fetching number of trucks';
        this.vehiclesIn = 'Error fetching vehicles in';
        this.vehiclesOut = 'Error fetching vehicles out';
      }
    );
  }
  fetchAverageSpeed(): void {
    this.averageSpeedService.getAverageSpeed().subscribe(
      data => {
        this.averageSpeed = data.average_speed;
      },
      error => {
        console.error('Error fetching average speed', error);
        this.averageSpeed = 'Error fetching average speed';
      }
    );
  }
  fetchVideo(): void {
    this.vehiclesInOutService.getVideo().subscribe(
      blob => {
        console.log('Video blob received:', blob);
        this.videoUrl = this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(blob));
      },
      error => {
        console.error('Error fetching video', error);
      }
    );
  }
}