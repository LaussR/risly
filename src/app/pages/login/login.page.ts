import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonButton, IonInput,
  IonItem, IonLabel, ToastController
} from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonButton, IonInput,
    IonItem, IonLabel
  ]
})
export class LoginPage implements OnInit, OnDestroy {
  email: string = '';
  password: string = '';
  currentImageIndex: number = 0;
  private interval: any;

  images: string[] = [
  'https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?w=800&h=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1616104130421-6eccff73df1d?w=800&h=1200&fit=crop&q=80',
  'https://plus.unsplash.com/premium_photo-1692340972681-cbafc43a248f?w=800&h=1200&fit=crop&q=80',
  'https://plus.unsplash.com/premium_photo-1692340973754-224eecd37905?w=800&h=1200&fit=crop&q=80',
  'https://plus.unsplash.com/premium_photo-1685125885173-7cdb4dfe3a60?w=800&h=1200&fit=crop&q=80',
];
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.interval = setInterval(() => {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
    }, 3500);
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }

  async login() {
    if (!this.email || !this.password) {
      await this.showToast('Por favor completa todos los campos', 'warning');
      return;
    }
    const success = this.authService.login(this.email, this.password);
    if (success) {
      this.router.navigate(['/home']);
    } else {
      await this.showToast('Correo o contraseña incorrectos', 'danger');
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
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