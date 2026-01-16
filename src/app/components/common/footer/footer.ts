import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

  constructor(private router:Router){}

  getClick(){
    this.router.navigate(['/contact'])
  }

  scrollTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}


}
