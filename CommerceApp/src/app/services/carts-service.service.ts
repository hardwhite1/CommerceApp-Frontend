
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

import { CartItems } from '../models/cart-items.model';
import { Carts } from '../models/carts.model';

@Injectable({
  providedIn: 'root'
})
export class CartsServiceService {

  private apiUrl = `${environment.apiUrl}/api/Carts`;

  constructor(private httpClient: HttpClient) {}

  // Retrieve or create the authenticated user's cart
  getMyCart(): Observable<Carts> {
    return this.httpClient.get<Carts>(this.apiUrl);
  }

  // Retrieve a specific cart belonging to the authenticated user
  getCartById(cartId: number): Observable<Carts> {
    return this.httpClient.get<Carts>(
      `${this.apiUrl}/${cartId}`
    );
  }

  // Add a product to the user's cart
  AddItemsToCart(
    cartId: number,
    productId: number,
    quantity: number
  ): Observable<Carts> {
    return this.httpClient.post<Carts>(
      `${this.apiUrl}/${cartId}/items`,
      { productId, quantity }
    );
  }

  // Update product quantity
  UpdateCart(
    cartId: number,
    productId: number,
    quantity: number
  ): Observable<Carts> {
    return this.httpClient.put<Carts>(
      `${this.apiUrl}/${cartId}/items/${productId}`,
      { quantity }
    );
  }

  // Remove a product
  RemoveItemFromCart(
    cartId: number,
    productId: number
  ): Observable<void> {
    return this.httpClient.delete<void>(
      `${this.apiUrl}/${cartId}/items/${productId}`
    );
  }

  // Clear the cart
  ClearCart(cartId: number): Observable<void> {
    return this.httpClient.delete<void>(
      `${this.apiUrl}/${cartId}/items`
    );
  }

  // Retrieve cart items
  getCartItems(cartId: number): Observable<CartItems[]> {
    return this.httpClient.get<CartItems[]>(
      `${this.apiUrl}/${cartId}/items`
    );
  }
}
