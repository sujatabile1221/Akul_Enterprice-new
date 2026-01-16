import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Gallery } from './pages/gallery/gallery';
import { Contact } from './pages/contact/contact';
import { ProductPage } from './pages/products/product-page/product-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';
import { TurmericFingers } from './pages/products/turmeric-fingers/turmeric-fingers';
import { TerryTowels } from './pages/products/terry-towels/terry-towels';
import { AgroProduct } from './pages/products/agro-product/agro-product';
import { Turmeric } from './pages/gallery/turmeric/turmeric';
import { Agro } from './pages/gallery/agro/agro';

export const routes: Routes = [
    {path:'home',component:Home},
   { path: '', redirectTo: 'home', pathMatch: 'full' },
    {path:'about',component:About},
    {path:'gallery',component:Gallery},
    {path:'contact',component:Contact},
    {path:'product',component:ProductPage},
    {path:'turmeric',component:TurmericFingers},
    {path:'turmer',component:Turmeric},
    {path:'agr',component:Agro},
    {path:'terry',component:TerryTowels},
    {path:'agro',component:AgroProduct},
    {path:'**',component:NotFoundPage}
];
