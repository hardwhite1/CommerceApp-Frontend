import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Products } from 'src/app/models/products.model';
import { ProductsServiceService } from 'src/app/services/products-service.service';
import { CartsServiceService } from 'src/app/services/carts-service.service';
import { finalize, map, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartItems } from 'src/app/models/cart-items.model';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {

  product: Products | null = null;
  cartId: number | null = null;
  quantity: number = 1;
  isAddingToCart = false;
  cartItems: CartItems[] = [];


  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsServiceService,
    private cartsService: CartsServiceService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  get cartQuantityForCurrentProduct(): number {
    const product = this.product;
    if (!product) {
      return 0;
    }

    return this.cartItems
      .filter(item => item.productId === product.id)
      .reduce((total, item) => total + item.quantity, 0);
  }

  get availableStock(): number {
    if (!this.product) {
      return 0;
    }

    return Math.max(0, this.product.stockQuantity - this.cartQuantityForCurrentProduct);
  }

  ngOnInit(): void {

    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    if (!idParam || !Number.isFinite(id) || id <= 0) {
      this.router.navigate(['/products-list']);
      return;
    }

    this.loadCartItems();

    this.productsService.getProductById(id).subscribe({
      next: (data) => {
        this.product = data ?? null;

        if (!this.product) {
          this.snackBar.open('Product not found.', 'Close', {
            duration: 3000,
            horizontalPosition: 'end',
            verticalPosition: 'top'
          });
          this.router.navigate(['/products-list']);
          return;
        }

        this.quantity = Math.min(this.quantity, this.availableStock || 1);
      },
      error: err => {
        console.error(err);
        this.snackBar.open('Unable to load this product right now.', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
        this.router.navigate(['/products-list']);
      },
      complete: () => {
        console.log("Product fetched", this.product);
      }
    });
  }

  loadCartItems(): void {

    this.cartsService.getMyCart().subscribe({
      next: cart => {
        this.cartId = cart.id;
        this.cartItems = cart.cartItems ?? [];

        if (this.product) {
          this.quantity = Math.min(
            this.quantity,
            this.availableStock || 1
          );
        }
      },
      error: err => {
        console.error('Unable to load cart:', err);
      }
    });
  }

  deleteProduct(): void
  {
    if(!this.product)
    {
      return;
    }

    const confirmed = window.confirm(`Are you sure you want to delete ${this.product.name}?`);

    if(!confirmed)
    {
      return;
    }

    this.productsService.deleteProduct(this.product.id).subscribe({
      next: () =>{
        alert('Product deleted successfuly');
        this.router.navigate(['/products-list']);
      },
      error: err =>{
        console.error(err);
      }
    });
  }

  addItemToCart(): void {

    if (!this.product || this.isAddingToCart) {
      return;
    }

    if (this.quantity <= 0 || this.quantity > this.availableStock) {
      return;
    }

    this.isAddingToCart = true;

    this.cartsService.getMyCart().pipe(

      // Save the authenticated user's cart ID
      tap(cart => {
        this.cartId = cart.id;
        this.cartItems = cart.cartItems ?? [];
      }),

      // Add the selected product
      switchMap(cart =>
        this.cartsService.AddItemsToCart(
          cart.id,
          this.product!.id,
          this.quantity
        )
      ),

      // Reset loading state
      finalize(() => {
        this.isAddingToCart = false;
      })

    ).subscribe({

      next: updatedCart => {

        // Update local cart state
        this.cartId = updatedCart.id;
        this.cartItems = updatedCart.cartItems ?? [];

        this.snackBar.open(
          'Product added to cart successfully!',
          'Close',
          { duration: 3000 }
        );

        console.log('Updated cart:', updatedCart);
      },

      error: err => {

        console.error('Unable to add product:', err);

        this.snackBar.open(
          err.error?.message || 'Unable to add product to cart.',
          'Close',
          { duration: 3000 }
        );
      }
    });
  }
}
