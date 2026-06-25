import { Component,signal } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import {Product} from '../../models/Product';

@Component({
  selector: 'app-product-list',
  imports: [ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

 products = signal<Product[]>([
    {
      id: 1,
      name: 'Robe traditionnelle',
      description: 'Magnifique robe tissée à la main avec des motifs Bamiléké authentiques',
      soldPrice: 22000,
      regularPrice: 28000,
      imageUrl: 'robe.jpg',
      createdAt: new Date('2026-01-10'),
      categories: ['vêtement', 'femme', 'traditionnel']
    },
    {
      id: 2,
      name: 'Sac en raphia',
      description: 'Sac tressé à la main en fibre de raphia naturel, résistant et original',
      soldPrice: 8500,
      regularPrice: 12000,
      imageUrl: 'sac.jpg',
      createdAt: new Date('2026-01-18'),
      categories: ['accessoire', 'artisanat', 'femme']
    },
    {
      id: 3,
      name: 'Sandales en cuir',
      description: 'Sandales artisanales en cuir véritable, confortables et durables',
      soldPrice: 11000,
      regularPrice: 15000,
      imageUrl: 'sandale.jpg',
      createdAt: new Date('2026-01-25'),
      categories: ['chaussure', 'homme', 'femme']
    },
    {
      id: 4,
      name: 'Boubou homme',
      description: 'Boubou élégant brodé à la main, idéal pour les cérémonies',
      soldPrice: 18000,
      regularPrice: 25000,
      imageUrl: 'boubou.jpg',
      createdAt: new Date('2026-02-05'),
      categories: ['vêtement', 'homme', 'cérémonie']
    },
    {
      id: 5,
      name: 'Bijou en perles',
      description: 'Collier artisanal en perles multicolores, fait à la main à Bafoussam',
      soldPrice: 5500,
      regularPrice: 7500,
      imageUrl: 'bijou.jpg',
      createdAt: new Date('2026-02-12'),
      categories: ['bijou', 'accessoire', 'femme']
    },
    {
      id: 6,
      name: 'Panier osier tressé',
      description: 'Panier en osier naturel tressé, parfait pour le marché ou la décoration',
      soldPrice: 4500,
      regularPrice: 6000,
      imageUrl: 'pagnier.jpg',
      createdAt: new Date('2026-02-20'),
      categories: ['maison', 'artisanat', 'décoration']
    },
    {
      id: 7,
      name: 'Pagne wax imprimé',
      description: 'Tissu wax 100% coton, imprimé en Afrique, 6 yards, motifs exclusifs',
      soldPrice: 9000,
      regularPrice: 13000,
      imageUrl: 'pagne.jpg',
      createdAt: new Date('2026-03-01'),
      categories: ['tissu', 'couture', 'traditionnel']
    },
    {
      id: 8,
      name: 'Chapeau paille raphia',
      description: 'Chapeau traditionnel tressé en paille de raphia, protection solaire naturelle',
      soldPrice: 3500,
      regularPrice: 5000,
      imageUrl: 'chapeau.jpg',
      createdAt: new Date('2026-03-10'),
      categories: ['accessoire', 'homme', 'femme']
    }
  ]);

}
