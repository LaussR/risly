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
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonButton, IonInput,
    IonItem, IonLabel
  ]
})
export class RegisterPage implements OnInit, OnDestroy {
  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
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

  async register() {
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      await this.showToast('Por favor completa todos los campos', 'warning');
      return;
    }
    if (this.password !== this.confirmPassword) {
      await this.showToast('Las contraseñas no coinciden', 'danger');
      return;
    }
    if (this.password.length < 6) {
      await this.showToast('La contraseña debe tener al menos 6 caracteres', 'warning');
      return;
    }
    const success = this.authService.register(this.name, this.email, this.password);
    if (success) {
      await this.showToast('¡Cuenta creada exitosamente!', 'success');
      this.router.navigate(['/login']);
    } else {
      await this.showToast('Este correo ya está registrado', 'danger');
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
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