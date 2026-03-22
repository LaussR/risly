import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButton, IonCard, IonCardContent, IonCardHeader,
  IonCardTitle, IonCardSubtitle, IonBadge, IonSearchbar,
  IonSkeletonText, ToastController
} from '@ionic/angular/standalone';
import { ProductsService, Product } from '../services/products';
import { CartService } from '../services/cart';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButton, IonCard, IonCardContent, IonCardHeader,
    IonCardTitle, IonCardSubtitle, IonBadge, IonSearchbar,
    IonSkeletonText
  ]
})
export class HomePage implements OnInit {
  featuredProducts: Product[] = [];
  isLoading: boolean = true;
  userName: string = '';
  cartCount: number = 0;

  categories = [
  { name: 'Shampoo', icon: '🧴', color: '#4A5240' },
  { name: 'Acondicionador', icon: '💆', color: '#5c6452' },
  { name: 'Cremas', icon: '🫙', color: '#C8963E' },
  { name: 'Aceites', icon: '✨', color: '#2d3326' },
];

  constructor(
    private productsService: ProductsService,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    this.userName = user ? user.name.split(' ')[0] : 'Usuaria';
    this.loadFeaturedProducts();
    this.cartService.cart$.subscribe(items => {
      this.cartCount = items.reduce((c, i) => c + i.quantity, 0);
    });
  }

  loadFeaturedProducts() {
    this.isLoading = true;
    this.productsService.getAllProducts().subscribe({
      next: (products) => {
        this.featuredProducts = products.slice(0, 6);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  goToProduct(id: number) {
    this.router.navigate(['/product-detail', id]);
  }

  goToCatalog(category?: string) {
  if (category) {
    this.router.navigate(['/catalog'], { queryParams: { category } });
  } else {
    this.router.navigate(['/catalog']);
  }
}

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  async addToCart(product: Product, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product);
    const toast = await this.toastCtrl.create({
      message: '¡Producto añadido al carrito!',
      duration: 1500,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
  }
}