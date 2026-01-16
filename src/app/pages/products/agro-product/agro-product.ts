import { Component } from '@angular/core';
import { Navbar } from "../../../components/common/navbar/navbar";
import { Footer } from "../../../components/common/footer/footer";
import { PBanner } from "../../../components/common/p-banner/p-banner";
import { Banner } from "../../../components/common/banner/banner";
import { InfoSection } from "../../../components/common/info-section/info-section";
import { ProductCard } from "../../../components/common/product-card/product-card";

@Component({
  selector: 'app-agro-product',
  imports: [Navbar, Footer, PBanner, Banner, InfoSection, ProductCard],
  templateUrl: './agro-product.html',
  styleUrl: './agro-product.css',
})
export class AgroProduct {
variantsData = [
  {
    image: 'assets/images/icons/4.png',
    name: 'Pomegranates',
    description:
      'Varieties: Bhagwa & GaneshRenowned for their deep red colour, long shelf life, and soft seeds, these pomegranates are carefully cultivated in Maharashtra’s fertile interiors and graded for export excellence',
    tags: 'Bhagwa • Ganesh • Export Grade'
  },
  {
    image: 'assets/images/icons/6.png',
    name: 'Alphonso Mangoes',
    description:
    'Varieties: Devgad & RatnagiriKnown as the King of Fruits, Alphonso mangoes are globally admired for their natural sweetness, golden flesh, and rich flavour.',
       tags: 'Devgad • Ratnagiri • Premium'
  },
  {
    image: 'assets/images/icons/3.png',
    name: 'Grapes',
    description:
      'Regions: Nashik & SangliVineyards in these regions are famous for producing crisp, firm, and sweet grapes. They are export-graded for both fresh consumption and wine-making.',
    tags: 'Nashik • Sangli • Premium'
  },
  {
    image: 'assets/onion.png',
    name: 'Onions',
    description:
      'Type: GarvaLifespan: 5 monthsPart of our export vegetable range, fresh red onions are hand-sorted and packed to meet international standards for bulk supply.',
    tags: 'Staple • Fresh • Reliable'
  },
  {
    image: 'assets/images/icons/1.png',
    name: 'Drumsticks',
    description:
      'A nutrient-rich Indian staple, drumsticks are valued for their health benefits and unique flavour. Carefully packed to preserve natural freshness for global export.',
    tags: 'Nutritious • Fresh • Natural'
  },
  {
    image: 'assets/images/icons/5.png',
    name: 'Green Chilies',
    description:
     'Our fresh green chilies retain natural heat, aroma, and vibrant colour. They are an essential part of Indian cuisine and exported in bulk with quality assurance.',
    tags: 'Hot • Fresh • Flavorful'
  }
];

}
