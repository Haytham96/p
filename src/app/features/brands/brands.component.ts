import { Component, inject, OnInit } from '@angular/core';
import { BrandsService } from './services/brands.service';
import { Observable } from 'rxjs';
import { Brand } from './models/brand.interface';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);

  BrandsLest: Brand[] = [];

  ngOnInit(): void {
    this.getAllBrands();
  }
  getAllBrands(): void {
    this.brandsService.getBrand().subscribe({
      next: (res) => {
        console.log(res.data);
        this.BrandsLest = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
