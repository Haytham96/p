import { Component, inject, Input } from '@angular/core';
import { Product } from '../../../features/home/models/product.interface';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../features/cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input({ required: true }) product: Product = {} as Product;

  private readonly toastrService = inject(ToastrService);

  private readonly cartService = inject(CartService);
  private readonly cookieService = inject(CookieService);
  private readonly router = inject(Router);

  addProductItemToCard(id: string): void {
    if (this.cookieService.check('token')) {
      this.cartService.addProductToCart(id).subscribe({
        next: (res) => {
          console.log(res);
          if (res.status === 'success') {
            this.toastrService.success(res.message, 'FreshCart');
            this.cartService.countNmber.set(res.numOfCartItems);

            console.log(this.cartService.countNmber);
          }
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.router.navigateByUrl('/login');
    }
  }
}
