import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { WelcomePageComponent } from './welcome/welcome-page/welcome-page.component';
import { ProductsFormComponent } from './products/products-form/products-form.component';
import { ProductsListComponent } from './products/products-list/products-list.component';
import { ProductDetailsComponent } from './products/product-details/product-details.component';
import { CartItemsComponent } from './cart/cart-items/cart-items.component';
import { CheckoutComponent } from './cart/checkout/checkout.component';
import { OrdersComponent } from './cart/orders/orders.component';
import { PaymentsComponent } from './payments/payments/payments.component';
import { PasswordResetComponent } from './auth/password-reset/password-reset.component';

const routes: Routes = [
  {
    path: 'login', component: LoginComponent
  },
  {
    path: 'register', component: RegisterComponent
  },
  {
    path: 'password-reset', component: PasswordResetComponent
  },
  {
    path: '', redirectTo: '/welcome', pathMatch: 'full'
  },
  {
    path: 'welcome', component: WelcomePageComponent
  },
  {
    path: 'products-form', component: ProductsFormComponent
  },
  {
    path: 'products-form/:id', component: ProductsFormComponent
  },
  {
    path: 'products-list', component: ProductsListComponent
  },
  {
    path: 'products-details', component: ProductDetailsComponent
  },
  {
    path: 'products-details/:id', component: ProductDetailsComponent
  },
  {
    path: 'cart-items', component: CartItemsComponent
  },
  {
    path: 'checkout', component: CheckoutComponent
  },
  {
    path: 'checkout/:cartId', component: CheckoutComponent
  },
  {
    path: 'my-orders', component: OrdersComponent
  },
  {
    path: 'payments', component: PaymentsComponent
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
