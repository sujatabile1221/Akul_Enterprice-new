import { CommonModule } from '@angular/common';
import { Component,Input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-banner',
  imports: [CommonModule,RouterModule],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class Banner {

  @Input() bgImage!: string;
  @Input() title!: string;
  @Input() breadcrumb!: string;

  constructor(private router:Router){}

  backClick(){
     this.router.navigate(['/home'])
  }
  

}
