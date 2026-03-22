import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, ToastController, AlertController
} from '@ionic/angular/standalone';
import { CartService, CartItem } from '../../services/cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent
  ]
})
export class CartPage implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  increaseQuantity(productId: number) {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId: number) {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item && item.quantity > 1) {
      this.cartService.updateQuantity(productId, item.quantity - 1);
    }
  }

  async removeItem(productId: number) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar producto',
      message: '¿Estás segura de que deseas eliminar este producto?',
      cssClass: 'custom-alert',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.cartService.removeFromCart(productId);
          }
        }
      ]
    });
    await alert.present();
  }

  async clearCart() {
    const alert = await this.alertCtrl.create({
      header: 'Vaciar carrito',
      message: '¿Estás segura de que deseas vaciar el carrito?',
      cssClass: 'custom-alert',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Vaciar',
          handler: () => {
            this.cartService.clearCart();
          }
        }
      ]
    });
    await alert.present();
  }

  goToCheckout() {
    if (this.cartItems.length === 0) return;
    this.router.navigate(['/checkout']);
  }

  goToHome() { this.router.navigate(['/home']); }
  goToCatalog() { this.router.navigate(['/catalog']); }
  goToProfile() { this.router.navigate(['/profile']); }
}