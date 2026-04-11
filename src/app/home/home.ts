import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Carousel } from '../carousel/carousel';
import { Accordian } from '../accordian/accordian';
import { AboutComponent } from '../about/about';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Carousel, Accordian, AboutComponent, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {}