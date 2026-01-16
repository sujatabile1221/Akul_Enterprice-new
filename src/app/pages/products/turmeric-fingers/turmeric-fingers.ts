import { Component,Input } from '@angular/core';
import { Navbar } from "../../../components/common/navbar/navbar";
import { Footer } from "../../../components/common/footer/footer";
import { PBanner } from "../../../components/common/p-banner/p-banner";
import { Banner } from "../../../components/common/banner/banner";
import { Map } from "../../../components/map/map";
import { InfoSection } from "../../../components/common/info-section/info-section";
import { ProductCard } from "../../../components/common/product-card/product-card";


@Component({
  selector: 'app-turmeric-fingers',
  imports: [Navbar, Footer, PBanner, Banner, Map, InfoSection, ProductCard],
  templateUrl: './turmeric-fingers.html',
  styleUrl: './turmeric-fingers.css',
})
export class TurmericFingers {
variantsData = [
  {
    image: 'assets/g1.png',
    name: 'Salem Turmeric',
    description:
      'Renowned for its vibrant golden color and high curcumin content.',
    tags: 'Culinary • Food Blends • Wellness'
  },
  {
    image: 'assets/g7.png',
    name: 'Nizam Turmeric',
    description:
      'Deep yellow-orange, fine texture widely used in industries.',
    tags: 'Cosmetics • Pharma • Culinary'
  },
  {
    image: 'assets/g8.png',
    name: 'Rich in Curcumin (2.5 – 4%)',
    description:
      'Premium medicinal grade turmeric with antioxidant properties.',
    tags: 'Pharma • Supplements • Wellness'
  },
  {
    image: 'assets/g9.png',
    name: 'Bulb Turmeric',
    description:
      'Unique variety known for rich color and medicinal benefits.',
    tags: 'Wellness • Food Blends • Supplements'
  }
];

  
}
