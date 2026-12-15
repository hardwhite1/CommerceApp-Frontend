
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/services/auth.service';
import { CartsServiceService } from 'src/app/services/carts-service.service';

@Component({
  selector: 'app-welcome-page',
  templateUrl: './welcome-page.component.html',
  styleUrls: ['./welcome-page.component.css']
})
export class WelcomePageComponent implements OnInit {
  cartItemCount = 0;
  cartId: number | null = null;
  isAuthenticated = false;
  userEmail: string | null = null;

  constructor(
    private cartsService: CartsServiceService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
    this.userEmail = this.authService.getCurrentUserEmail();

    if (this.isAuthenticated) {
      this.cartsService.getMyCart().subscribe({
        next: cart => {
          if (!this.isAuthenticated) {
            return;
          }

          this.cartId = cart.id;
          this.cartItemCount = cart.cartItems?.reduce(
            (total, item) => total + item.quantity,
            0
          ) ?? 0;
        },
        error: (error) => {
          console.error('Unable to retrieve cart:', error);
        }
      });
    }
  }

  logOut(): void {
    this.authService.logOut();
    this.isAuthenticated = false;
    this.userEmail = null;
    this.cartId = null;
    this.cartItemCount = 0;
  }
}
