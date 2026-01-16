import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {

  constructor(private router:Router){}

  getClick(){
    this.router.navigate(['/contact'])
  }

  getData(){
    this.router.navigate(['/agro'])
  }

}
