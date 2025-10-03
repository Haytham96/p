import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { Product } from '../home/models/product.interface';
import { ProductsService } from '../home/services/products.service';
import { NgxPaginationModule } from 'ngx-pagination';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  imports: [CardComponent, NgxPaginationModule, SearchPipe, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly ngxSpinnerService = inject(NgxSpinnerService);
  private readonly toastrService = inject(ToastrService);

  productList: WritableSignal<Product[]> = signal([]);

  text: string = '';

  pageSize!: number;
  p!: number;
  total!: number;

  ngOnInit(): void {
    this.getAllProductData();
  }

  getAllProductData(pageNumber: number = 1): void {
    this.ngxSpinnerService.show();
    this.productsService
      .getAllProducts(pageNumber)

      .subscribe({
        next: (res) => {
          this.productList.set(res.data);

          this.pageSize = res.metadata.limit;
          this.p = res.metadata.currentPage;
          this.total = res.results;
          this.ngxSpinnerService.hide();
        },
        error: (err) => {
          console.log(err);
          this.ngxSpinnerService.hide();
          this.toastrService.error(err.message);
        },
      });
  }
}
