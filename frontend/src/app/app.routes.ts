import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { AdminProductsComponent } from './pages/admin-products/admin-products.component';
import { AdminCategoriesComponent } from './pages/admin-categories/admin-categories.component';
import { MyProfileComponent } from './pages/account/my-profile/my-profile.component';
import { AddressBookComponent } from './pages/account/address-book/address-book.component';
import { PaymentOptionsComponent } from './pages/account/payment-options/payment-options.component';
import { AccountDashboardComponent } from './pages/account/account-dashboard/account-dashboard.component';
import { MyCancellationsComponent } from './pages/account/my-cancellations/my-cancellations.component';
import { MyReturnsComponent } from './pages/account/my-returns/my-returns.component';
import { MyOrdersComponent } from './pages/account/my-orders/my-orders.component';
// import { MYWishlistComponent } from './pages/account/wishlist/wishlist.component';
import { WishlistComponent } from './components/wishlist/wishlist.component';
import { CategoryProductsComponent } from './pages/category-products/category-products.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { OrderDetailComponent } from './pages/order-detail/order-detail.component';
import { MyReviewsComponent } from './pages/account/my-reviews/my-reviews.component';
import { AdminOrdersComponent } from './pages/admin-orders/admin-orders.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { UsersComponent } from './pages/users/users.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  {
    path: 'account',
    component: AccountDashboardComponent, // The parent with the sidebar
    children: [
      { path: 'profile', component: MyProfileComponent },
      { path: 'address', component: AddressBookComponent },
      { path: 'payment', component: PaymentOptionsComponent },
      { path: 'orders', component: MyOrdersComponent },
      { path: 'wishlist', component: WishlistComponent }, // Placeholder for wishlist
      { path: 'returns', component: MyReturnsComponent },
      { path: 'reviews', component: MyReviewsComponent },
      { path: 'cancellations', component: MyCancellationsComponent },
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
    ],
  },
  { path: 'wishlist', component: WishlistComponent },
  { path: 'home', component: HomeComponent },
  {
    path: 'category/:slug',
    component: CategoryProductsComponent,
  },
  { path: 'product/:slug', component: ProductDetailComponent },
  { path: 'admin/products', component: AdminProductsComponent },
  { path: 'admin/categories', component: AdminCategoriesComponent },
  { path: 'admin/orders', component: AdminOrdersComponent },
  { path : 'admin/dashboard', component : AdminDashboardComponent},
  { path: 'users', component: UsersComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: '404', component: NotFoundComponent },
  { path: 'orders/:id', component: OrderDetailComponent },
  { path: '**', redirectTo: '404' },
];
