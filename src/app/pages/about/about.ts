import { Component } from '@angular/core';
import { Navbar } from "../../components/common/navbar/navbar";
import { Footer } from "../../components/common/footer/footer";
import { Banner } from "../../components/common/banner/banner";
import { Discover } from "../../components/discover/discover";
import { Export } from "../../components/export/export";

@Component({
  selector: 'app-about',
  imports: [Navbar, Footer, Banner, Discover, Export],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

}
