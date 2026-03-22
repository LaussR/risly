import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent, IonSkeletonText, ToastController
} from '@ionic/angular/standalone';
import { ProductsService, Product } from '../../services/products';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonSkeletonText
  ]
})
export class ProductDetailPage implements OnInit {
  product: Product | null = null;
  isLoading: boolean = true;
  quantity: number = 1;
  cartCount: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productsService: ProductsService,
    private cartService: CartService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct(id);
    this.cartService.cart$.subscribe(items => {
      this.cartCount = items.reduce((c, i) => c + i.quantity, 0);
    });
  }

  loadProduct(id: number) {
    this.isLoading = true;
    this.productsService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) this.quantity--;
  }

  async addToCart() {
    if (!this.product) return;
    for (let i = 0; i < this.quantity; i++) {
      this.cartService.addToCart(this.product);
    }
    const toast = await this.toastCtrl.create({
      message: `¡${this.quantity} producto(s) añadido(s) al carrito!`,
      duration: 1500,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
  }

  goBack() { this.router.navigate(['/catalog']); }
  goToCart() { this.router.navigate(['/cart']); }
}