import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private products: Product[] = [
    {
      id: 1,
      title: 'SheaMoisture Curl & Shine Shampoo',
      price: 45900,
      description: 'Shampoo hidratante con aceite de coco y karité para rizos definidos y brillantes. Libre de sulfatos, parabenos y siliconas.',
      category: 'Shampoo',
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.8, count: 234 }
    },
    {
      id: 2,
      title: 'Cantu Shea Butter Sulfate-Free Shampoo',
      price: 38500,
      description: 'Shampoo sin sulfatos con mantequilla de karité pura. Limpia suavemente sin resecar el cabello rizado y afro.',
      category: 'Shampoo',
      image: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.6, count: 189 }
    },
    {
      id: 3,
      title: 'Aussie Miracle Curls Shampoo',
      price: 32000,
      description: 'Shampoo especial para rizos con extracto de jojoba australiana. Hidrata y define cada rizo desde la raíz.',
      category: 'Shampoo',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.4, count: 156 }
    },
    {
      id: 4,
      title: 'SheaMoisture Manuka Honey Acondicionador',
      price: 52000,
      description: 'Acondicionador intensivo con miel de manuka y aceite de mafura. Restaura la humedad y suaviza los rizos más rebeldes.',
      category: 'Acondicionador',
      image: 'https://images.unsplash.com/photo-1631390173954-be7f617a65b0?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.9, count: 312 }
    },
    {
      id: 5,
      title: 'Cantu Leave-In Conditioning Cream',
      price: 41000,
      description: 'Crema acondicionadora sin enjuague con karité puro. Ideal para desenredar y definir rizos tipo 3 y 4.',
      category: 'Acondicionador',
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.7, count: 278 }
    },
    {
      id: 6,
      title: 'Garnier Fructis Curl Nourish Acondicionador',
      price: 28000,
      description: 'Acondicionador nutritivo con aceite de coco para rizos suaves y definidos. Fórmula sin parabenos.',
      category: 'Acondicionador',
      image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.3, count: 145 }
    },
    {
      id: 7,
      title: 'Eco Style Curl & Wave Gel',
      price: 35000,
      description: 'Gel definidor de rizos con aloe vera y aceite de oliva. Proporciona definición y control sin pegajosidad.',
      category: 'Cremas',
      image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.5, count: 198 }
    },
    {
      id: 8,
      title: 'Shea Moisture Curl Enhancing Smoothie',
      price: 58000,
      description: 'Crema definidora con leche de coco y hibisco. Define y da forma a los rizos con hidratación duradera de 72 horas.',
      category: 'Cremas',
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.8, count: 367 }
    },
    {
      id: 9,
      title: 'Cantu Curl Activator Cream',
      price: 39000,
      description: 'Crema activadora de rizos con karité y aceites naturales. Activa los rizos naturales aportando definición y brillo.',
      category: 'Cremas',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.6, count: 223 }
    },
    {
      id: 10,
      title: 'Aceite de Argán Puro OGX',
      price: 62000,
      description: 'Aceite de argán marroquí puro para cabello rizado. Sella la humedad, reduce el frizz y aporta brillo intenso.',
      category: 'Aceites',
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.9, count: 445 }
    },
    {
      id: 11,
      title: 'Aceite de Ricino Negro Jamaicano Sunny Isle',
      price: 55000,
      description: 'Aceite de ricino negro jamaicano para estimular el crecimiento y fortalecer el cabello rizado y afro.',
      category: 'Aceites',
      image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.7, count: 334 }
    },
    {
      id: 12,
      title: 'Aceite de Coco Virgen Palmer\'s',
      price: 42000,
      description: 'Aceite de coco virgen 100% natural para hidratar y nutrir profundamente el cabello rizado desde la raíz.',
      category: 'Aceites',
      image: 'https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?w=400&h=400&fit=crop&q=80',
      rating: { rate: 4.5, count: 267 }
    },
  ];

  getAllProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Observable<Product> {
    const product = this.products.find(p => p.id === id)!;
    return of(product);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return of(this.products.filter(p => p.category === category));
  }

  getCategories(): Observable<string[]> {
    const cats = [...new Set(this.products.map(p => p.category))];
    return of(cats);
  }

  searchProducts(query: string): Observable<Product[]> {
    const q = query.toLowerCase();
    return of(this.products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    ));
  }
}