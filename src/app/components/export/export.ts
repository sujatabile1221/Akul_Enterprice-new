import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-export',
  imports: [],
  templateUrl: './export.html',
  styleUrl: './export.css',
})
export class Export {

  constructor(private router:Router){}

  getClick(){
    this.router.navigate(['/agro'])
  }
  

}
