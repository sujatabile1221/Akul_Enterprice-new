import { Component } from '@angular/core';
import { Navbar } from "../../components/common/navbar/navbar";
import { Footer } from "../../components/common/footer/footer";
import { Banner } from "../../components/common/banner/banner";
import { GalleryProduct } from "../../components/common/gallery-product/gallery-product";

@Component({
  selector: 'app-gallery',
  imports: [Navbar, Footer, Banner, GalleryProduct],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {

  galleryData = [
  {
    image: 'assets/g1.png',
    title: 'Premium Turmeric'
  },
  {
    image: 'assets/g1.png',
    title: 'Bamboo Towels'
  },
  {
    image: 'assets/g2.png',
    title: 'Fresh Pomegranate'
  },
  {
    image: 'assets/g3.png',
    title: 'Turmeric Fingers'
  },
  {
    image: 'assets/g4.png',
    title: 'Soft Cotton Towels'
  },
  {
    image: 'assets/g5.png',
    title: 'Organic Turmeric'
  }
];


}
