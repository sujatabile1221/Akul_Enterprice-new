import { Component } from '@angular/core';
import { IndusrtiesServe } from '../../components/home/industries/indusrties-serve/indusrties-serve';
import { Navbar } from "../../components/common/navbar/navbar";
import { Footer } from "../../components/common/footer/footer";
import { HeroSection } from "../../components/hero-section/hero-section";
import { Export } from "../../components/export/export";
import { Portfolio } from "../../components/portfolio/portfolio";
import { Discover } from "../../components/discover/discover";
import { Map } from "../../components/map/map";

@Component({
  selector: 'app-home',
  imports: [IndusrtiesServe, Navbar, Footer, HeroSection, Export, Portfolio, Discover, Map],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
