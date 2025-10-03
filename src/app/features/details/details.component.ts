import { finalize } from 'rxjs';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DetailsService } from './services/details.service';
import { Product } from '../home/models/product.interface';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly detailsService = inject(DetailsService);

  productDetails: Product = {} as Product;

  id: string | null = null;

  ngOnInit(): void {
    this.getProductId();
    this.getProductDetails();
  }
  getProductId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlParams) => {
        this.id = urlParams.get('id');
      },
    });
  }

  getProductDetails(): void {
    this.detailsService.getProductDetails(this.id).subscribe({
      next: (res) => {
        console.log(res.data);
        this.productDetails = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
