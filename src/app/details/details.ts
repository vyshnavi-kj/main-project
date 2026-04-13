import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api-service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-details',
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {

  product: any;
  id: number =0;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];

    this.apiService.getproductdetailsbyId(this.id).subscribe((data: any) => {
      this.product = data;
      this.cdr.detectChanges();
      
    });
  }
}