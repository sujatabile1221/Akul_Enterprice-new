import { Component } from '@angular/core';
import { AllGallary } from "../../../components/common/all-gallary/all-gallary";

@Component({
  selector: 'app-turmeric',
  imports: [AllGallary],
  templateUrl: './turmeric.html',
  styleUrl: './turmeric.css',
})
export class Turmeric {

   turmericImages = [
    'assets/g1.png',
    'assets/g1.png',
    'assets/g2.png',
    'assets/g3.png',
    'assets/g5.png',
  ];

}
