import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Contact } from './contact/contact';
import { AboutComponent } from './about/about';
import { Details } from './details/details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: Contact },
  { path: 'product/:id', component: Details } 
];