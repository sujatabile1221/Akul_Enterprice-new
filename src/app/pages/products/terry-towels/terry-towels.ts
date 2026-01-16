import { Component } from '@angular/core';
import { Navbar } from "../../../components/common/navbar/navbar";
import { Banner } from "../../../components/common/banner/banner";
import { Footer } from "../../../components/common/footer/footer";


@Component({
  selector: 'app-terry-towels',
  imports: [Navbar, Banner, Footer],
  templateUrl: './terry-towels.html',
  styleUrl: './terry-towels.css',
})
export class TerryTowels {

}
