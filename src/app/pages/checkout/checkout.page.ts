import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonItem, IonInput, IonLabel, ToastController
} from '@ionic/angular/standalone';
import { CartService, CartItem } from '../../services/cart';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonItem, IonInput, IonLabel
  ]
})
export class CheckoutPage implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;
  isProcessing: boolean = false;
  orderSuccess: boolean = false;
  orderNumber: string = '';

  // Datos de envío
  fullName: string = '';
  address: string = '';
  city: string = '';
  phone: string = '';

  // Datos de pago
  cardNumber: string = '';
  cardName: string = '';
  cardExpiry: string = '';
  cardCvv: string = '';

  constructor(
    private cartService: CartService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.cartItems = this.cartService.getItems();
    this.total = this.cartService.getTotal();
    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  async processPayment() {
    if (!this.fullName || !this.address || !this.city || !this.phone) {
      await this.showToast('Por favor completa los datos de envío', 'warning');
      return;
    }
    if (!this.cardNumber || !this.cardName || !this.cardExpiry || !this.cardCvv) {
      await this.showToast('Por favor completa los datos de pago', 'warning');
      return;
    }

    this.isProcessing = true;

    // Simulación de pago
    setTimeout(() => {
      this.orderNumber = 'RSL-' + Math.floor(Math.random() * 90000 + 10000);
      this.cartService.clearCart();
      this.isProcessing = false;
      this.orderSuccess = true;
    }, 2500);
  }

  goToHome() {
    this.router.navigate(['/home']);
  }

  goBack() {
    this.router.navigate(['/cart']);
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color,
      position: 'bottom'
    });
    await toast.present();
  }
}