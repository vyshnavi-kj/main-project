import { Component, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './card.html',
  styleUrls: ['./card.css'],
  imports: [RouterLink]
})
export class Card {

  @Input() product:any;

  constructor(private router: Router){}

  viewDetails(id:number){
    this.router.navigate(['/detail', id]);
  }

}