import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/common/navbar/navbar';
import { Footer } from './components/common/footer/footer';
import { Home } from "./pages/home/home";
import { HeroSection } from "./components/hero-section/hero-section";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Home, HeroSection],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Akul-Enterprises');
}
