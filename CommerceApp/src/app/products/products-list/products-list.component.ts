import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { CartItems } from 'src/app/models/cart-items.model';
import { Products } from 'src/app/models/products.model';
import { CartsServiceService } from 'src/app/services/carts-service.service';
import { ProductsServiceService } from 'src/app/services/products-service.service';


@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css']
})
export class ProductsListComponent implements OnInit {

  products: Products[] = [];
  cartItems: CartItems[] = [];


  constructor(
    private productsService: ProductsServiceService,
    private cartsService: CartsServiceService
  ) { }

  get cartQuantity(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  ngOnInit(): void {

    // Retrieve the authenticated user's cart
    this.cartsService.getMyCart().subscribe({
      next: cart => {
        this.cartItems = cart.cartItems ?? [];
      },
      error: err => {
        console.error('Unable to retrieve cart:', err);
      }
    });

    // Retrieve products
    this.productsService.getAllProducts().subscribe({
      next: records => {
        this.products = records;
      },
      error: err => {
        console.error('Unable to retrieve products:', err);
      }
    });
  }

}
