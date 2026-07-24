import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Route } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{
  @Output()toggleSidebarForMe: EventEmitter<any> = new EventEmitter();


  ngOnInit(): void {
    
  }

  togglesSidebar(){
      this.toggleSidebarForMe.emit();
  }
}
