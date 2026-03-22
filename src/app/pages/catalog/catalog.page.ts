import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import {
  IonContent, IonSearchbar, IonSkeletonText,
  IonBadge, ToastController
} from '@ionic/angular/standalone';
import { ProductsService, Product } from '../../services/products';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.page.html',
  styleUrls: ['./catalog.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonSearchbar, IonSkeletonText, IonBadge
  ]
})
export class CatalogPage implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = 'todas';
  searchQuery: string = '';
  isLoading: boolean = true;
  cartCount: number = 0;

  constructor(
    private productsService: ProductsService,
    private cartService: CartService,
    private router: Router,
    private route: ActivatedRoute,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.cartService.cart$.subscribe(items => {
      this.cartCount = items.reduce((c, i) => c + i.quantity, 0);
    });
  }

  loadProducts() {
    this.isLoading = true;
    this.productsService.getAllProducts().subscribe({
      next: (products) => {
        this.allProducts = products;
        this.filteredProducts = products;
        this.categories = ['todas', ...new Set(products.map(p => p.category))];
        this.isLoading = false;

        // Leer categoría desde queryParams
        this.route.queryParams.subscribe(params => {
          if (params['category']) {
            this.filterByCategory(params['category']);
          }
        });
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    this.applyFilters();
  }

  onSearch(event: any) {
    this.searchQuery = event.target.value || '';
    this.applyFilters();
  }

  applyFilters() {
    let result = this.allProducts;
    if (this.selectedCategory !== 'todas') {
      result = result.filter(p => p.category === this.selectedCategory);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    this.filteredProducts = result;
  }

  goToProduct(id: number) {
    this.router.navigate(['/product-detail', id]);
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

  goToHome() { this.router.navigate(['/home']); }
  goToCart() { this.router.navigate(['/cart']); }
  goToProfile() { this.router.navigate(['/profile']); }
}