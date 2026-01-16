import { CommonModule } from '@angular/common';
import { Component,Input } from '@angular/core';


@Component({
  selector: 'app-gallery-product',
  imports: [CommonModule],
  templateUrl: './gallery-product.html',
  styleUrl: './gallery-product.css',
  
})
  

export class GalleryProduct {
  @Input() items: any[] = [];

}
